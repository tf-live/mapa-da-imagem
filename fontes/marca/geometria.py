"""Geometria do símbolo Mapa da Imagem: a figura vitruviana (duas poses) e as pontas da rosa dos ventos.
Sistema de coordenadas: quadro de 400 x 400, centro (200, 200) no umbigo; círculo vitruviano de raio 150.
Ângulos em graus, 0 = Norte, sentido horário."""
import math
C, R = 200.0, 150.0
def pol(r, ang):
    a = math.radians(ang); return (C + r * math.sin(a), C - r * math.cos(a))
def F(v): return f'{v:.2f}'.rstrip('0').rstrip('.')
def P(p): return f'{F(p[0])},{F(p[1])}'

def area(pts):
    return sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts))) / 2

def suave(pts, cantos=()):
    """Curva fechada suave (Catmull-Rom -> Bézier). Pontos em `cantos` (índices) ficam como quinas."""
    n = len(pts); d = 'M' + P(pts[0])
    def tang(i):
        if i % n in cantos: return (0.0, 0.0)
        a, b = pts[(i - 1) % n], pts[(i + 1) % n]; return ((b[0] - a[0]) / 6, (b[1] - a[1]) / 6)
    for i in range(n):
        p1, p2 = pts[i], pts[(i + 1) % n]; t1, t2 = tang(i), tang(i + 1)
        d += f' C{P((p1[0] + t1[0], p1[1] + t1[1]))} {P((p2[0] - t2[0], p2[1] - t2[1]))} {P(p2)}'
    return d + ' Z'

def espelho(pts): return [(400 - x, y) for x, y in pts]

# ---------- pose 1: um só contorno (cabeça, pescoço, braços na horizontal, tronco, pernas juntas)
def cabeca_esq():
    cx, cy, rx, ry = 200, 118.5, 12.2, 15.5
    return [(cx + rx * math.cos(math.radians(f)), cy - ry * math.sin(math.radians(f))) for f in (90, 118, 146, 174, 202, 226, 243)]
LADO = cabeca_esq() + [
    (194.6, 135.2), (194.3, 138.2), (192.9, 140.3), (189.6, 141.6), (185, 142.6), (179.5, 143.5), (173.5, 144.1),   # pescoço e ombro
    (160, 144.4), (140, 144.9), (122, 145.6), (104, 146.3), (92, 146.8),   # alto do braço até o punho
    (86.5, 146.4), (81.5, 147.1), (78, 147.9), (76.5, 148.5), (78, 149.1), (81.5, 149.8), (86.5, 150.4),     # mão
    (92, 150.0), (104, 150.9), (122, 152.2), (140, 153.4), (158, 154.6), (168, 155.8), (173.6, 157.6),  # baixo do braço
    (176, 164), (179, 174), (182.2, 185), (183.8, 196), (183.6, 205.5), (181.9, 214.5), (181.2, 223),   # tronco
    (182, 233), (184, 249), (186.9, 267), (189.3, 284), (189.1, 293), (189.2, 303), (190.3, 317), (192.5, 332), (194, 341),  # perna, lado de fora
    (193.6, 345.6), (195.2, 349.4), (197.6, 350.2), (199.1, 349.2),   # pé
    (199.3, 343), (199.1, 330), (198.9, 315), (198.8, 300), (198.9, 287), (199, 270), (199.2, 253), (199.6, 241)]
I_CANTO = {LADO.index((173.6, 157.6))}
def contorno_pose1():
    esq = LADO + [(200, 235)]                     # virilha
    dir_ = list(reversed(espelho(LADO)))
    pts = esq + dir_[:-1]                         # o topo da cabeça (200,103) não se repete
    n = len(LADO)
    cantos = {i for i in I_CANTO} | {n} | {n + 1 + (n - 1 - i) for i in I_CANTO}
    return suave(pts, cantos)

# ---------- membros da pose 2 (braços erguidos e pernas abertas, cada um tocando o círculo a 45°)
def membro(base, ponta, perfil, curva=0.0):
    """perfil: lista de (t, largura) ao longo do eixo base->ponta; a ponta termina arredondada exatamente em `ponta`."""
    dx, dy = ponta[0] - base[0], ponta[1] - base[1]; L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = -uy, ux
    def eixo(t):  # leve curvatura (músculo) em parábola
        k = curva * 4 * t * (1 - t); return (base[0] + dx * t + nx * k, base[1] + dy * t + ny * k)
    r_ponta = perfil[-1][1] / 2
    esq, dir_ = [], []
    for t, w in perfil[:-1]:
        x, y = eixo(t * (L - r_ponta) / L)
        esq.append((x + nx * w / 2, y + ny * w / 2)); dir_.append((x - nx * w / 2, y - ny * w / 2))
    cx, cy = eixo((L - r_ponta) / L)
    arco = [(cx + r_ponta * (nx * math.cos(a) + ux * math.sin(a)), cy + r_ponta * (ny * math.cos(a) + uy * math.sin(a)))
            for a in [math.radians(v) for v in (0, 45, 90, 135, 180)]]
    pts = esq + arco + list(reversed(dir_))
    cantos = {0, len(pts) - 1}
    if area(pts) < 0:
        pts = list(reversed(pts)); cantos = {0, len(pts) - 1}
    return suave(pts, cantos)
BRACO = [(0, 11), (.22, 9.4), (.45, 7.2), (.7, 5.4), (.84, 3.5), (.9, 4.4), (.96, 3.4), (1, 2.2)]
PERNA = [(0, 19), (.25, 15.2), (.5, 10.8), (.62, 11.4), (.8, 8.4), (.93, 6), (1, 5.2)]
def pose2():
    e = [membro((178, 149.5), pol(R - .6, 315), BRACO, 1.2), membro((190.5, 226), pol(R - .6, 225), PERNA, -.6)]
    d = [membro((222, 149.5), pol(R - .6, 45), BRACO, -1.2), membro((209.5, 226), pol(R - .6, 135), PERNA, .6)]
    return e + d

# ---------- a rosa dos ventos (mesma linguagem da marca: meia ponta preenchida nas cardeais, contorno nas colaterais)
def ponta(ang, r1, rw, r2, hw, cheia=True):
    t1, t2, m = pol(r1, ang), pol(r2, ang), pol(rw, ang)

# ---------- pontas da rosa dos ventos (losangos); a metade "esquerda" de quem olha para fora é a que se preenche
ESTRELA = 'M200,193.2 L201.5,198.5 L206.8,200 L201.5,201.5 L200,206.8 L198.5,201.5 L193.2,200 L198.5,198.5 Z'   # rosinha do umbigo
def kite(ang, r1, rw, r2, hw):
    t1, t2, m = pol(r1, ang), pol(r2, ang), pol(rw, ang)
    a = math.radians(ang); lx, ly = -math.cos(a), -math.sin(a)
    se, sd = (m[0] + lx * hw, m[1] + ly * hw), (m[0] - lx * hw, m[1] - ly * hw)
    return t1, se, t2, sd
