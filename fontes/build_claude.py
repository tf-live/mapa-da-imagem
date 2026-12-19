import pathlib
root = pathlib.Path(__file__).parent
ler = lambda n: (root / 'src' / n).read_text(encoding='utf-8').strip()
schema, conteudo, livro = ler('schema.js'), ler('conteudo.js'), ler('livro.js')
for nome, destino in [('anamnese.html', 'anamnese/index.html'), ('painel.html', 'painel/index.html')]:
    t = (root / 'src' / nome).read_text(encoding='utf-8')
    assert t.count('__SCHEMA__') == 1, nome
    t = t.replace('__SCHEMA__', schema)
    if '__CONTEUDO__' in t:
        t = t.replace('__CONTEUDO__', conteudo).replace('__LIVRO__', livro)
    (root / destino).write_text(t, encoding='utf-8')
    print(destino, len(t))
