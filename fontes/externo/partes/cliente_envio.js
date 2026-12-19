const CFG = window.MAPA_CONFIG || {};
const numeroPolly = () => String(CFG.whatsPolly || WHATS_POLLY).replace(/\D/g, '');
function mensagem() {
  const L = ['*Mapa da Imagem · Polly Itacaramby*'];
  for (const c of CAMPOS) {
    let v = st.v[c.k];
    if (c.tipo === 'escala') { const r = st.v.percepcoes || {}; v = S.frases.map(f => r[f.k] || '-').join(' '); }
    else if (c.tipo === 'multi') v = (v || []).join('; ');
    else if (c.tipo === 'check') v = v ? 'Sim' : '';
    v = String(v ?? '').replace(/\s*\n+\s*/g, ' / ').trim();
    if (v) L.push(`*${c.label}:* ${v}`);
  }
  L.push('', `_Enviado em ${new Date().toLocaleDateString('pt-BR')}_`);
  return L.join('\n');
}
function montarFim() {
  $('pnome').textContent = nome1() ? ', ' + nome1() : '';
  const aviso = `Oi, Polly! Acabei de enviar o meu Mapa da Imagem.${nome1() ? ` Aqui é a ${nome1()}.` : ''}`;
  $('zap').href = 'https://wa.me/' + numeroPolly() + '?text=' + encodeURIComponent(aviso);
  if (!pdfPronto) { $('pdfStatus').textContent = ''; $('pdfBtn').textContent = 'Preparar meu PDF'; }
}
const uuid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
let enviando = false;
async function enviar() {
  if (enviando) return;
  const b = $('seguir');
  if ($('hp') && $('hp').value) { st.fase = 'fim'; st.enviado = true; salvar(); render(); return; }
  if (!CFG.supabaseUrl || !CFG.supabaseKey) { falhaEnvio(); return; }
  enviando = true;
  if (b) { b.disabled = true; b.firstChild.textContent = 'Enviando… '; }
  st.envioId = st.envioId || uuid(); salvar();
  const h = { 'Content-Type': 'application/json', apikey: CFG.supabaseKey, Prefer: 'return=minimal' };
  if (/^eyJ/.test(CFG.supabaseKey)) h.Authorization = 'Bearer ' + CFG.supabaseKey;
  try {
    const r = await fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/clientes', {
      method: 'POST', headers: h,
      body: JSON.stringify({ id: st.envioId, nome: String(st.v.nome || '').trim().slice(0, 200) || 'Sem nome', resp: st.v, origem: 'formulario' })
    });
    if (r.ok || r.status === 409) { st.enviado = true; st.fase = 'fim'; salvar(); render(); }
    else falhaEnvio();
  } catch (e) { falhaEnvio(); }
  finally { enviando = false; if (b && document.body.contains(b)) { b.disabled = false; b.firstChild.textContent = 'Concluir '; } }
}
function falhaEnvio() {
  const a = $('aviso'); if (!a) return;
  a.textContent = 'Não consegui enviar agora. Confira a internet e toque em Concluir de novo. ';
  const link = document.createElement('a');
  link.href = 'https://wa.me/' + numeroPolly() + '?text=' + encodeURIComponent(mensagem());
  link.target = '_blank'; link.rel = 'noopener'; link.textContent = 'Ou envie pelo WhatsApp';
  a.append(link);
}

// ---- PDF das respostas (feito no próprio celular da cliente)
let pdfPronto = null;
const CAPITULOS = [
  { t: 'Você', ks: ['nome', 'nascimento', 'whats', 'email', 'insta', 'cidade', 'profissao'] },
  { t: 'Sua rotina', ks: ['rotina', 'ambientes', 'tempo'] },
  { t: 'Sua imagem', ks: ['satisfacao', 'armario', 'dificuldade', 'percebida', 'estilo'] },
  { t: 'Seu guarda-roupa', ks: ['coresUsa', 'coresEvita', 'pecasAma', 'pecasNao', 'valorizar', 'disfarcar', 'compras', 'influencia'] },
  { t: 'Suas percepções', ks: ['percepcoes'] },
  { t: 'Seus desejos', ks: ['objetivo', 'momento', 'extra'] }
];
const ROSA_SVG = '<svg class="orn-c" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="70" stroke-dasharray="2 5"/><path d="M141.2 58.8 L112.3 100 L141.2 141.2 L100 112.3 L58.8 141.2 L87.7 100 L58.8 58.8 L100 87.7 Z"/><path d="M100 6 L114 86 L194 100 L114 114 L100 194 L86 114 L6 100 L86 86 Z"/></g><g fill="currentColor"><path d="M100 6 L86 86 L100 100 Z M194 100 L114 86 L100 100 Z M100 194 L114 114 L100 100 Z M6 100 L86 114 L100 100 Z"/><circle cx="100" cy="100" r="4"/></g></svg>';
function valorDe(k) { const c = campo(k), v = st.v[k]; if (c && c.tipo === 'check') return v ? 'Sim' : ''; return Array.isArray(v) ? v.join('; ') : String(v ?? '').trim(); }
function papelRespostas() {
  const capa = `<section class="bl capa">${ROSA_SVG}<p class="pm">Polly Itacaramby</p><p class="pp">Terapeuta da Beleza</p><h2 class="pt">Mapa da Imagem</h2><p class="pn">${esc(st.v.nome || '')}</p><p class="pd">Minhas respostas · ${new Date().toLocaleDateString('pt-BR')}</p></section>`;
  const secoes = CAPITULOS.map(cap => {
    const C = CAP[cap.t];
    if (cap.ks[0] === 'percepcoes') {
      const p = st.v.percepcoes || {}; if (!Object.keys(p).length) return '';
      return `<section class="bl" style="--c:${C.escuro}"><h3 class="cap-t" style="color:${C.escuro}"><i style="background:${C.acento}"></i>${cap.t}</h3><p class="lead">De 1 (nada a ver comigo) a 5 (totalmente eu).</p>${S.frases.map(f => `<div class="pp-l"><span>${esc(f.t)}</span><span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= (p[f.k] || 0) ? 'on' : ''}"></i>`).join('')}</span></div>`).join('')}</section>`;
    }
    const linhas = cap.ks.map(k => { const v = valorDe(k); return v ? `<dt>${esc(campo(k).label)}</dt><dd>${esc(v)}</dd>` : ''; }).join('');
    return linhas ? `<section class="bl resp"><h3 class="cap-t" style="color:${C.escuro}"><i style="background:${C.acento}"></i>${cap.t}</h3><dl>${linhas}</dl></section>` : '';
  }).join('');
  return capa + secoes + '<section class="bl rodape"><p><b>Polly Itacaramby</b> · Terapeuta da Beleza</p><p style="margin:0">Respostas confidenciais, usadas só para o seu Mapa da Imagem.</p></section>';
}
const carregarJS = src => new Promise((ok, erro) => {
  if (document.querySelector(`script[src="${src}"]`)) { ok(); return; }
  const s = document.createElement('script'); s.src = src; s.onload = () => ok(); s.onerror = () => erro(new Error('lib')); document.head.appendChild(s);
});
async function prepararPDF() {
  if (pdfPronto) { entregarPDF(); return; }
  const b = $('pdfBtn'); b.disabled = true; $('pdfStatus').textContent = 'Preparando o seu PDF…';
  let caixa = null;
  try {
    await carregarJS('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    await carregarJS('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    caixa = document.createElement('div'); caixa.className = 'papel pdf'; caixa.style.cssText = 'position:fixed;left:-10000px;top:0';
    caixa.innerHTML = papelRespostas(); document.body.append(caixa);
    const pdf = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
    const W = pdf.internal.pageSize.getWidth(), H = pdf.internal.pageSize.getHeight(), M = 24, LW = W - 2 * M;
    let y = M;
    for (const bl of caixa.querySelectorAll('.bl')) {
      const cv = await window.html2canvas(bl, { scale: 2, backgroundColor: '#ffffff', logging: false, windowWidth: 1100 });
      const k = LW / cv.width, h = cv.height * k;
      if (h <= H - 2 * M) { if (y + h > H - M) { pdf.addPage(); y = M; } pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', M, y, LW, h); y += h; }
      else {
        let sy = 0;
        while (sy < cv.height) {
          if (H - M - y < 120) { pdf.addPage(); y = M; }
          const sh = Math.min(cv.height - sy, Math.floor((H - M - y) / k));
          const t = document.createElement('canvas'); t.width = cv.width; t.height = sh;
          t.getContext('2d').drawImage(cv, 0, sy, cv.width, sh, 0, 0, cv.width, sh);
          pdf.addImage(t.toDataURL('image/jpeg', 0.9), 'JPEG', M, y, LW, sh * k); sy += sh; y += sh * k;
        }
      }
    }
    const nome = `Meu Mapa da Imagem - ${String(st.v.nome || 'respostas').replace(/[^\p{L}\p{N} ._-]/gu, '').trim() || 'respostas'}.pdf`;
    pdfPronto = new File([pdf.output('blob')], nome, { type: 'application/pdf' });
    b.textContent = 'Compartilhar ou salvar o PDF'; $('pdfStatus').textContent = 'Pronto! Toque no botão para enviar ou guardar.';
  } catch (e) { $('pdfStatus').textContent = 'Não consegui preparar o PDF neste aparelho. Suas respostas já estão com a Polly.'; }
  finally { if (caixa) caixa.remove(); b.disabled = false; }
}
async function entregarPDF() {
  const f = pdfPronto;
  try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Meu Mapa da Imagem' }); return; } }
  catch (e) { if (e && e.name === 'AbortError') return; }
  const url = URL.createObjectURL(f), a = document.createElement('a');
  a.href = url; a.download = f.name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
$('pdfBtn').addEventListener('click', prepararPDF);
$('concluir').addEventListener('click', () => { const n = nome1(); apagar(); pdfPronto = null; st = novo(); st.fase = 'ok'; st.nomeOk = n; render(); });
$('nova').addEventListener('click', () => { apagar(); pdfPronto = null; st = novo(); render(); });
