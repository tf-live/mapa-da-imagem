"""Monta o site do Mapa da Imagem (Netlify) a partir das fontes desta pasta.
Uso (na raiz do repositório): python3 fontes/externo/montar.py
Lê o endereço e a chave pública do Supabase, o WhatsApp da Polly e o endereço do site de config.json.
Os arquivos da marca vêm prontos de fontes/marca/arquivos (gerados por fontes/marca/gerar.py)."""
import hashlib, json, pathlib, shutil
raiz = pathlib.Path(__file__).resolve().parent      # fontes/externo
repo = raiz.parent.parent                           # raiz do repositório
src = raiz.parent / 'src'                           # perguntas (schema.js) e estudo do livro (livro.js)
ler = lambda p: p.read_text(encoding='utf-8')
conf = json.loads(ler(raiz / 'config.json'))
schema, livro, metodo, mapa_pdf = ler(src / 'schema.js').strip(), ler(src / 'livro.js').strip(), ler(raiz / 'metodo.js').strip(), ler(raiz / 'mapa-pdf.js').strip()
def troca(t, a, b):
    assert t.count(a) == 1, f'esperava 1x {a}'
    return t.replace(a, b)
form = troca(troca(ler(raiz / 'formulario.html'), '__SCHEMA__', schema), '__MAPA_PDF__', mapa_pdf)
site = conf['siteUrl'].rstrip('/')                 # endereço público: usado na prévia do link (WhatsApp, redes)
assert form.count('__SITE__') == 2
form = form.replace('__SITE__', site)
painel = ler(raiz / 'painel.html')
for a, b in (('__SCHEMA__', schema), ('__CONTEUDO__', metodo), ('__LIVRO__', livro), ('__MAPA_PDF__', mapa_pdf)):
    painel = troca(painel, a, b)
pub = repo / 'publico'
shutil.rmtree(pub, ignore_errors=True); (pub / 'painel').mkdir(parents=True)
(pub / 'index.html').write_text(form, encoding='utf-8')
(pub / 'painel' / 'index.html').write_text(painel, encoding='utf-8')
# marca: logos, ícones, prévia de link e a página do kit (publico/marca/)
marca = raiz.parent / 'marca'
shutil.copytree(marca / 'arquivos', pub / 'marca')
shutil.copytree(marca / 'pdf', pub / 'marca' / 'pdf')      # fontes e imagens do Mapa em PDF
shutil.copy(marca / 'kit.html', pub / 'marca' / 'index.html')
shutil.copy(marca / 'arquivos' / 'favicon.ico', pub / 'favicon.ico')
manifesto = {'name': 'Mapa da Imagem · Painel da Polly', 'short_name': 'Mapa da Imagem', 'lang': 'pt-BR',
             'start_url': '/painel/', 'scope': '/painel/', 'display': 'browser',   # abre no navegador: PDFs e downloads continuam funcionando
             'background_color': '#0b0909', 'theme_color': '#0b0909',
             'icons': [{'src': '/marca/icone-192.png', 'sizes': '192x192', 'type': 'image/png'},
                       {'src': '/marca/icone-512.png', 'sizes': '512x512', 'type': 'image/png'},
                       {'src': '/marca/icone-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}]}
(pub / 'painel' / 'manifest.webmanifest').write_text(json.dumps(manifesto, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
# a versão no topo do config.js muda quando as páginas mudam: serve para conferir no site se a publicação terminou
versao = hashlib.md5((form + painel).encode('utf-8')).hexdigest()[:8]
(pub / 'config.js').write_text(f'// versão {versao}\n' + "window.MAPA_CONFIG = {\n  supabaseUrl: '%s',\n  supabaseKey: '%s',\n  whatsPolly: '%s',\n  envioDoMapa: %s\n};\n" % (conf['supabaseUrl'], conf['supabaseKey'], conf.get('whatsPolly', ''), 'true' if conf.get('envioDoMapa') else 'false'), encoding='utf-8')
fn = repo / 'netlify' / 'functions'
shutil.rmtree(fn, ignore_errors=True); fn.mkdir(parents=True)
(fn / 'manter-ativo.mjs').write_text(ler(raiz / 'netlify' / 'manter-ativo.mjs').replace('__SUPABASE_URL__', conf['supabaseUrl']).replace('__SUPABASE_KEY__', conf['supabaseKey']), encoding='utf-8')
# a chave publishable é pública por natureza: avisa o verificador de segredos do Netlify
(repo / 'netlify.toml').write_text(ler(raiz / 'netlify.toml') + '\n[build.environment]\n  SECRETS_SCAN_SMART_DETECTION_OMIT_VALUES = "%s"\n' % conf['supabaseKey'], encoding='utf-8')
for f in (pub / 'index.html', pub / 'painel' / 'index.html', pub / 'config.js', pub / 'painel' / 'manifest.webmanifest', pub / 'marca' / 'index.html', fn / 'manter-ativo.mjs'):
    print(f.relative_to(repo), f.stat().st_size)
print('versão', versao)
print('marca:', len(list((pub / 'marca').iterdir())), 'arquivos')
