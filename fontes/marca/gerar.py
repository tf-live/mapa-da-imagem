"""Gera todos os arquivos da marca Mapa da Imagem em fontes/marca/arquivos/.

Uso (na raiz do repositório):  python3 fontes/marca/gerar.py
Depois rode o montar.py, que copia esses arquivos para o site (publico/marca/).

Precisa de: Python com fonttools, uharfbuzz e Pillow; npm (baixa as fontes do Google pelo Fontsource,
licença OFL) e Playwright com Chrome (para os PNG e JPG). Os arquivos gerados ficam guardados no repositório,
então o site não depende deste script para funcionar.
"""
import asyncio, io, math, os, pathlib, shutil, subprocess, sys, tarfile, tempfile

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from geometria import contorno_pose1, pose2, pol, P, F, R, kite, ESTRELA
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import uharfbuzz as hb

SAIDA, CACHE = AQUI / 'arquivos', AQUI / '.cache'

# ------------------------------------------------------------------ cores da identidade (iguais às do site)
OURO = ('#f3e2b6', '#d2b16f', '#a5834a')      # degradê do símbolo
FUNDO = '#0b0909'                               # preto da marca
CREME, OURO_CLARO, BEGE, OURO_LINHA = '#f6efe4', '#e3c98f', '#b2a493', '#c9a96a'
CAPA = 'radial-gradient(120% 90% at 75% 15%,#2a2217 0%,#0d0b0a 52%,#050404 100%)'   # o mesmo da capa do formulário

# ------------------------------------------------------------------ fontes
FONTES = {'cormorant-500': ('cormorant-garamond', 'cormorant-garamond-latin-500-normal.woff'),
          'cormorant-600': ('cormorant-garamond', 'cormorant-garamond-latin-600-normal.woff'),
          'pinyon': ('pinyon-script', 'pinyon-script-latin-400-normal.woff'),
          'jost-500': ('jost', 'jost-latin-500-normal.woff')}

def arquivo_fonte(chave):
    pacote, arq = FONTES[chave]
    ttf = CACHE / arq.replace('.woff', '.ttf')
    if not ttf.exists():
        CACHE.mkdir(exist_ok=True)
        tgz = next(CACHE.glob(f'fontsource-{pacote}-*.tgz'), None)
        if tgz is None:
            nome = subprocess.run(['npm', 'pack', f'@fontsource/{pacote}@5', '--silent'], cwd=CACHE,
                                  capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1]
            tgz = CACHE / nome
        with tarfile.open(tgz) as t:
            dados = t.extractfile(f'package/files/{arq}').read()
        f = TTFont(io.BytesIO(dados)); f.flavor = None; f.save(ttf)
    return ttf

class Texto:
    """Texto convertido em curvas (com kerning e ligaduras via HarfBuzz): não depende da fonte instalada."""
    def __init__(self, chave):
        ttf = arquivo_fonte(chave)
        self.tt = TTFont(ttf); self.upem = self.tt['head'].unitsPerEm
        self.hb = hb.Font(hb.Face(hb.Blob.from_file_path(str(ttf))))
        self.gs, self.ordem = self.tt.getGlyphSet(), self.tt.getGlyphOrder()
        hh = self.tt['hhea']; self.asc, self.desc = hh.ascent / self.upem, -hh.descent / self.upem

    def _forma(self, texto):
        buf = hb.Buffer(); buf.add_str(texto); buf.guess_segment_properties(); hb.shape(self.hb, buf)
        return list(zip(buf.glyph_infos, buf.glyph_positions))

    def largura(self, texto, tam, espaco=0.0):
        g = self._forma(texto)
        return sum(p.x_advance for _, p in g) * tam / self.upem + espaco * (len(g) - 1)

    def base(self, topo, tam, entrelinha):
        """Linha de base de uma linha de texto como o navegador a põe numa caixa de altura tam*entrelinha."""
        return topo + (tam * entrelinha - (self.asc + self.desc) * tam) / 2 + self.asc * tam

    def caminho(self, texto, tam, x, base, espaco=0.0, alinhar='inicio', caixa=None):
        s = tam / self.upem
        if alinhar == 'centro': x -= self.largura(texto, tam, espaco) / 2
        partes = []
        for info, pos in self._forma(texto):
            nome = self.ordem[info.codepoint]
            m = (s, 0, 0, -s, x + pos.x_offset * s, base - pos.y_offset * s)
            pen = SVGPathPen(self.gs, ntos=F); self.gs[nome].draw(TransformPen(pen, m))
            if caixa is not None:
                bp = BoundsPen(self.gs); self.gs[nome].draw(TransformPen(bp, m))
                if bp.bounds: caixa.append(bp.bounds)
            if pen.getCommands(): partes.append(pen.getCommands())
            x += pos.x_advance * s + espaco
        return ' '.join(partes)

def letra(texto_obj, ch, cx, base, tam):
    return texto_obj.caminho(ch, tam, cx, base, alinhar='centro')

# ------------------------------------------------------------------ o símbolo
def gradiente(uid):
    return (f'<linearGradient id="{uid}g" gradientUnits="userSpaceOnUse" x1="70" y1="40" x2="330" y2="370">'
            f'<stop offset="0" stop-color="{OURO[0]}"/><stop offset=".5" stop-color="{OURO[1]}"/><stop offset="1" stop-color="{OURO[2]}"/></linearGradient>')

def simbolo(letras=True, pontilhado=True, peso=1.0, colaterais=True, construcao=False, uid='m', interno=False, meia_luz=True):
    """O símbolo completo, sobre fundo transparente.
    peso multiplica as espessuras (1 = uso grande; 1.9 = versão compacta para tamanhos pequenos).
    interno=True devolve só o conteúdo (para pôr dentro de outro SVG).
    meia_luz=False desenha a figura só em linha (marca d'água mais leve)."""
    w_circ, w_fig, w_p2, w_ag = 2.0 * peso, 2.0 * peso, 1.6 * peso, 1.3 * peso
    p1, p2 = contorno_pose1(), pose2()
    lim = 214 if letras else 186
    vb = f'{F(200 - lim)} {F(200 - lim)} {F(2 * lim)} {F(2 * lim)}'
    g = f'url(#{uid}g)'
    cheio = '<rect x="-60" y="-60" width="520" height="520" fill="#fff"/>'
    o = ['<defs>', f'<path id="{uid}1" d="{p1}"/>'] + [f'<path id="{uid}2{i}" d="{d}"/>' for i, d in enumerate(p2)] + [
        gradiente(uid),
        f'<clipPath id="{uid}e"><rect x="-60" y="-60" width="260" height="520"/></clipPath>',
        f'<clipPath id="{uid}d"><rect x="200" y="-60" width="260" height="520"/></clipPath>',
        # o que fica atrás da figura some sob ela, sem pintar fundo: o símbolo funciona sobre qualquer cor
        f'<mask id="{uid}f" maskUnits="userSpaceOnUse" x="-60" y="-60" width="520" height="520">{cheio}'
        + ''.join(f'<use xlink:href="#{uid}2{i}" fill="#000" stroke="#000" stroke-width="{F(w_p2 + 1.2 * peso)}" stroke-linejoin="round"/>' for i in range(len(p2)))
        + f'<use xlink:href="#{uid}1" fill="#000" stroke="#000" stroke-width="{F(w_fig + 1.6 * peso)}" stroke-linejoin="round"/></mask>',
        f'<mask id="{uid}p" maskUnits="userSpaceOnUse" x="-60" y="-60" width="520" height="520">{cheio}'
        f'<use xlink:href="#{uid}1" fill="#000" stroke="#000" stroke-width="{F(w_fig + 1.6 * peso)}" stroke-linejoin="round"/></mask>',
        f'<mask id="{uid}u" maskUnits="userSpaceOnUse" x="-60" y="-60" width="520" height="520">{cheio}<path d="{ESTRELA}" fill="#000"/></mask>',
        '</defs>']
    if construcao: o.append('<g opacity=".42">')
    fundo = []
    if pontilhado:
        fundo.append(f'<circle cx="200" cy="200" r="118" fill="none" stroke="{g}" stroke-width="{F(1.6 * peso)}" stroke-dasharray="{F(2.6 * peso)} {F(7.4 * peso)}" stroke-linecap="round"/>')
    fundo.append(f'<circle cx="200" cy="200" r="{F(R)}" fill="none" stroke="{g}" stroke-width="{F(w_circ)}"/>')
    for a in (0, 90, 180, 270):            # pontas cardeais: metade cheia, metade vazada (como na rosa original)
        t1, se, t2, sd = kite(a, 122, 154, 182, 8.5 + (peso - 1) * 2.2)
        fundo.append(f'<path d="M{P(t1)} L{P(se)} L{P(t2)} Z" fill="{g}"/>')
        fundo.append(f'<path d="M{P(t1)} L{P(se)} L{P(t2)} L{P(sd)} Z" fill="none" stroke="{g}" stroke-width="{F(w_ag)}" stroke-linejoin="round"/>')
    if colaterais:                          # pontas diagonais: só contorno; mãos erguidas e pés abertos tocam aqui
        for a in (45, 135, 225, 315):
            t1, se, t2, sd = kite(a, 150, 160, 172, 4.6 + (peso - 1) * 1.6)
            fundo.append(f'<path d="M{P(t1)} L{P(se)} L{P(t2)} L{P(sd)} Z" fill="none" stroke="{g}" stroke-width="{F(w_ag)}" stroke-linejoin="round"/>')
    o.append(f'<g mask="url(#{uid}f)">' + ''.join(fundo) + '</g>')
    o.append(f'<g mask="url(#{uid}p)" fill="none" stroke="{g}" stroke-width="{F(w_p2)}" stroke-linejoin="round">' + ''.join(f'<use xlink:href="#{uid}2{i}"/>' for i in range(len(p2))) + '</g>')
    if meia_luz:
        o.append(f'<g clip-path="url(#{uid}e)"><use xlink:href="#{uid}1" fill="{g}" mask="url(#{uid}u)"/></g>')   # metade de luz
        o.append(f'<path d="{ESTRELA}" fill="{g}" clip-path="url(#{uid}d)"/>')
    else:
        o.append(f'<path d="{ESTRELA}" fill="{g}"/>')
    o.append(f'<use xlink:href="#{uid}1" fill="none" stroke="{g}" stroke-width="{F(w_fig)}" stroke-linejoin="round"/>')
    if letras:
        cg = Texto('cormorant-600')
        o.append(f'<g fill="{g}">' + ''.join(f'<path d="{letra(cg, t, pol(198, a)[0], pol(198, a)[1] + 7.2, 21.5)}"/>' for t, a in (('N', 0), ('L', 90), ('S', 180), ('O', 270))) + '</g>')
    if construcao:
        o.append('</g><g fill="none" stroke="#f0e8dc" stroke-width="1.1" opacity=".85">')
        o += [f'<line x1="200" y1="200" x2="{F(pol(184, a)[0])}" y2="{F(pol(184, a)[1])}" stroke-dasharray="4 5"/>' for a in range(0, 360, 45)]
        o.append('<rect x="76.5" y="103" width="247" height="247" stroke-dasharray="4 5"/>')
        o.append('<line x1="62" y1="148.4" x2="338" y2="148.4" stroke-dasharray="1.5 4"/>')
        o += [f'<circle cx="{F(pol(R, a)[0])}" cy="{F(pol(R, a)[1])}" r="6.5"/>' for a in (45, 135, 180, 225, 315)]
        o += ['<circle cx="76.5" cy="148.4" r="6.5"/>', '<circle cx="323.5" cy="148.4" r="6.5"/>', '<circle cx="200" cy="103" r="6.5"/>', '<circle cx="200" cy="200" r="11"/>']
        o.append('</g>')
    corpo = ''.join(o)
    if interno: return vb, corpo
    return (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{vb}" role="img" '
            f'aria-label="Mapa da Imagem: figura vitruviana dentro da rosa dos ventos">{corpo}</svg>')

def favicon(uid='f', fundo=None):
    """Para 16–48 px: só o círculo e a figura, cheios e engrossados (a meia luz não aparece tão pequena)."""
    p1, p2, g = contorno_pose1(), pose2(), f'url(#{uid}g)'
    vb, bg = ('34 34 332 332', '') if not fundo else ('14 14 372 372', f'<rect x="14" y="14" width="372" height="372" rx="84" fill="{fundo}"/>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="Mapa da Imagem"><defs>{gradiente(uid)}</defs>{bg}'
            f'<circle cx="200" cy="200" r="150" fill="none" stroke="{g}" stroke-width="15"/>'
            f'<g fill="{g}" stroke="{g}" stroke-width="7" stroke-linejoin="round">' + ''.join(f'<path d="{d}"/>' for d in p2) + '</g>'
            f'<path d="{p1}" fill="{g}" stroke="{g}" stroke-width="9" stroke-linejoin="round"/></svg>')

# ------------------------------------------------------------------ assinaturas (símbolo + nome), texto em curvas
def _svg(caixa_total, corpo, rotulo):
    x0, y0, x1, y1 = caixa_total
    return (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{F(x0)} {F(y0)} {F(x1 - x0)} {F(y1 - y0)}" '
            f'role="img" aria-label="{rotulo}">{corpo}</svg>')

def _uniao(caixas):
    return (min(c[0] for c in caixas), min(c[1] for c in caixas), max(c[2] for c in caixas), max(c[3] for c in caixas))

def assinatura_horizontal(uid='h'):
    py, jo, cg = Texto('pinyon'), Texto('jost-500'), Texto('cormorant-500')
    vb, sim = simbolo(letras=False, uid=uid, interno=True)
    lado, gap = 300, 52
    corpo = [f'<svg x="0" y="0" width="{lado}" height="{lado}" viewBox="{vb}">{sim}</svg>',
             f'<line x1="{lado + gap + .5}" y1="40" x2="{lado + gap + .5}" y2="260" stroke="{OURO_LINHA}" stroke-opacity=".55"/>']
    x = lado + gap + 1 + gap
    alturas = [(48, 1.15), (13, 1.4), (86, 1.0)]; margens = [0, 10, 16]
    total = sum(t * e for t, e in alturas) + sum(margens)
    topo = lado / 2 - total / 2; caixas = [(0, 0, lado, lado)]
    linhas = [(py, 'Polly Itacaramby', 48, 1.15, 0, OURO_CLARO), (jo, 'TERAPEUTA DA BELEZA', 13, 1.4, 13 * .32, BEGE), (cg, 'Mapa da Imagem', 86, 1.0, 0, CREME)]
    for (fonte, texto, tam, ent, esp, cor), m in zip(linhas, margens):
        topo += m
        corpo.append(f'<path fill="{cor}" d="{fonte.caminho(texto, tam, x, fonte.base(topo, tam, ent), esp, caixa=caixas)}"/>')
        topo += tam * ent
    x0, y0, x1, y1 = _uniao(caixas)
    return _svg((x0 - 24, min(y0, 0) - 24, x1 + 24, max(y1, lado) + 24), ''.join(corpo), 'Mapa da Imagem, Polly Itacaramby, terapeuta da beleza')

def assinatura_vertical(uid='v'):
    py, jo, cg = Texto('pinyon'), Texto('jost-500'), Texto('cormorant-500')
    vb, sim = simbolo(letras=True, uid=uid, interno=True)
    lado = 400; cx = 0.0
    corpo = [f'<svg x="{-lado / 2}" y="0" width="{lado}" height="{lado}" viewBox="{vb}">{sim}</svg>']
    caixas = [(-lado / 2, 0, lado / 2, lado)]; topo = lado
    linhas = [(py, 'Polly Itacaramby', 54, 1.15, 0, OURO_CLARO, 30), (jo, 'TERAPEUTA DA BELEZA', 13, 1.4, 13 * .32, BEGE, 12), (cg, 'Mapa da Imagem', 78, 1.0, 0, CREME, 18)]
    for fonte, texto, tam, ent, esp, cor, m in linhas:
        topo += m
        corpo.append(f'<path fill="{cor}" d="{fonte.caminho(texto, tam, cx, fonte.base(topo, tam, ent), esp, alinhar="centro", caixa=caixas)}"/>')
        topo += tam * ent
    x0, y0, x1, y1 = _uniao(caixas)
    meia = max(-x0, x1) + 24                    # mantém o eixo no centro
    return _svg((-meia, -24, meia, max(y1, topo) + 24), ''.join(corpo), 'Mapa da Imagem, Polly Itacaramby, terapeuta da beleza')

# ------------------------------------------------------------------ imagens (PNG e JPG) pelo Chrome
CHROME = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None

def quadro(img, w, h, fundo='transparent', tam=None, raio=0):
    tam = tam or f'width:{w}px;height:{h}px'
    return (f'<!doctype html><html><body style="margin:0;background:transparent">'
            f'<div id="q" style="width:{w}px;height:{h}px;background:{fundo};border-radius:{raio}px;display:flex;align-items:center;justify-content:center;overflow:hidden">'
            f'<img src="{img}" style="{tam};display:block"></div></body></html>')

async def _fotografar(trabalhos):
    from playwright.async_api import async_playwright
    async with async_playwright() as pw:
        nav = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        with tempfile.TemporaryDirectory() as tmp:
            for i, (html, w, h, destino, tipo) in enumerate(trabalhos):
                pg = await nav.new_page(viewport={'width': w, 'height': h}, device_scale_factor=1)
                pagina = pathlib.Path(tmp) / f'p{i}.html'; pagina.write_text(html, encoding='utf-8')
                await pg.goto(pagina.as_uri()); await pg.wait_for_timeout(150)
                el = pg.locator('#q')
                if tipo == 'jpg': await el.screenshot(path=str(destino), type='jpeg', quality=90)
                else: await el.screenshot(path=str(destino), omit_background=True)
                await pg.close()
        await nav.close()

# ------------------------------------------------------------------ tudo
def main():
    SAIDA.mkdir(exist_ok=True)
    for velho in SAIDA.iterdir(): velho.unlink()
    svgs = {'simbolo.svg': simbolo(uid='a'),
            'simbolo-sem-letras.svg': simbolo(letras=False, uid='b'),
            'simbolo-compacto.svg': simbolo(letras=False, pontilhado=False, peso=1.9, uid='c'),
            'construcao.svg': simbolo(construcao=True, uid='k'),
            'marca-dagua.svg': simbolo(letras=False, meia_luz=False, uid='w'),
            'favicon.svg': favicon(fundo=FUNDO),
            'assinatura-horizontal.svg': assinatura_horizontal(),
            'assinatura-vertical.svg': assinatura_vertical()}
    for nome, svg in svgs.items(): (SAIDA / nome).write_text(svg, encoding='utf-8')
    u = lambda n: (SAIDA / n).as_uri()
    def proporcao(nome):
        vb = svgs[nome].split('viewBox="')[1].split('"')[0].split(); return float(vb[2]) / float(vb[3])
    rh, rv = proporcao('assinatura-horizontal.svg'), proporcao('assinatura-vertical.svg')
    trabalhos = [
        (quadro(u('simbolo.svg'), 2000, 2000), 2000, 2000, SAIDA / 'simbolo.png', 'png'),
        (quadro(u('simbolo-sem-letras.svg'), 2000, 2000), 2000, 2000, SAIDA / 'simbolo-sem-letras.png', 'png'),
        (quadro(u('marca-dagua.svg'), 900, 900), 900, 900, SAIDA / 'marca-dagua.png', 'png'),
        (quadro(u('assinatura-horizontal.svg'), 2400, round(2400 / rh)), 2400, round(2400 / rh), SAIDA / 'assinatura-horizontal.png', 'png'),
        (quadro(u('assinatura-vertical.svg'), 1400, round(1400 / rv)), 1400, round(1400 / rv), SAIDA / 'assinatura-vertical.png', 'png'),
        (quadro(u('simbolo-compacto.svg'), 180, 180, FUNDO, 'width:146px;height:146px'), 180, 180, SAIDA / 'apple-touch-icon.png', 'png'),
        (quadro(u('simbolo-compacto.svg'), 192, 192, FUNDO, 'width:160px;height:160px'), 192, 192, SAIDA / 'icone-192.png', 'png'),
        (quadro(u('simbolo-compacto.svg'), 512, 512, FUNDO, 'width:428px;height:428px'), 512, 512, SAIDA / 'icone-512.png', 'png'),
        (quadro(u('simbolo-compacto.svg'), 512, 512, FUNDO, 'width:392px;height:392px'), 512, 512, SAIDA / 'icone-maskable-512.png', 'png'),
        (quadro(u('simbolo-compacto.svg'), 1080, 1080, CAPA, 'width:820px;height:820px'), 1080, 1080, SAIDA / 'foto-de-perfil.jpg', 'jpg'),
        (quadro(u('assinatura-vertical.svg'), 1200, 630, CAPA, f'width:{570 * rv:.1f}px;height:570px'), 1200, 630, SAIDA / 'compartilhar.jpg', 'jpg'),
    ] + [(quadro(u('favicon.svg'), t, t), t, t, SAIDA / f'favicon-{t}.png', 'png') for t in (16, 32, 48)]
    asyncio.run(_fotografar(trabalhos))
    from PIL import Image
    ims = [Image.open(SAIDA / f'favicon-{t}.png') for t in (48, 16, 32)]
    ims[0].save(SAIDA / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)], append_images=ims[1:])
    for t in (16, 48): (SAIDA / f'favicon-{t}.png').unlink()
    for f in sorted(SAIDA.iterdir()): print(f'{f.name:28} {f.stat().st_size:>8}')

if __name__ == '__main__':
    main()
