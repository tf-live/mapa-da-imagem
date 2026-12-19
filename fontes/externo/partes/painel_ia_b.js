function msgIA(e) {
  const c = e && e.code;
  if (c === 'cancelled' || (e && e.name === 'AbortError')) return 'Estudo interrompido.';
  if (c === 'sem_chave') return 'A IA automática ainda não está ligada. Use o ChatGPT logo acima, sem custo extra.';
  if (c === 'sem_acesso') return 'Sua sessão expirou ou esta conta não tem acesso. Saia e entre de novo.';
  if (c === 'api') {
    if (e.status === 401) return 'A chave da API foi recusada pela Anthropic. Confira a chave no Supabase.';
    if (e.status === 429) return 'Limite de uso da API atingido. Espere um pouco e tente de novo.';
    if (e.status === 529 || e.status === 503) return 'A IA está sobrecarregada agora. Tente de novo em alguns minutos.';
    if (/credit|balance/i.test(e.detalhe || '')) return 'Os créditos da API acabaram. Adicione créditos no console da Anthropic.';
    return 'A IA recusou o pedido (código ' + (e.status || 'desconhecido') + ').';
  }
  if (c === 'vazio') return 'A IA não escreveu nada desta vez. Tente de novo.';
  return 'A conexão com a IA falhou. Tente de novo.';
}
function atualizarIA() {
  $('iaIndisp').hidden = iaPronta;
  $('iaGerar').disabled = iaOcupada; $('iaPerguntar').disabled = iaOcupada;
  $('iaParar').hidden = !iaOcupada;
}
async function chamarIA(texto, modo, sinal, aoEscrever) {
  const r = await fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/functions/v1/estudo', {
    method: 'POST', signal: sinal,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + sessao.access_token, apikey: CFG.supabaseKey },
    body: JSON.stringify({ modo, system: 'Você é a assistente de estudo de casos da Polly Itacaramby. Responda sempre em português do Brasil e siga as regras do pedido.', mensagens: [{ role: 'user', content: texto }] })
  });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw { code: j.erro || 'http', status: j.status || r.status, detalhe: j.detalhe || '' }; }
  const modelo = r.headers.get('x-modelo') || '';
  const leitor = r.body.getReader(), dec = new TextDecoder();
  let buf = '', out = '', cortado = false;
  for (;;) {
    const { value, done } = await leitor.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const bloco = buf.slice(0, i); buf = buf.slice(i + 2);
      for (const ln of bloco.split('\n')) {
        if (!ln.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(ln.slice(5).trim()); } catch (er) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { out += ev.delta.text; aoEscrever(out); }
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason === 'max_tokens') cortado = true;
        else if (ev.type === 'error') throw { code: 'api', status: ev.error && ev.error.type === 'overloaded_error' ? 529 : 500, detalhe: (ev.error && ev.error.message) || '', text: out };
      }
    }
  }
  if (!out.trim()) throw { code: 'vazio' };
  return { text: out, truncated: cortado, modelo };
}
async function rodarIA(texto, opt) {
  const c = atual(); if (!c || iaOcupada || !sessao) return;
  const cid = c.id;
  iaOcupada = true; iaCtl = new AbortController(); atualizarIA();
  const saida = $('iaSaida'); saida.hidden = false;
  saida.replaceChildren(Object.assign(document.createElement('p'), { className: 'pensando', textContent: opt.tipo === 'completa' ? 'Lendo o caso com o livro em mãos… a primeira parte costuma aparecer em até um minuto.' : 'Pensando na sua pergunta…' }));
  $('iaInfo').textContent = '';
  try {
    const r = await chamarIA(texto, opt.tipo === 'completa' ? 'completo' : 'conversa', iaCtl.signal, t => md(t, saida));
    md(r.text, saida); iaPronta = true;
    const salvo = await salvarAnalise(cid, { tipo: opt.tipo, pergunta: opt.pergunta || '', texto: r.text, nivel: r.modelo });
    if (opt.tipo === 'pergunta') $('iaPergunta').value = '';
    $('iaInfo').textContent = (r.truncated ? 'O texto foi cortado no limite de tamanho. ' : '') + (salvo ? 'Guardado no histórico.' : 'Não consegui guardar no histórico: copie o texto para não perder.');
  } catch (e) {
    if (e && e.text) md(e.text, saida); else if (!(e && (e.code === 'cancelled' || e.name === 'AbortError'))) saida.hidden = true;
    if (e && e.code === 'sem_chave') iaPronta = false;
    $('iaInfo').textContent = msgIA(e);
  } finally { iaOcupada = false; iaCtl = null; atualizarIA(); }
}
$('iaGerar').addEventListener('click', () => { const c = atual(); if (c) rodarIA(contextoCaso(c) + '\n\n' + TAREFA, { tipo: 'completa' }); });
function textoPergunta(c, q) {
  let texto = contextoCaso(c) + '\n\n' + CONVERSA;
  const estudo = anAtuais.find(a => a.tipo === 'completa');
  if (estudo) texto += '\n\nEstudo mais recente deste caso, para referência:\n' + estudo.texto;
  const hist = anAtuais.filter(a => a.tipo === 'pergunta').slice(0, 4).reverse();
  if (hist.length) texto += '\n\nPerguntas anteriores sobre este caso e as respostas dadas:\n' + hist.map(h => `Pergunta: ${h.pergunta}\nResposta: ${h.texto}`).join('\n\n');
  return texto + '\n\nNOVA PERGUNTA DA POLLY:\n' + q;
}
$('iaPerguntar').addEventListener('click', () => {
  const c = atual(), q = $('iaPergunta').value.trim();
  if (!c) return;
  if (!q) { $('iaInfo').textContent = 'Escreva a sua pergunta primeiro.'; return; }
  rodarIA(textoPergunta(c, q), { tipo: 'pergunta', pergunta: q });
});
$('iaParar').addEventListener('click', () => iaCtl?.abort());
