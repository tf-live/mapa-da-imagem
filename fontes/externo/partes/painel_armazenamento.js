// ================= armazenamento (Supabase) =================
const CFG = window.MAPA_CONFIG || {};
const Store = { modo: 'local', clientes: [] };
let sb = null, sessao = null, conectando = true, canal = null;
const sujo = new Set(), fila = {};
const configurado = !!(CFG.supabaseUrl && CFG.supabaseKey && !/COLE_AQUI/.test(CFG.supabaseUrl + CFG.supabaseKey));
try { if (configurado && window.supabase) sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } }); } catch (e) { sb = null; }
function modoVisual(txt, nuvem) { $('modoTxt').textContent = txt; $('modo').classList.toggle('nuvem', !!nuvem); }
function faixa(txt) { $('faixa').hidden = !txt; $('faixa').textContent = txt || ''; }
function marcaSalvo(txt) { $('salvo').textContent = txt; }
const normalizar = r => ({ id: r.id, nome: r.nome || '', criado: r.criado, atualizado: r.atualizado, origem: r.origem, visto: r.visto !== false, resp: r.resp || {}, perc: r.perc || null, obs: r.obs || '', inc: r.inc !== false, notas: r.notas || '' });
const corpo = c => ({ nome: String(c.nome || '').trim() || 'Sem nome', perc: c.perc || null, obs: c.obs || '', inc: c.inc !== false, notas: c.notas || '', visto: c.visto !== false });

async function carregarClientes() {
  conectando = true; modoVisual('Carregando…', false);
  const { data, error } = await sb.from('clientes').select('*').order('nome', { ascending: true });
  conectando = false;
  if (error) { modoVisual('Sem conexão', false); faixa('Não consegui carregar as clientes agora. Confira a internet e toque em Atualizar.'); aoMudarClientes(); return; }
  const locais = new Map(Store.clientes.filter(c => sujo.has(c.id)).map(c => [c.id, c]));
  Store.clientes = data.map(r => locais.get(r.id) || normalizar(r)); Store.modo = 'nuvem';
  modoVisual('Conectado ao banco de dados', true); faixa('');
  aoMudarClientes();
  if (!canal) {
    canal = sb.channel('clientes-mudancas').on('postgres_changes', { event: '*', schema: 'public', table: 'clientes' }, p => {
      if (p.eventType === 'DELETE') Store.clientes = Store.clientes.filter(c => c.id !== p.old?.id);
      else if (p.new?.id) {
        const n = normalizar(p.new), i = Store.clientes.findIndex(c => c.id === n.id);
        if (i < 0) Store.clientes.push(n); else if (!sujo.has(n.id)) Store.clientes[i] = n;
      }
      aoMudarClientes();
    }).subscribe();
  }
}
function salvarCliente(c, imediato) {
  if (!c || c.ex) return;
  sujo.add(c.id);
  const f = fila[c.id] ||= {};
  clearTimeout(f.t); marcaSalvo('Salvando…');
  f.t = setTimeout(() => escrever(c.id), imediato ? 0 : 700);
}
async function escrever(id) {
  const f = fila[id] ||= {};
  if (f.voo) { f.pend = true; return; }
  const c = Store.clientes.find(x => x.id === id);
  if (!c) { sujo.delete(id); return; }
  f.voo = true;
  let error = null;
  try { ({ error } = await sb.from('clientes').update(corpo(c)).eq('id', id)); } catch (e) { error = e; }
  marcaSalvo(error ? 'Não consegui salvar agora; tento de novo na próxima alteração.' : 'Salvo no banco de dados');
  f.voo = false;
  if (f.pend) { f.pend = false; escrever(id); } else sujo.delete(id);
}
async function excluirCliente(id) {
  const { error } = await sb.from('clientes').delete().eq('id', id);
  if (error) { faixa('Não consegui excluir agora. Tente de novo.'); return; }
  Store.clientes = Store.clientes.filter(c => c.id !== id);
}
function marcarVisto(c) { if (c && !c.ex && c.visto === false) { c.visto = true; salvarCliente(c, true); } }
async function inserirCliente(dados) {
  const { data, error } = await sb.from('clientes').insert(dados).select().single();
  if (error) throw error;
  const n = normalizar(data);
  if (!Store.clientes.some(c => c.id === n.id)) Store.clientes.push(n);
  return n;
}
function baixarBlob(blob, nome) {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = nome; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ---- login
let modoLogin = 'entrar';
function mostrarLogin() { for (const v of ['inicio', 'caso', 'livro', 'regras']) $('v-' + v).hidden = true; $('v-login').hidden = false; $('navAbas').hidden = true; $('sair').hidden = true; }
function esconderLogin() { $('v-login').hidden = true; $('navAbas').hidden = false; $('sair').hidden = false; }
function trocarModoLogin(m) {
  modoLogin = m;
  $('tl-entrar').setAttribute('aria-selected', m === 'entrar'); $('tl-primeiro').setAttribute('aria-selected', m === 'primeiro');
  $('wSenha2').hidden = m !== 'primeiro';
  $('lSenha').autocomplete = m === 'primeiro' ? 'new-password' : 'current-password';
  $('lEntrar').textContent = m === 'primeiro' ? 'Criar meu acesso' : 'Entrar';
  $('lDica').textContent = m === 'primeiro' ? 'Só os e-mails da equipe podem criar acesso. Escolha uma senha com pelo menos 8 caracteres.' : '';
  $('lErro').textContent = '';
}
$('tl-entrar').addEventListener('click', () => trocarModoLogin('entrar'));
$('tl-primeiro').addEventListener('click', () => trocarModoLogin('primeiro'));
$('fLogin').addEventListener('submit', async e => {
  e.preventDefault();
  if (!sb) return;
  const email = $('lEmail').value.trim().toLowerCase(), senha = $('lSenha').value;
  $('lErro').textContent = '';
  if (!email || !senha) { $('lErro').textContent = 'Preencha o e-mail e a senha.'; return; }
  if (modoLogin === 'primeiro' && senha !== $('lSenha2').value) { $('lErro').textContent = 'As duas senhas não estão iguais.'; return; }
  const b = $('lEntrar'); b.disabled = true;
  try {
    if (modoLogin === 'primeiro') {
      const h = { 'Content-Type': 'application/json', apikey: CFG.supabaseKey };
      if (/^eyJ/.test(CFG.supabaseKey)) h.Authorization = 'Bearer ' + CFG.supabaseKey;
      const r = await fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/functions/v1/primeiro-acesso', { method: 'POST', headers: h, body: JSON.stringify({ email, senha }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { $('lErro').textContent = ({ nao_autorizado: 'Este e-mail não está na lista da equipe.', ja_existe: 'Este e-mail já tem acesso. Use a aba Entrar.', senha_curta: 'A senha precisa ter pelo menos 8 caracteres.', email: 'Confira o e-mail.' })[j.erro] || 'Não consegui criar o acesso agora.'; return; }
    }
    const { error } = await sb.auth.signInWithPassword({ email, password: senha });
    if (error) $('lErro').textContent = /invalid/i.test(error.message || '') ? 'E-mail ou senha incorretos.' : 'Não consegui entrar agora. Tente de novo.';
    else { $('lSenha').value = ''; $('lSenha2').value = ''; trocarModoLogin('entrar'); }
  } catch (err) { $('lErro').textContent = 'Sem conexão com o servidor. Confira a internet.'; }
  finally { b.disabled = false; }
});
$('sair').addEventListener('click', async () => { try { await sb?.auth.signOut(); } catch (e) {} });

