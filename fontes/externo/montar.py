"""Monta o site do Mapa da Imagem (Netlify) a partir das fontes desta pasta.
Uso (na raiz do repositório): python3 fontes/externo/montar.py
Lê o endereço e a chave pública do Supabase e o WhatsApp da Polly de config.json."""
import json, pathlib, shutil
raiz = pathlib.Path(__file__).resolve().parent      # fontes/externo
repo = raiz.parent.parent                           # raiz do repositório
src = raiz.parent / 'src'                           # perguntas (schema.js) e estudo do livro (livro.js)
ler = lambda p: p.read_text(encoding='utf-8')
conf = json.loads(ler(raiz / 'config.json'))
schema, livro, metodo = ler(src / 'schema.js').strip(), ler(src / 'livro.js').strip(), ler(raiz / 'metodo.js').strip()
def troca(t, a, b):
    assert t.count(a) == 1, f'esperava 1x {a}'
    return t.replace(a, b)
form = troca(ler(raiz / 'formulario.html'), '__SCHEMA__', schema)
painel = ler(raiz / 'painel.html')
for a, b in (('__SCHEMA__', schema), ('__CONTEUDO__', metodo), ('__LIVRO__', livro)):
    painel = troca(painel, a, b)
pub = repo / 'publico'
shutil.rmtree(pub, ignore_errors=True); (pub / 'painel').mkdir(parents=True)
(pub / 'index.html').write_text(form, encoding='utf-8')
(pub / 'painel' / 'index.html').write_text(painel, encoding='utf-8')
(pub / 'config.js').write_text("window.MAPA_CONFIG = {\n  supabaseUrl: '%s',\n  supabaseKey: '%s',\n  whatsPolly: '%s'\n};\n" % (conf['supabaseUrl'], conf['supabaseKey'], conf.get('whatsPolly', '')), encoding='utf-8')
fn = repo / 'netlify' / 'functions'
shutil.rmtree(fn, ignore_errors=True); fn.mkdir(parents=True)
(fn / 'manter-ativo.mjs').write_text(ler(raiz / 'netlify' / 'manter-ativo.mjs').replace('__SUPABASE_URL__', conf['supabaseUrl']).replace('__SUPABASE_KEY__', conf['supabaseKey']), encoding='utf-8')
# a chave publishable é pública por natureza: avisa o verificador de segredos do Netlify
(repo / 'netlify.toml').write_text(ler(raiz / 'netlify.toml') + '\n[build.environment]\n  SECRETS_SCAN_SMART_DETECTION_OMIT_VALUES = "%s"\n' % conf['supabaseKey'], encoding='utf-8')
for f in (pub / 'index.html', pub / 'painel' / 'index.html', pub / 'config.js', fn / 'manter-ativo.mjs'):
    print(f.relative_to(repo), f.stat().st_size)
