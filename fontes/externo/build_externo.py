"""Gera o site externo (Netlify + Supabase) a partir das mesmas fontes do Painel no Claude.
Uso: python3 build_externo.py [SUPABASE_URL] [SUPABASE_KEY] [WHATS_POLLY]"""
import pathlib, sys, re
raiz = pathlib.Path(__file__).parent
src = raiz.parent / 'src'
partes = raiz / 'partes'
# No repositório (pasta supabase/ ao lado de fontes/) o site é gerado na raiz; aqui no rascunho, em externo/site.
saida = raiz.parent.parent if (raiz.parent.parent / 'supabase').is_dir() else raiz / 'site'
import shutil, json
for velho in (saida / 'publico', saida / 'netlify' / 'functions'):
    shutil.rmtree(velho, ignore_errors=True)
# Endereço e chave pública do Supabase + WhatsApp da Polly: argumentos, ou o arquivo config.json ao lado deste script.
conf = json.loads((raiz / 'config.json').read_text(encoding='utf-8')) if (raiz / 'config.json').exists() else {}
URL = sys.argv[1] if len(sys.argv) > 1 else conf.get('supabaseUrl', 'COLE_AQUI_URL')
CHAVE = sys.argv[2] if len(sys.argv) > 2 else conf.get('supabaseKey', 'COLE_AQUI_CHAVE')
WHATS = sys.argv[3] if len(sys.argv) > 3 else conf.get('whatsPolly', '')
ler = lambda p: p.read_text(encoding='utf-8')
schema, conteudo, livro = (ler(src / n).strip() for n in ('schema.js', 'conteudo.js', 'livro.js'))

def troca(t, velho, novo, n=1):
    c = t.count(velho)
    assert c == n, f'esperava {n}x, achei {c}x: {velho[:90]!r}'
    return t.replace(velho, novo)

def troca_bloco(t, inicio, fim, novo, inclui_fim=False):
    i = t.index(inicio); j = t.index(fim, i)
    if inclui_fim: j += len(fim)
    return t[:i] + novo + t[j:]

LIBS = '<script src="/config.js"></script>\n'
SUPA = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js"></script>\n'

# ---------------- formulário da cliente ----------------
t = ler(src / 'anamnese.html')
t = re.sub(r'<meta name="claude:search"[^>]*>\n', '', t)
t = troca(t, '  <claude-share class="partilha"></claude-share>\n', '')
t = troca_bloco(t, '<section class="capa fim" id="fim" hidden>', '</section>', ler(partes / 'cliente_fim.html').strip(), inclui_fim=True)
t = troca(t, '<section class="tela" id="tela" hidden>', '<section class="tela" id="tela" hidden>\n  <input type="text" id="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">')
t = troca(t, '</head>', '<style>\n' + ler(partes / 'cliente_papel.css') + '</style>\n</head>')
t = troca(t, "  if (st.i < TELAS.length - 1) st.i++; else st.fase = 'fim';", "  if (st.i < TELAS.length - 1) st.i++; else { enviar(); return; }")
t = troca_bloco(t, 'function mensagem() {', "$('nova').addEventListener('click', () => { apagar(); st = novo(); render(); });", ler(partes / 'cliente_envio.js'), inclui_fim=True)
t = troca(t, '<script>\n{\nconst S = __SCHEMA__;', LIBS + '<script>\n{\nconst S = __SCHEMA__;')
t = troca(t, '__SCHEMA__', schema)
assert 'window.claude?.use' not in t and 'claude-share' not in t
(saida / 'publico').mkdir(parents=True, exist_ok=True)
(saida / 'publico' / 'index.html').write_text(t, encoding='utf-8')

# ---------------- painel da Polly ----------------
p = ler(src / 'painel.html')
p = re.sub(r'<meta name="claude:search"[^>]*>\n', '<meta name="robots" content="noindex, nofollow">\n', p)
p = troca(p, '<claude-share></claude-share>', '<button type="button" class="sair" id="sair" hidden>Sair</button>')
p = troca(p, '<nav class="abas" aria-label="Seções">', '<nav class="abas" id="navAbas" aria-label="Seções" hidden>')
p = troca(p, '.abas a.on{background:var(--bg);color:var(--ink)}', '.abas a.on{background:var(--bg);color:var(--ink)}\n.sair{background:transparent;border:1px solid rgb(232 207 159 / .6);color:#f6dbe4;border-radius:999px;min-height:40px;padding:6px 16px;cursor:pointer;font:inherit}')
p = troca(p, 'textarea,input[type=text],input[type=number],input[type=search]{', 'textarea,input[type=text],input[type=number],input[type=search],input[type=email],input[type=password]{')
p = troca(p, '.tag{display:inline-block;', '.topo:has(#navAbas[hidden]){padding-bottom:20px}\n.gpt{background:light-dark(#fffafb,#1d0e15);border:1px solid var(--line);border-radius:18px;padding:16px 18px;margin:16px 0 22px}\n.gpt h3{margin-top:0}\n.gpt textarea{min-height:130px}\n.login{max-width:470px;margin:10px auto 0}\n.grande{width:100%;min-height:54px;margin-top:18px}\n.tag.nova{background:#e8cf9f;color:#2f0a1b}\n.tag{display:inline-block;')
p = troca(p, '<main>\n<section id="v-inicio">', '''<main>
<section id="v-login" hidden>
  <div class="card login">
    <h2>Entrar no painel</h2>
    <p class="mute">Acesso restrito à equipe da Polly Itacaramby.</p>
    <div class="abas2" role="tablist" aria-label="Tipo de acesso"><button type="button" role="tab" id="tl-entrar" aria-selected="true">Entrar</button><button type="button" role="tab" id="tl-primeiro" aria-selected="false">Primeiro acesso</button></div>
    <form id="fLogin" novalidate>
      <label class="f" for="lEmail"><span class="q">E-mail</span><input id="lEmail" type="email" autocomplete="username" inputmode="email"></label>
      <label class="f" for="lSenha"><span class="q">Senha</span><input id="lSenha" type="password" autocomplete="current-password"></label>
      <label class="f" for="lSenha2" id="wSenha2" hidden><span class="q">Repita a senha</span><input id="lSenha2" type="password" autocomplete="new-password"></label>
      <button type="submit" class="btn pri grande" id="lEntrar">Entrar</button>
      <p class="erro" id="lErro" role="alert"></p>
      <p class="mute" id="lDica"></p>
    </form>
    <p class="erro" id="lAviso" role="alert"></p>
  </div>
</section>
<section id="v-inicio">''')
p = troca(p, "document.querySelector('.abas2').addEventListener('click'", "document.querySelector('#v-caso .abas2').addEventListener('click'")
p = troca(p, '<div class="cab-lista"><h2>Clientes</h2><span class="mute" id="contagem"></span></div>', '<div class="cab-lista"><h2>Clientes</h2><span class="mute" id="contagem"></span><button type="button" class="btn mini" id="atualizar">Atualizar</button></div>')
p = troca(p, '<div class="faixa" id="iaIndisp" hidden>A IA aparece quando o painel é aberto no Claude por uma conta com acesso (a do Tiago, ou a sua convidada como editora) e quando você permite o uso.</div>',
             '''<div class="gpt">
          <h3>Pelo ChatGPT</h3>
          <p class="mute">Usa o plano do ChatGPT que vocês já pagam, sem custo extra. O pedido leva o caso inteiro, o estudo do livro e o método.</p>
          <div class="linha"><button type="button" class="btn pri" id="gptCopiar">1. Copiar pedido do estudo</button><a class="btn" id="gptAbrir" href="https://chatgpt.com/" target="_blank" rel="noopener">2. Abrir o ChatGPT</a></div>
          <p class="mute" id="gptStatus" role="status"></p>
          <textarea id="gptCaixa" hidden aria-label="Pedido para copiar"></textarea>
          <label class="f" for="gptResposta"><span class="q">3. Cole aqui a resposta do ChatGPT</span><textarea id="gptResposta" placeholder="Cole o estudo que o ChatGPT escreveu…"></textarea></label>
          <div class="linha"><button type="button" class="btn pri" id="gptGuardar">Guardar no histórico</button></div>
        </div>
        <h3>IA automática (opcional)</h3>
        <p class="mute">Escreve o estudo aqui mesmo, sem copiar e colar. Precisa de uma chave de API, cobrada à parte, por uso.</p>
        <div class="faixa" id="iaIndisp" hidden>A IA automática ainda não está ligada. Enquanto isso, use o ChatGPT logo acima.</div>''')
p = troca(p, '<div class="linha"><button type="button" class="btn pri" id="iaPerguntar">Perguntar à IA</button></div>',
             '<div class="linha"><button type="button" class="btn" id="gptCopiarPergunta">Copiar para o ChatGPT</button><button type="button" class="btn pri" id="iaPerguntar">Perguntar à IA automática</button></div>\n        <p class="mute" id="gptStatus2" role="status"></p>')
p = troca(p, "${a.tipo === 'completa' ? 'Estudo completo do caso' : 'Pergunta: ' + esc(String(a.pergunta || '').slice(0, 90))}</b>",
             "${a.tipo === 'completa' ? 'Estudo completo do caso' : 'Pergunta: ' + esc(String(a.pergunta || '').slice(0, 90))}${a.modelo === 'ChatGPT' ? ' · ChatGPT' : ''}</b>")
p = troca(p, 'Cole aqui a mensagem que a cliente enviou pelo WhatsApp ao terminar o Mapa da Imagem.', 'As respostas do formulário chegam sozinhas na lista ao lado. Use esta área só para colar uma mensagem que veio pelo WhatsApp.')
p = troca_bloco(p, '// ================= armazenamento =================', '// ================= estado e navegação =================', ler(partes / 'painel_armazenamento.js'))
p = troca(p, "const dataBR = iso => { const [a, m, d] = String(iso || '').split('-'); return d ? `${d}/${m}/${a}` : ''; };",
             "const dataBR = v => { if (!v) return ''; const m = String(v).match(/^(\\d{4})-(\\d{2})-(\\d{2})$/); const dt = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(v); return isNaN(dt) ? '' : dt.toLocaleDateString('pt-BR'); };")
p = troca(p, "function rota() {\n", "function rota() {\n  if (!sessao) { mostrarLogin(); return; }\n")
p = troca(p, "function renderCaso() {\n  const c = atual(); if (!c) return;\n", "function renderCaso() {\n  const c = atual(); if (!c) return;\n  marcarVisto(c);\n")
p = troca(p, "${c.ex ? '<span class=\"tag\">Exemplo</span>' : ''}</span>", "${c.ex ? '<span class=\"tag\">Exemplo</span>' : ''}${c.visto === false ? '<span class=\"tag nova\">Nova</span>' : ''}</span>")
p = troca_bloco(p, 'function criarCliente(nome, resp) {', "$('importar').addEventListener", '''async function criarCliente(nome, resp) {
  try {
    const c = await inserirCliente({ nome, resp: resp || {}, origem: 'painel', visto: true });
    $('cola').value = ''; $('dupBox').hidden = true; pendenteNova = null; $('erroCola').textContent = '';
    abrirCaso(c.id, 'respostas');
  } catch (e) { $('erroCola').textContent = 'Não consegui criar a ficha agora. Confira a internet e tente de novo.'; }
}
''')
p = troca_bloco(p, "$('bkRestaurar').addEventListener('click', () => {", '// ================= ficha do caso =================', '''$('bkRestaurar').addEventListener('click', async () => {
  let lista;
  try { const d = JSON.parse($('bkTexto').value); lista = Array.isArray(d) ? d : d.clientes; if (!Array.isArray(lista)) throw 0; }
  catch (e) { $('bkStatus').textContent = 'Esse texto não parece um backup do Mapa da Imagem.'; return; }
  let n = 0, pulou = 0;
  for (const c of lista) {
    if (!c || !c.nome) continue;
    if (Store.clientes.some(x => norm(x.nome) === norm(c.nome) && JSON.stringify(x.resp || {}) === JSON.stringify(c.resp || {}))) { pulou++; continue; }
    const dados = { nome: c.nome, resp: c.resp || {}, perc: c.perc || null, obs: c.obs || '', inc: c.inc !== false, notas: c.notas || '', origem: 'importado', visto: true };
    if (c.criado) { const d = new Date(String(c.criado).length === 10 ? c.criado + 'T12:00:00' : c.criado); if (!isNaN(d)) dados.criado = d.toISOString(); }
    try { await inserirCliente(dados); n++; } catch (e) {}
  }
  renderLista(); $('bkStatus').textContent = `${n} cliente(s) trazida(s) para o banco.${pulou ? ` ${pulou} já estava(m) aqui.` : ''}`;
});

''')
p = troca_bloco(p, 'let anAtuais = [], anExemplo = [], pararAn = null, iaCtl = null, iaOcupada = false;', 'function renderAnalises() {', ler(partes / 'painel_ia_a.js'))
p = troca_bloco(p, 'function msgIA(e) {', "$('iaParar').addEventListener('click', () => iaCtl?.abort());", ler(partes / 'painel_ia_b.js').rstrip() + '\n' + ler(partes / 'painel_chatgpt.js').rstrip(), inclui_fim=True)
p = troca(p, '  if (!dl) return;\n', '')
p = troca(p, "    await dl.save({ filename: nome, data: pdf.output('blob') });", "    baixarBlob(pdf.output('blob'), nome);")
i = p.index('// ================= início ================='); j = p.index('}\n</script>', i)
p = p[:i] + ler(partes / 'painel_boot.js') + p[j:]
p = troca(p, '<script>\n{\nconst S = __SCHEMA__;', SUPA + LIBS + '<script>\n{\nconst S = __SCHEMA__;')
p = p.replace('__SCHEMA__', schema).replace('__CONTEUDO__', conteudo).replace('__LIVRO__', livro)
for proibido in ('window.claude', 'db.collection', 'dl.save', 'claude-share', 'verificarMigracao'):
    assert proibido not in p, proibido
(saida / 'publico' / 'painel').mkdir(parents=True, exist_ok=True)
(saida / 'publico' / 'painel' / 'index.html').write_text(p, encoding='utf-8')

# ---------------- configuração, Netlify ----------------
(saida / 'publico' / 'config.js').write_text(f"window.MAPA_CONFIG = {{\n  supabaseUrl: '{URL}',\n  supabaseKey: '{CHAVE}',\n  whatsPolly: '{WHATS}'\n}};\n", encoding='utf-8')
(saida / 'netlify' / 'functions').mkdir(parents=True, exist_ok=True)
(saida / 'netlify' / 'functions' / 'manter-ativo.mjs').write_text(ler(raiz / 'netlify' / 'manter-ativo.mjs').replace('__SUPABASE_URL__', URL).replace('__SUPABASE_KEY__', CHAVE), encoding='utf-8')
toml = ler(raiz / 'netlify.toml')
if not CHAVE.startswith('COLE_AQUI'):
    # A chave publishable é pública por natureza: avisa o verificador de segredos do Netlify para não barrar a publicação.
    toml += f'\n[build.environment]\n  SECRETS_SCAN_SMART_DETECTION_OMIT_VALUES = "{CHAVE}"\n'
(saida / 'netlify.toml').write_text(toml, encoding='utf-8')
for pasta in ('publico', 'netlify'):
    for f in sorted((saida / pasta).rglob('*')):
        if f.is_file(): print(f.relative_to(saida), f.stat().st_size)
