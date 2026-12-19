let anAtuais = [], anExemplo = [], iaCtl = null, iaOcupada = false, iaPronta = true;
function pararOuvirAnalises() {}
async function ouvirAnalises(cid) {
  if (cid === 'exemplo') { anAtuais = anExemplo; renderAnalises(); return; }
  anAtuais = []; renderAnalises();
  const { data, error } = await sb.from('analises').select('*').eq('cliente_id', cid).order('criado', { ascending: false });
  if (st.atual !== cid) return;
  if (error) { $('iaInfo').textContent = 'Não consegui carregar o histórico agora.'; return; }
  anAtuais = data.map(a => ({ ...a, criado: Date.parse(a.criado) })); renderAnalises();
}
async function salvarAnalise(cid, a) {
  if (cid === 'exemplo') { a.id = novoId(); a.criado = Date.now(); anExemplo.unshift(a); if (st.atual === 'exemplo') { anAtuais = anExemplo; renderAnalises(); } return true; }
  const { data, error } = await sb.from('analises').insert({ cliente_id: cid, tipo: a.tipo, pergunta: a.pergunta || '', texto: a.texto, modelo: a.nivel || null }).select().single();
  if (error) return false;
  if (st.atual === cid) { anAtuais = [{ ...data, criado: Date.parse(data.criado) }, ...anAtuais]; renderAnalises(); }
  return true;
}
async function excluirAnalise(aid) {
  const cid = st.atual;
  if (cid === 'exemplo') { anExemplo = anExemplo.filter(a => a.id !== aid); anAtuais = anExemplo; renderAnalises(); return; }
  const { error } = await sb.from('analises').delete().eq('id', aid);
  if (error) { $('iaInfo').textContent = 'Não consegui excluir agora.'; return; }
  anAtuais = anAtuais.filter(a => a.id !== aid); renderAnalises();
}
