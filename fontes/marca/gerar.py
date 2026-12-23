"""Gera todos os arquivos da marca Mapa da Imagem em fontes/marca/arquivos/.

Uso (na raiz do repositório):  python3 fontes/marca/gerar.py
Depois rode o montar.py, que copia esses arquivos para o site (publico/marca/).

Tudo sai de uma imagem só: fontes/marca/original/logo-mapa-da-imagem.png, o logo que a Polly enviou
(figura feminina sobre a concha, estrela e o nome "Mapa da Imagem", em dourado sobre preto).
Para trocar o logo por uma versão nova no mesmo desenho, substitua esse arquivo e rode os dois scripts.
Se o desenho mudar de lugar na imagem, ajuste os recortes em RECORTES.

Precisa de: Python com Pillow e numpy.
"""
import pathlib
import numpy as np
from PIL import Image

AQUI = pathlib.Path(__file__).resolve().parent
ORIGINAL, SAIDA = AQUI / 'original' / 'logo-mapa-da-imagem.png', AQUI / 'arquivos'

FUNDO = (11, 9, 9)                                            # preto da marca, #0b0909
BRILHO = ((42, 34, 23), (13, 11, 10), (5, 4, 4))              # o mesmo degradê da capa do formulário
# esquerda, topo, direita, base (na imagem original, 1089 x 1444)
RECORTES = {'logo': (125, 0, 965, 1312),                      # desenho e nome
            'simbolo': (181, 0, 901, 972),                    # só o desenho, com o círculo no centro
            'busto': (405, 6, 685, 326)}                      # estrela e perfil: o que se lê em tamanho pequeno


def sem_mancha(a):
    """Apaga um pontinho solto que sobrou embaixo do último M (cerca de 8 x 14 px)."""
    for y in range(1191, 1211):
        a[y, max(856, 859 - (y - 1191) // 2):871] = 0
    return a


def transparente(img, piso=0.035):
    """Tira o fundo preto sem perder o brilho: quanto mais escuro o ponto, mais transparente."""
    a = np.asarray(img.convert('RGB')).astype(np.float32) / 255
    alfa = np.clip((a.max(axis=2) - piso) / (1 - piso), 0, 1)
    cor = np.where(alfa[..., None] > 0, np.clip(a / np.maximum(alfa[..., None], 1e-4), 0, 1), 0)
    return Image.fromarray((np.dstack([cor, alfa]) * 255 + .5).astype('uint8'), 'RGBA')


def esmaecer_base(img, inicio, fim, ambar=(196, 128, 46)):
    """Some com a borda de baixo aos poucos, da linha `inicio` até a `fim`, puxando para o âmbar (sem isso fica cinza)."""
    a = np.asarray(img).astype(np.float32); h = a.shape[0]
    rampa = np.clip((fim - np.arange(h)) / max(1, fim - inicio), 0, 1)[:, None]
    a[..., :3] = a[..., :3] * rampa[..., None] + np.array(ambar, np.float32) * (1 - rampa[..., None])
    a[..., 3] *= rampa
    return Image.fromarray(a.astype('uint8'), 'RGBA')


def no_centro(img, w, h, altura, fundo=None, dy=0):
    """Põe a imagem no centro de um quadro w x h, com a altura pedida (e sem passar da largura)."""
    k = min(altura / img.height, w * .96 / img.width)
    r = img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS)
    q = Image.new('RGBA', (w, h), (0, 0, 0, 0)) if fundo is None else fundo.convert('RGBA').resize((w, h))
    q.alpha_composite(r, ((w - r.width) // 2, (h - r.height) // 2 + dy))
    return q


def liso(cor=FUNDO): return Image.new('RGB', (8, 8), cor)


def brilho(w, h, cx=.5, cy=.42):
    """Fundo preto com um halo dourado bem leve atrás do logo."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    t = np.hypot((x / w - cx) / .75, (y / h - cy) / .95)
    c = np.dstack([np.interp(t, (0, .52, 1), [p[i] for p in BRILHO]) for i in range(3)])
    c += np.random.default_rng(7).uniform(-.5, .5, c.shape)    # evita faixas no degradê
    return Image.fromarray(np.clip(c + .5, 0, 255).astype('uint8'), 'RGB')


def main():
    SAIDA.mkdir(exist_ok=True)
    for velho in SAIDA.iterdir(): velho.unlink()
    original = Image.fromarray(sem_mancha(np.asarray(Image.open(ORIGINAL).convert('RGB')).copy()))
    tudo = transparente(original)
    logo = tudo.crop(RECORTES['logo'])
    simbolo = esmaecer_base(tudo.crop(RECORTES['simbolo']), 966, 972)
    # busto: sem os pontinhos do arco, que viram sujeira em 32 px
    b = np.asarray(tudo.crop(RECORTES['busto'])).copy(); x0, y0 = RECORTES['busto'][:2]
    yy, xx = np.mgrid[0:b.shape[0], 0:b.shape[1]]; yy, xx = yy + y0, xx + x0
    b[((yy < 135) & ((xx < 465) | (xx > 594))) | ((yy < 98) & (xx < 495)), 3] = 0
    busto = esmaecer_base(Image.fromarray(b, 'RGBA'), 262, 318)

    salvar = lambda im, nome, **k: im.save(SAIDA / nome, **k)
    # logo completo
    salvar(logo, 'logo.png', optimize=True)
    salvar(original, 'logo-fundo-preto.png', optimize=True)
    # capa do formulário: sobre preto, bem mais leve; o CSS (mix-blend-mode: screen) funde o preto com o fundo da página
    salvar(original.crop(RECORTES['logo']), 'logo-capa.webp', quality=86, method=6)
    # símbolo (quadrado, sem o nome)
    quadrado = no_centro(simbolo, 1000, 1000, 992)
    salvar(quadrado, 'simbolo.png', optimize=True)
    salvar(quadrado.resize((560, 560), Image.LANCZOS), 'simbolo.webp', quality=86, method=6)   # telas e capas dos PDFs
    # ícones
    icone = lambda t, parte: no_centro(busto, t * 2, t * 2, t * 2 * parte, liso()).convert('RGB').resize((t, t), Image.LANCZOS)
    salvar(icone(180, .84), 'apple-touch-icon.png')
    salvar(icone(192, .86), 'icone-192.png')
    salvar(icone(512, .86), 'icone-512.png')
    salvar(icone(512, .68), 'icone-maskable-512.png')
    salvar(icone(32, .97), 'favicon-32.png')
    icone(48, .97).save(SAIDA / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)], append_images=[icone(16, .99), icone(32, .97)])
    # redes sociais
    salvar(no_centro(simbolo, 1080, 1080, 880, brilho(1080, 1080)).convert('RGB'), 'foto-de-perfil.jpg', quality=92)
    salvar(no_centro(logo, 1200, 630, 612, brilho(1200, 630)).convert('RGB'), 'compartilhar.jpg', quality=92)
    for f in sorted(SAIDA.iterdir()): print(f'{f.name:28} {f.stat().st_size:>8}')


if __name__ == '__main__':
    main()
