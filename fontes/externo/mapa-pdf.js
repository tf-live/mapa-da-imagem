// ================= Mapa da Imagem em PDF, no modelo da Polly (5 páginas) =================
// Usado em dois lugares: no fim do formulário (a cliente baixa) e no painel (a Polly gera).
// Os textos dos estilos, a mensagem e o contato são da Polly. O texto da capa é montado com as respostas da cliente.
const MapaPDF = (() => {
  const ORDEM = ['R', 'A', 'T', 'H', 'I'];
  const TRACO = { R: 'Esquizoide', A: 'Oral', T: 'Psicopata', H: 'Masoquista', I: 'Rígido' };
  const FERIDA = {
    R: { nome: 'Rejeição', de: 'da rejeição', cor: [74, 127, 247] },
    A: { nome: 'Abandono', de: 'do abandono', cor: [174, 141, 245] },
    T: { nome: 'Traição', de: 'da traição', cor: [243, 184, 107] },
    H: { nome: 'Humilhação', de: 'da humilhação', cor: [255, 222, 89] },
    I: { nome: 'Injustiça', de: 'da injustiça', cor: [239, 115, 124] }
  };
  const ESTILOS = {
    R: { titulo: 'Invisível Perfeita', cabeca: 'Invisível Perfeita (rejeição)', partes: [
      ['Invisibilidade', 'é o modo de “não existir” e a roupa é mais uma ferramenta inconsciente para não ser notada e assim ela usa roupas com cores apagadas ou modelagens simples.'],
      ['Perfeccionismo', 'a sensação de ser perfeita para não aparecer, não chamar atenção e assim não ser notada também vem de um jeito de se “adequar perfeitamente” ao local e assim manter sua ferida evidente.']] },
    A: { titulo: 'Mulher Abrigo', cabeca: 'A Mulher Abrigo (abandono)', partes: [
      ['Estrutura', 'utiliza de peças com mais estrutura para exatamente equilibrar a insegurança que sente em si, com a roupa.'],
      ['Fluidez', 'utiliza peças com tecidos fluidos, estampas, e movimento para se conectar e aproximar das pessoas.']] },
    T: { titulo: 'Mulher Armadura', cabeca: 'A Mulher Armadura (traição)', partes: [
      ['Poder', 'busca elementos visuais que transmitem poder, seja pela cor escura, pela modelagem mais estruturada ou pela marca da roupa, existem vários elementos para transmitir poder, que dependem muito do ambiente e do perfil da pessoa.'],
      ['Sedução', 'como essa ferida busca sempre controlar, a roupa é pensada para que possa fazer isso com intencionalidade, e a roupa é uma forma de atrair o outro. Seja com uma roupa mais colada ao corpo ou que mostre mais o corpo por exemplo.']] },
    H: { titulo: 'Mulher Útil', cabeca: 'A Mulher Útil (humilhação)', partes: [
      ['Conforto', 'é quando ela se adequa ao ambiente, e se preocupa com todos e tudo, e para isso vestir é mais uma atividade do dia, nem sempre percebe que apesar da utilidade também tem o autocuidado.']] },
    I: { titulo: 'Mulher Impecável', cabeca: 'A Mulher Impecável (injustiça)', partes: [
      ['Correção', 'busca sempre “consertar” alguma parte do corpo, nunca está bom o suficiente, e por isso busca formas de aumentar, diminuir, ou disfarçar alguma parte do corpo com as roupas.'],
      ['Funcionalidade controlada', 'quando não tem uma preocupação exagerada com a imagem porém se vê sempre na necessidade de estar bem o suficiente, já que se preocupa demais como é percebida pelos outros.']] }
  };
  const MENSAGEM = {
    abre: 'Aprender a se vestir é como o processo de autoconhecimento,',
    segue: 'é um pouco a cada dia e nunca é igual ao processo anterior.',
    corpo: ['Aprender mais sobre o formato do seu corpo vai te ajudar a entender as proporções e com isso fazer a combinação que você deseja usando seus recursos baseados nas feridas emocionais que desenvolveu, a intenção que tem e o humor do dia.',
      'Você já é sua melhor versão, que tal começar a vê-la diante do espelho?']
  };
  const CONTATO = { video: 'https://www.instagram.com/p/DgJUkiVAF2r/', perfil: 'https://www.instagram.com/polly.itacaramby', arroba: 'polly.itacaramby',
    linha1: 'Polly Itacaramby | Terapeuta da Beleza', linha2: 'Construindo a imagem segura da mulher que você se tornou hoje', fone: '(11) 98984-3309', whats: '5511989843309' };
  const AVISO = 'O Mapa da Imagem é uma ferramenta de autoconhecimento e estilo. As leituras são possibilidades de reflexão, e não diagnósticos psicológicos ou clínicos.';
  // As 15 frases do formulário, na voz da capa
  const DITAS = { R1: 'prefere roupas que não chamem atenção', R2: 'fica desconfortável quando reparam no que está vestindo', R3: 'usa quase sempre as mesmas peças neutras, por segurança',
    A1: 'gosta de pedir a opinião de alguém antes de decidir o que vestir', A2: 'coloca o conforto antes de tudo na hora de escolher uma roupa', A3: 'tem dificuldade de se desfazer de roupas, mesmo das que não usa',
    T1: 'gosta de causar impacto com a sua imagem', T2: 'se veste para transmitir força e autoridade', T3: 'não gosta de parecer frágil ou vulnerável',
    H1: 'costuma deixar o seu cuidado pessoal para depois', H2: 'guarda as roupas mais bonitas para ocasiões especiais', H3: 'na hora de comprar, pensa primeiro nos outros',
    I1: 'fica incomodada quando algo no look está fora do lugar', I2: 'segue regras do que combina e do que não combina', I3: 'tem dificuldade de se sentir bem em looks muito casuais' };

  // ---- regras
  const lista = (a, e = ' e ') => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + e + a[a.length - 1];
  const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) && n >= 0 ? n : null; };
  const somar = p => Math.round(ORDEM.reduce((t, k) => t + (num(p?.[k]) || 0), 0) * 10) / 10;
  const cheio = p => ORDEM.every(k => num(p?.[k]) !== null);
  const percOk = p => cheio(p) && Math.abs(somar(p) - 100) <= 1;
  const emPontos = p => cheio(p) && somar(p) === 60 && ORDEM.every(k => Number.isInteger(num(p[k])));      // o mapa dá 10 pontos para cada uma das 6 partes do corpo
  const paraPerc = p => Object.fromEntries(ORDEM.map(k => [k, emPontos(p) ? Math.round(num(p[k]) / 60 * 100) : num(p[k])]));
  // As 2 maiores pontuações; quem empata com a 2ª também entra. Em caso de empate, as percepções da cliente só definem quem vem primeiro.
  function maiores(p, percepcoes) {
    const pts = k => Object.entries(percepcoes || {}).reduce((t, [f, n]) => t + (f[0] === k && n >= 1 && n <= 5 ? n - 1 : 0), 0);
    const fila = ORDEM.filter(k => num(p?.[k]) > 0).sort((a, b) => num(p[b]) - num(p[a]) || pts(b) - pts(a) || ORDEM.indexOf(a) - ORDEM.indexOf(b));
    return fila.filter((k, i) => i < 2 || num(p[k]) === num(p[fila[1]]));
  }
  const percTexto = p => percOk(p) ? ORDEM.map(k => `${TRACO[k]} ${String(num(p[k])).replace('.', ',')}%`).join('; ') : '';
  function lerPercTexto(t) {                                                                   // o contrário: "Esquizoide 5%; Oral 33%…" vira números
    const p = Object.fromEntries(ORDEM.map(k => [k, num((String(t || '').match(new RegExp(TRACO[k] + '\\s*:?\\s*(\\d{1,3}(?:[.,]\\d{1,2})?)\\s*%', 'i')) || [])[1])]));
    return percOk(p) ? p : null;
  }
  const predominante = part => `Seu gráfico é predominantemente a ferida ${lista(part.map(k => FERIDA[k].de))}.`;

  // ---- texto da capa: só o que a cliente respondeu
  const arruma = s => String(s ?? '').replace(/\s+/g, ' ').trim();
  const semPonto = s => arruma(s).replace(/[.;,\s]+$/, '');
  // A capa vai direto para a cliente, sem revisão: o que ela responde como "nada", "não sei" ou com palavras duras sobre si fica só na ficha
  const NEGA = /(^|[^\p{L}])(n[ãa]o|nada|nenhum|nenhuma|nunca|nem|ningu[ée]m|sei l[áa])(?!\p{L})/iu;
  const EU = /(^|[^\p{L}])(eu|me|acho|gosto|tenho|uso|sou|estou|quero|prefiro|sinto|sei|costumo|tento|procuro|valorizo|adoro|amo|detesto|odeio|evito)(?!\p{L})/iu;
  const DURA = /(^|[^\p{L}])(deslei[xs]ad|relaxad|largad|descuidad|desarrumad|bagun[çc]ad|fei[ao]|horr[íi]ve|horroros|p[ée]ssim|ruim|rid[íi]cul|cafona|brega|apagad|velh|envelhecid|trist|chat[ao]|perdid|confus|desanimad|estranh|gord|qualquer|mal[ -]?(?:vestid|arrumad)|sem (?:gra[çc]a|sal|estilo|vida|identidade|vontade|personalidade|no[çc][ãa]o))/iu;
  function citar(s, max) {                                                                     // fala da cliente entre aspas; longa demais, para no fim de uma frase
    let t = arruma(s).replace(/^["“”']+|["“”']+$/g, '');
    const u = t.replace(/^(n[ãa]o sei|sei l[áa])( ao certo| bem| direito| ainda| exatamente| dizer)*[\s,.;:…-]*((mas|s[óo]|por[ée]m)( |$))?/i, '');      // "Não sei, mas que me ajude…" começa em "Que me ajude…"
    if (u !== t) t = u.length >= 15 ? u : '';
    if (t.length < 4 || (t.length < 40 && /^(nada|nenhum|nenhuma|n[ãa]o (tenho|espero|sei|h[áa]))(?!\p{L})/iu.test(t))) return '';
    if (t.length > max) { const c = t.slice(0, max + 1), i = Math.max(c.lastIndexOf('. '), c.lastIndexOf('! '), c.lastIndexOf('? ')); if (i < 20) return ''; t = t.slice(0, i + 1); }
    return `“${t.charAt(0).toUpperCase() + t.slice(1)}${/[.!?…]$/.test(t) ? '' : '.'}”`;
  }
  function capa(resp, part) {
    const r = resp || {}, p = [], p2 = [];
    const espera = citar(r.objetivo, 170); if (espera) p.push(`O que você espera do seu Mapa: ${espera}`);
    const quer = (Array.isArray(r.percebida) ? r.percebida : []).map(x => arruma(x).toLowerCase()).filter(Boolean);
    const emo = arruma(r.emocoes), meio = /^([àa]s vezes|um pouco|de certa forma|em partes?|talvez|depende|quase sempre|sim,? (e|mas) (n[ãa]o|[àa]s vezes|nem sempre))/i.test(emo);
    const sente = !meio && /^(sim|muito|muita|bastante|com certeza|com toda|certamente|totalmente|sempre|demais|super|(acho|acredito|creio|penso) que sim|claro|influencia)/i.test(emo) ? 'sente que as suas emoções influenciam no modo como se veste'
      : meio ? 'sente que, de certa forma, as suas emoções influenciam no modo como se veste' : '';
    if (quer.length) p.push(`Você quer ser percebida como ${lista(quer)}${sente ? `, e ${sente}` : ''}.`); else if (sente) p.push(`Você ${sente}.`);
    let val = semPonto(r.valorizar).replace(/^(eu )?((gosto|costumo)( muito)?( de)? |adoro |amo )?(valorizar|real[çc]ar|destacar|mostrar) /i, '').replace(/[!?]+$/, '');
    if (val.length > 1 && val.length <= 90 && !NEGA.test(val) && !EU.test(val) && !DURA.test(val) && !/^(ainda|quando|sempre|depende|tudo|talvez|ultimamente|atualmente|hoje)(?!\p{L})/iu.test(val)) {
      val = (val.charAt(0).toLowerCase() + val.slice(1)).replace(/(^|\s)meus(?=\s)/gi, '$1seus').replace(/(^|\s)minhas(?=\s)/gi, '$1suas').replace(/(^|\s)meu(?=\s)/gi, '$1seu').replace(/(^|\s)minha(?=\s)/gi, '$1sua');
      p2.push(`Gosta de valorizar ${val}.`);
    }
    const est = semPonto(r.estilo); if (est.length > 1 && est.length <= 90 && !NEGA.test(est) && !DURA.test(est)) p2.push(`Descreve o seu modo de vestir hoje como “${est.charAt(0).toLowerCase() + est.slice(1)}”.`);
    const n = r.percepcoes || {}, ordem = [...(part || []), ...ORDEM.filter(k => !(part || []).includes(k))];
    const fortes = Object.keys(DITAS).filter(k => +n[k] >= 4).sort((a, b) => ordem.indexOf(a[0]) - ordem.indexOf(b[0]) || n[b] - n[a] || a.localeCompare(b));
    const ditas = []; for (const k of fortes) if (ditas.length < 2 && !ditas.some(x => x[0] === k[0])) ditas.push(k);
    for (const k of fortes) if (ditas.length < 2 && !ditas.includes(k)) ditas.push(k);
    if (ditas.length) p2.push(`Nas suas respostas, contou que ${ditas.map(k => DITAS[k]).join(' e que ')}.`);
    if (p2.length) p.push(p2.join(' '));
    return p.length ? p.join('\n\n') : 'Este é o seu Mapa da Imagem, feito com as suas respostas e com o seu mapa dos traços de caráter.';
  }
  function nomeTitulo(nome) {
    let t = arruma(nome) || 'Cliente';
    if (t === t.toLowerCase() || t === t.toUpperCase()) t = t.toLowerCase().split(' ').map((w, i) => i && /^(d[aeo]s?|e|del|di|du|van|von)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    if (t.length > 24) { const w = t.split(' '); if (w.length > 2) t = w[0] + ' ' + w[w.length - 1]; }
    return t;
  }

  // ---- desenho
  const LIB = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', PASTA = '/marca/pdf/';
  const FONTES = { texto: 'montserrat-400', italico: 'montserrat-400i', medio: 'montserrat-600', forte: 'montserrat-700', fino: 'playfair-400', titulo: 'playfair-700', tituloI: 'playfair-600i' };
  const FUNDO = [13, 13, 10], CARTAO = [13, 15, 20], OURO = [201, 162, 74], CREME = [243, 231, 196], TEXTO = [207, 198, 174], BRANCO = [255, 255, 255];
  const L = 595.28, A = 841.89, ESQ = 60, DIR = 535;
  let pecas = null;
  const script = src => new Promise((ok, erro) => { if (window.jspdf) return ok(); const s = document.createElement('script'); s.src = src; s.onload = () => ok(); s.onerror = () => erro(new Error('lib')); document.head.append(s); });
  const baixar = async f => { const r = await fetch(PASTA + f); if (!r.ok) throw new Error('arquivo ' + f); return r; };
  const paraBinario = buf => { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return s; };
  const paraURL = blob => new Promise((ok, erro) => { const l = new FileReader(); l.onload = () => ok(l.result); l.onerror = erro; l.readAsDataURL(blob); });
  function carregar() {                                                                        // biblioteca, fontes e imagens: uma vez só
    return pecas ||= (async () => {
      const nomes = Object.entries(FONTES);
      const [, fontes, kern, silhueta, perfil] = await Promise.all([script(LIB),
        Promise.all(nomes.map(async ([k, f]) => [k, paraBinario(await (await baixar(f + '.ttf')).arrayBuffer())])),
        baixar('kerning-playfair-700.json').then(r => r.json()),
        baixar('silhueta.jpg').then(r => r.blob()).then(paraURL), baixar('perfil.jpg').then(r => r.blob()).then(paraURL)]);
      const pares = {}; for (const [v, s] of Object.entries(kern)) for (let i = 0; i < s.length; i += 2) pares[s.slice(i, i + 2)] = +v / 1000;
      return { fontes, pares, silhueta, perfil };
    })().catch(e => { pecas = null; throw e; });
  }
  const TROCAS = { 'ł': 'l', 'Ł': 'L', 'đ': 'd', 'Đ': 'D', '‑': '-', '−': '-', '´': '’', '`': '’' };
  const legivel = s => String(s ?? '').replace(/[łŁđĐ‑−´`]/g, c => TROCAS[c]).replace(/[^\n\u0020-\u007E\u00A0-\u00AC\u00AE-\u00FF–—‘’“”•…€]/g, c => { const b = c.normalize('NFD').charAt(0); return /[A-Za-z]/.test(b) ? b : /\s/.test(c) ? ' ' : ''; });      // as fontes têm só o alfabeto latino

  // dados: { nome, capa, perc, part, foto (endereço data:), quando }
  async function gerar(dados) {
    const { fontes, pares, silhueta, perfil } = await carregar();
    const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true, putOnlyUsedFonts: true });
    for (const [k, bin] of fontes) { doc.addFileToVFS(k + '.ttf', bin); doc.addFont(k + '.ttf', k, 'normal'); }
    const nome = nomeTitulo(legivel(dados.nome)), quando = dados.quando || new Date(), perc = Object.fromEntries(ORDEM.map(k => [k, num(dados.perc?.[k]) || 0]));
    const part = dados.part?.length ? dados.part : maiores(perc);
    doc.setProperties({ title: `Mapa da Imagem - ${nome}`, author: 'Polly Itacaramby', subject: 'Mapa da Imagem', creator: 'Mapa da Imagem' });
    if (doc.setLanguage) doc.setLanguage('pt-BR');
    const fonte = (f, corpo) => { doc.setFont(f, 'normal'); doc.setFontSize(corpo); };
    const kern = (a, b, f) => f === 'titulo' ? pares[a + b] || 0 : 0;
    function largura(t, f, corpo, esp = 0) { fonte(f, corpo); let w = doc.getTextWidth(t); for (let i = 1; i < t.length; i++) w += kern(t[i - 1], t[i], f) * corpo + esp; return w; }
    function escrever(t, x, y, f, corpo, cor, { esp = 0, alinha = 'e' } = {}) {
      const w = largura(t, f, corpo, esp); if (alinha === 'c') x -= w / 2; if (alinha === 'd') x -= w;
      doc.setTextColor(...cor); fonte(f, corpo);
      let ini = 0, cx = x;                                                                      // títulos: aproxima os pares de letras (Ve, Ta, Yo…)
      for (let i = 1; i <= t.length; i++) if (i === t.length || kern(t[i - 1], t[i], f)) {
        const s = t.slice(ini, i); doc.text(s, cx, y, { charSpace: esp });
        if (i < t.length) cx += largura(s, f, corpo, esp) + esp + kern(t[i - 1], t[i], f) * corpo;
        ini = i;
      }
      return w;
    }
    // quebra um texto com trechos em fontes diferentes; devolve as linhas prontas para desenhar
    function quebrar(trechos, w, corpo, esp = 0) {
      const linhas = []; let linha = [], usado = 0;
      for (const [t, f] of trechos) for (const palavra of legivel(t).split(' ').filter(Boolean)) {
        const lp = largura(palavra, f, corpo, esp), vao = linha.length ? largura(' ', f, corpo) + 2 * esp : 0;
        if (linha.length && usado + vao + lp > w) { linhas.push(linha); linha = []; usado = 0; }
        const ult = linha[linha.length - 1], x = usado + (linha.length ? vao : 0);
        if (ult && ult.f === f) ult.t += ' ' + palavra; else linha.push({ t: palavra, f, x });
        usado = x + lp;
      }
      if (linha.length) linhas.push(linha);
      return linhas;
    }
    function semViuva(trechos, w, corpo, esp = 0) {                                               // evita uma palavra sozinha na última linha
      const cheias = quebrar(trechos, w, corpo, esp), so = l => l[l.length - 1].length === 1 && !l[l.length - 1][0].t.includes(' ');
      for (let q = w - 6; cheias.length > 1 && so(cheias) && q > w * 0.8; q -= 6) { const l = quebrar(trechos, q, corpo, esp); if (l.length > cheias.length) break; if (!so(l)) return l; }
      return cheias;
    }
    const linhasEm = (linhas, x, y, corpo, entre, cor, esp = 0) => { for (const ln of linhas) { for (const s of ln) escrever(s.t, x + s.x, y, s.f, corpo, cor, { esp }); y += entre; } return y; };
    // Título com os nomes dos estilos: o & começa a linha, como no modelo. Dois estilos: até 3 linhas. Três ou mais: um por linha.
    function titulo(nomes, w, corpo) {
      const partes = nomes.map((n, i) => i && i === nomes.length - 1 ? '&\u00A0' + n : n + (i < nomes.length - 2 ? ',' : ''));
      if (nomes.length > 2) { let c = Math.min(corpo, 50); while (c > 30 && partes.some(t => largura(t.replace(/ /g, '\u00A0'), 'titulo', c) > w)) c -= 1; return { c, linhas: partes.map(t => [{ t, f: 'titulo', x: 0 }]) }; }
      let c = corpo, linhas; for (;; c -= 1) { linhas = quebrar([[partes.join(' '), 'titulo']], w, c); if (linhas.length <= 3 || c <= 44) return { c, linhas }; }
    }
    function pagina(cabeca = true) {
      if (pagina.uma) doc.addPage(); pagina.uma = true;
      doc.setFillColor(...FUNDO); doc.rect(0, 0, L, A, 'F');
      doc.setDrawColor(...OURO); doc.setLineWidth(1.5); doc.rect(30, 30, L - 60, A - 60, 'S');
      if (cabeca) escrever('MAPA DA IMAGEM', ESQ, 72, 'medio', 10.5, OURO, { esp: 2.1 });
    }

    // 1. capa
    pagina(false);
    escrever('MAPA DA IMAGEM', L / 2, 201, 'medio', 29.5, OURO, { esp: 5.9, alinha: 'c' });
    let corpo = 63; while (corpo > 40 && largura(nome, 'titulo', corpo) > 475) corpo -= 1;
    const doNome = largura(nome, 'titulo', corpo) > 475 ? quebrar([[nome, 'titulo']], 475, corpo) : [[{ t: nome }]];
    doNome.forEach((ln, i) => escrever(ln.map(s => s.t).join(' '), L / 2, 309 + i * corpo * 1.05, 'titulo', corpo, CREME, { alinha: 'c' }));
    const paragrafos = legivel(dados.capa || '').split(/\n\s*\n/).map(b => b.split('\n').map(arruma).filter(Boolean)).filter(b => b.length);
    const topoCapa = 453 + Math.max(0, doNome.length - 1) * 40; let cc = 13.5, blocos;
    for (;; cc -= 0.5) { blocos = paragrafos.map(b => b.flatMap(t => semViuva([[t, 'texto']], 440, cc))); if (cc <= 10 || topoCapa + blocos.reduce((s, b) => s + (b.length + 0.7) * cc * 1.5, 0) < 735) break; }
    let y = topoCapa; for (const b of blocos) { const cabe = Math.max(0, Math.floor((728 - y) / (cc * 1.5)) + 1); y = linhasEm(b.slice(0, cabe), ESQ, y, cc, cc * 1.5, TEXTO) + cc * 1.05; }
    escrever(`${['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][quando.getMonth()]}/${quando.getFullYear()}`, 518, 748, 'texto', 13.5, TEXTO, { alinha: 'd' });

    // 2. gráfico
    pagina();
    corpo = 63; while (corpo > 34 && largura(nome, 'titulo', corpo) > DIR - ESQ) corpo -= 1;
    escrever(nome, ESQ, 154, 'titulo', corpo, CREME);
    linhasEm(semViuva([[predominante(part), 'texto']], 440, 13.5), ESQ, 213, 13.5, 20.2, TEXTO);
    const maior = Math.max(...ORDEM.map(k => perc[k])), passo = maior <= 45 ? 5 : maior <= 80 ? 10 : 20, teto = Math.min(100, Math.max(4 * passo, passo * Math.ceil((maior + passo * 0.35) / passo)));
    const base = 690, alto = 390, gx = 100, larg = 74, vao = (DIR - gx - 5 * larg) / 4;
    for (let v = 0; v <= teto; v += passo) {
      const gy = base - alto * v / teto; doc.setDrawColor(...(v ? [62, 61, 59] : [120, 117, 110])); doc.setLineWidth(0.63); doc.line(gx, gy, DIR, gy);
      escrever(String(v), gx - 12, gy + 4.6, 'texto', 13, BRANCO, { alinha: 'd' });
    }
    ORDEM.forEach((k, i) => {
      const x = gx + i * (larg + vao), h = alto * perc[k] / teto, r = Math.min(9, h), c = r * 0.5523;
      if (h > 0.5) { doc.setFillColor(...FERIDA[k].cor); doc.lines([[0, r - h], [0, -c, r - c, -r, r, -r], [larg - 2 * r, 0], [c, 0, r, r - c, r, r], [0, h - r]], x, base, [1, 1], 'F', true); }      // só os cantos de cima arredondados
      const rot = (Math.round(perc[k] * 10) / 10).toLocaleString('pt-BR') + '%', lr = largura(rot, 'medio', 12.5);
      doc.setFillColor(...FUNDO); doc.rect(x + larg / 2 - lr / 2 - 5, base - h - 20, lr + 10, 15, 'F');      // a linha do gráfico não passa por trás do número
      escrever(rot, x + larg / 2, base - h - 8, 'medio', 12.5, CREME, { alinha: 'c' });
      escrever(FERIDA[k].nome, x + larg / 2, base + 21, 'texto', 12.5, BRANCO, { alinha: 'c' });
    });

    // 3. estilos da combinação
    const nomes = part.map(k => ESTILOS[k].titulo), largT = DIR - ESQ, blocoDe = (k, c, e) => ESTILOS[k].partes.map(([t, x]) => semViuva([[t + ':', 'forte'], [x, 'texto']], largT, c, e));
    const corte = part.length > 3 ? Math.floor(part.length / 2) : part.length;      // quatro ou cinco empatados: duas páginas equilibradas
    const apertos = [[1, 13.5], [0.8, 13.5], [0.6, 13.5], [0.45, 13.5], [0.45, 13], [0.45, 12.5], [0.3, 12.5], [0.15, 12.5], [0, 12.5], [0, 12], [0, 11.5], [0, 11]];      // [respiro, tamanho do texto]
    let c3, e3, ar, T3, B3, altura;
    const g = () => ({ titulo: 40 + 46 * ar, cabeca: 24 + 9 * ar, parte: 6 + 7 * ar, estilo: 14 + 18 * ar });
    for ([ar, c3] of apertos) {                                                                 // aperta os espaços e depois o texto, até caber na página
      const G = g(); e3 = c3 < 13 ? 0.25 : 0.45; T3 = titulo(nomes, largT, 63); B3 = part.map(k => blocoDe(k, c3, e3));
      altura = i => G.cabeca + B3[i].reduce((q, p) => q + p.length * c3 * 1.5 + G.parte, 0);
      if (91 + T3.c + (T3.linhas.length - 1) * T3.c * 1.02 + G.titulo + part.slice(0, corte).reduce((q, k, i) => q + altura(i) + G.estilo, 0) - G.estilo - G.parte < 796) break;
    }
    const G = g(); pagina(); y = linhasEm(T3.linhas, ESQ, 91 + T3.c, T3.c, T3.c * 1.02, CREME) - T3.c * 1.02 + G.titulo;
    part.forEach((k, i) => {
      if (i === corte || y + altura(i) > 815) { pagina(); y = 118; }
      escrever(ESTILOS[k].cabeca, ESQ, y, 'forte', c3 + 2, TEXTO); y += G.cabeca;
      for (const p of B3[i]) y = linhasEm(p, ESQ, y, c3, c3 * 1.5, TEXTO, e3) + G.parte;
      y += G.estilo;
    });

    // 4. mensagem
    pagina();
    escrever('Você não precisa', ESQ, 146, 'titulo', 53, CREME); escrever('se vestir baseada', ESQ, 202, 'titulo', 53, CREME);
    const wSuas = escrever('em suas', ESQ, 258, 'titulo', 53, CREME); escrever('FERIDAS', ESQ + wSuas + 20, 258, 'tituloI', 38, CREME, { esp: 7 });
    const colT = 268; y = linhasEm(quebrar([[MENSAGEM.abre, 'forte'], [MENSAGEM.segue, 'texto']], colT, 15), ESQ, 368, 15, 22.6, TEXTO) + 20;
    for (const t of MENSAGEM.corpo) y = linhasEm(quebrar([[t, 'texto']], colT, 15), ESQ, y, 15, 22.6, TEXTO) + 20;
    if (dados.foto) {                                                                           // foto escolhida pela Polly, no mesmo lugar do modelo
      const p = doc.getImageProperties(dados.foto), q = Math.min(195 / p.width, 432 / p.height), w = p.width * q, h = p.height * q;
      doc.addImage(dados.foto, p.fileType, DIR - w, 330 + (432 - h) / 2, w, h);
    } else { const w = 206, h = w * 1000 / 726; doc.addImage(silhueta, 'JPEG', DIR + 8 - w, 352 + (330 - h) / 2, w, h); }

    // 5. contato
    pagina();
    ['Veja os vídeos', 'sobre as feridas', 'emocionais'].forEach((t, i) => escrever(t, L / 2, 148 + i * 57, 'titulo', 55, CREME, { alinha: 'c' }));
    const w1 = largura('Aqui no ', 'texto', 28), w2 = largura('meu Instagram.', 'italico', 28), x5 = (L - w1 - w2) / 2;
    escrever('Aqui no', x5, 316, 'texto', 28, TEXTO); escrever('meu Instagram.', x5 + w1, 316, 'italico', 28, TEXTO);
    doc.setFillColor(...TEXTO); doc.rect(x5, 322, w1 + w2, 1.6, 'F'); doc.link(x5, 288, w1 + w2, 38, { url: CONTATO.video });
    const kx = 94, ky = 352, kw = L - 188, kh = 92;
    doc.setFillColor(...CARTAO); doc.roundedRect(kx, ky, kw, kh, 10, 10, 'F');
    doc.addImage(perfil, 'JPEG', kx + 18, ky + 14, 64, 64); doc.setDrawColor(...OURO); doc.setLineWidth(1.6); doc.circle(kx + 50, ky + 46, 35, 'S');
    escrever(CONTATO.arroba, kx + 100, ky + 34, 'forte', 14.5, BRANCO); escrever(CONTATO.linha1, kx + 100, ky + 52, 'texto', 9.6, BRANCO); escrever(CONTATO.linha2, kx + 100, ky + 68, 'texto', 8.6, TEXTO);
    doc.link(kx, ky, kw, kh, { url: CONTATO.perfil });
    ['Para saber mais sobre', 'a CONSULTORIA DE', 'IMAGEM me chame no', 'Whats'].forEach((t, i) => escrever(t, L / 2, 530 + i * 43, 'fino', 30, CREME, { esp: 4.6, alinha: 'c' }));
    const wf = escrever(CONTATO.fone, L / 2, 704, 'titulo', 30, CREME, { esp: 4.6, alinha: 'c' });
    doc.link((L - wf) / 2, 676, wf, 40, { url: `https://wa.me/${dados.whats || CONTATO.whats}?text=${encodeURIComponent('Oi, Polly! Recebi o meu Mapa da Imagem e quero saber mais sobre a consultoria de imagem.')}` });
    quebrar([[AVISO, 'texto']], 410, 8.4).forEach((ln, i) => escrever(ln.map(s => s.t).join(' '), L / 2, 772 + i * 12, 'texto', 8.4, [150, 142, 122], { alinha: 'c' }));
    return { blob: doc.output('blob'), paginas: doc.getNumberOfPages(), nome };
  }
  return { ORDEM, TRACO, FERIDA, ESTILOS, num, somar, cheio, percOk, emPontos, paraPerc, percTexto, lerPercTexto, maiores, predominante, capa, nomeTitulo, carregar, gerar };
})();
