#!/usr/bin/env python3
"""Bespoke monochrome inline SVG technical illustrations for the 13 hosted papers.

Pure standard library. Every figure is a self-contained <figure class="paper-fig"> holding a
640x240 SVG drawn from the actual mathematical object of the paper (all numbers are computed here or
quoted from the paper) and a monospace <figcaption>. Palette: KITT monochrome only.
"""
import math

BG = '#131416'
BORDER = '#303234'
INK = '#eeeae4'
SEC = '#a0a0a9'
GRID = '#303234'
GUIDE = '#4a4648'
FONT = "Menlo, Consolas, ui-monospace, monospace"

PLATES = ['alphatensor', 'funsearch', 'alphaevolve', 'cycles', 'jacobian', 'kakeya', 'cohenlenstra',
          'isp', 'exotic4', 'riemann', 'abc', 'schanuel', 'tensors']


# ------------------------------------------------------------------ drawing helpers
def n(v):
    s = '%.1f' % v
    return s[:-2] if s.endswith('.0') else s


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


class Svg:
    def __init__(self):
        self.o = []

    def text(self, x, y, s, fill=INK, size=11, anchor='start', rotate=None):
        a = '' if anchor == 'start' else ' text-anchor="%s"' % anchor
        r = '' if rotate is None else ' transform="rotate(%s %s %s)"' % (n(rotate), n(x), n(y))
        self.o.append('<text x="%s" y="%s" fill="%s" font-size="%s"%s%s>%s</text>'
                      % (n(x), n(y), fill, size, a, r, esc(s)))

    def line(self, x1, y1, x2, y2, stroke=SEC, w=1, dash=None):
        d = '' if not dash else ' stroke-dasharray="%s"' % dash
        self.o.append('<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>'
                      % (n(x1), n(y1), n(x2), n(y2), stroke, n(w), d))

    def circle(self, cx, cy, r, fill='none', stroke=INK, w=1, dash=None):
        d = '' if not dash else ' stroke-dasharray="%s"' % dash
        self.o.append('<circle cx="%s" cy="%s" r="%s" fill="%s" stroke="%s" stroke-width="%s"%s/>'
                      % (n(cx), n(cy), n(r), fill, stroke, n(w), d))

    def rect(self, x, y, w, h, fill='none', stroke=INK, sw=1, dash=None):
        d = '' if not dash else ' stroke-dasharray="%s"' % dash
        self.o.append('<rect x="%s" y="%s" width="%s" height="%s" fill="%s" stroke="%s" stroke-width="%s"%s/>'
                      % (n(x), n(y), n(w), n(h), fill, stroke, n(sw), d))

    def path(self, d, stroke=INK, w=1, fill='none', dash=None):
        da = '' if not dash else ' stroke-dasharray="%s"' % dash
        self.o.append('<path d="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round" '
                      'stroke-linecap="round"%s/>' % (d, fill, stroke, n(w), da))

    def poly(self, pts, stroke=INK, w=1, close=False, fill='none', dash=None):
        d = 'M' + ' L'.join('%s %s' % (n(x), n(y)) for x, y in pts) + (' Z' if close else '')
        self.path(d, stroke, w, fill, dash)

    def arrow(self, x1, y1, x2, y2, stroke=SEC, w=1, head=6, dash=None):
        self.line(x1, y1, x2, y2, stroke, w, dash)
        a = math.atan2(y2 - y1, x2 - x1)
        for s in (-1, 1):
            self.line(x2, y2, x2 - head * math.cos(a + s * 0.45), y2 - head * math.sin(a + s * 0.45), stroke, w)

    def dot(self, x, y, r=2.5, fill=INK):
        self.circle(x, y, r, fill, fill, 1)

    def cross(self, x, y, r=3.5, stroke=SEC, w=1.2):
        self.line(x - r, y - r, x + r, y + r, stroke, w)
        self.line(x - r, y + r, x + r, y - r, stroke, w)

    def axes(self, x0, y0, x1, y1):
        self.line(x0, y0, x1, y0, SEC, 1)
        self.line(x0, y0, x0, y1, SEC, 1)


def figure(label, body, caption, aria):
    head = Svg()
    head.rect(0.5, 0.5, 639, 239, BG, BORDER, 1)
    head.text(16, 21, label, SEC, 10)
    head.line(16, 29, 624, 29, GRID, 1)
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" width="640" height="240" '
           'role="img" aria-label="%s" font-family="%s" font-size="11">'
           '<title>%s</title>%s%s</svg>' % (esc(aria), FONT, esc(aria), ''.join(head.o), ''.join(body.o)))
    return '<figure class="paper-fig">%s<figcaption>%s</figcaption></figure>' % (svg, esc(caption))


def factor_rad(m):
    r, p = 1, 2
    while p * p <= m:
        if m % p == 0:
            r *= p
            while m % p == 0:
                m //= p
        p += 1
    return r * m if m > 1 else r


# ------------------------------------------------------------------ 01 AlphaTensor
def d_alphatensor():
    s = Svg()
    sc = 4.7
    ox, oy = 118, 120  # projected origin of (x,y,z) = (0,0,0) offset

    def P(x, y, z):
        return (ox + (x - y) * 0.866 * sc, oy + (x + y) * 0.5 * sc - z * sc + 18)

    # cube wireframe, 4-block guides on three back faces
    for k in range(0, 17, 4):
        s.line(*P(k, 0, 0), *P(k, 16, 0), stroke=GRID)
        s.line(*P(0, k, 0), *P(16, k, 0), stroke=GRID)
        s.line(*P(0, k, 0), *P(0, k, 16), stroke=GRID)
        s.line(*P(k, 0, 0), *P(k, 0, 16), stroke=GRID)
        s.line(*P(0, 0, k), *P(16, 0, k), stroke=GRID)
        s.line(*P(0, 0, k), *P(0, 16, k), stroke=GRID)
    for a, b in [((0, 0, 0), (16, 0, 0)), ((0, 0, 0), (0, 16, 0)), ((0, 0, 0), (0, 0, 16)),
                 ((16, 0, 0), (16, 16, 0)), ((0, 16, 0), (16, 16, 0)), ((16, 0, 0), (16, 0, 16)),
                 ((0, 16, 0), (0, 16, 16)), ((0, 0, 16), (16, 0, 16)), ((0, 0, 16), (0, 16, 16)),
                 ((16, 16, 0), (16, 16, 16)), ((16, 0, 16), (16, 16, 16)), ((0, 16, 16), (16, 16, 16))]:
        s.line(*P(*a), *P(*b), stroke=GUIDE)
    pts = [(4 * i + j, 4 * j + k, 4 * k + i) for i in range(4) for j in range(4) for k in range(4)]
    pts.sort(key=lambda p: (p[0] + p[1], p[2]))
    for x, y, z in pts:
        s.dot(*P(x + .5, y + .5, z + .5), r=2.1)
    s.text(P(16, 8, 0)[0] + 8, P(16, 8, 0)[1] + 4, 'nm = 16', SEC, 10)
    s.text(P(8, 16, 0)[0] - 8, P(8, 16, 0)[1] + 4, 'mp = 16', SEC, 10, 'end')
    s.text(P(0, 0, 16)[0] - 6, P(0, 0, 16)[1] - 8, 'pn = 16', SEC, 10, 'middle')
    s.text(30, 222, 'T(4,4,4): 64 ones at (4i+j, 4j+k, 4k+i)', SEC, 10)
    # rank bars over F2
    bx, sc2 = 300, 4.6
    rows = [('n^3 schoolbook', 64, GUIDE), ('Strassen 2x2, twice: 7^2', 49, SEC), ('AlphaTensor over F2', 47, INK)]
    s.text(bx, 52, 'rank R of  T = sum_{r=1..R} u(r) (x) v(r) (x) w(r)', INK, 11)
    for k, (name, r, col) in enumerate(rows):
        y = 78 + k * 40
        s.rect(bx, y, r * sc2, 16, col if col != INK else INK, col, 1)
        s.text(bx, y - 5, name, SEC, 10)
        s.text(bx + r * sc2 + 8, y + 12, str(r), INK, 12)
    s.line(bx + 47 * sc2, 66, bx + 47 * sc2, 188, GUIDE, 1, '3 3')
    s.text(bx, 208, 'm_r = (sum_a u_a a_a)(sum_b v_b b_b)', SEC, 10)
    s.text(bx, 222, 'c_i = sum_r w_i m_r;  O(N^(log_4 R)) products', SEC, 10)
    return figure('PLATE 01 / ALPHATENSOR / MATRIX-MULTIPLICATION TENSOR', s,
                  'Fig. 1. The 4x4 matrix-multiplication tensor (64 unit entries in a 16x16x16 cube) and its '
                  'rank-47 decomposition over F2 against 49 = 7^2 and 64.',
                  '4 by 4 matrix multiplication tensor as 64 points in a 16 cube beside bars for ranks 64, 49 and 47')


# ------------------------------------------------------------------ 02 FunSearch
def d_funsearch():
    s = Svg()
    gx, gy, step = 50, 76, 44
    s.text(gx - 12, 50, 'AG(2,3): cap set of size 4 = c2', INK, 10)
    cap = {(0, 0), (0, 1), (1, 0), (1, 1)}
    for a in range(3):
        s.line(gx, gy + a * step, gx + 2 * step, gy + a * step, GRID)
        s.line(gx + a * step, gy, gx + a * step, gy + 2 * step, GRID)
    s.line(gx - 14, gy + 2 * step + 14, gx + 2 * step + 14, gy - 14, SEC, 1, '4 3')
    for a in range(3):
        for b in range(3):
            px, py = gx + a * step, gy + 2 * step - b * step
            if (a, b) in cap:
                s.dot(px, py, 6)
            else:
                s.circle(px, py, 4, BG, SEC)
    s.text(gx, gy + 2 * step + 30, 'line {(0,0),(1,1),(2,2)}: x+y+z = 0 mod 3', SEC, 10)
    s.text(gx, gy + 2 * step + 46, 'cap = no three distinct points on a line', SEC, 10)
    # capacity plot c_n^(1/n)
    X0, Y0, X1, Y1 = 330, 200, 610, 52
    lo, hi = 1.95, 2.25

    def px(nn):
        return X0 + 20 + (nn - 1) * 31.0

    def py(v):
        return Y0 - (v - lo) / (hi - lo) * (Y0 - Y1)
    s.axes(X0, Y0, X1, Y1)
    for v in (2.0, 2.1, 2.2):
        s.line(X0, py(v), X1, py(v), GRID)
        s.text(X0 - 6, py(v) + 3, '%.1f' % v, SEC, 10, 'end')
    known = {1: 2, 2: 4, 3: 9, 4: 20, 5: 45, 6: 112}
    prev = None
    for nn, c in known.items():
        v = c ** (1.0 / nn)
        if prev:
            s.line(prev[0], prev[1], px(nn), py(v), GUIDE)
        s.dot(px(nn), py(v), 3)
        s.text(px(nn), Y0 + 13, str(nn), SEC, 10, 'middle')
        prev = (px(nn), py(v))
    s.text(px(6) + 6, py(112 ** (1 / 6.0)) + 14, '112', SEC, 10)
    s.circle(px(8), py(496 ** 0.125), 3.5, BG, INK)
    s.dot(px(8), py(512 ** 0.125), 3.5)
    s.text(px(8), Y0 + 13, '8', SEC, 10, 'middle')
    s.text(px(8) - 6, py(496 ** 0.125) + 15, '496', SEC, 10, 'end')
    s.text(px(8) - 6, py(512 ** 0.125) - 8, '512', INK, 10, 'end')
    s.line(X0, py(2.2202), X1, py(2.2202), SEC, 1, '5 3')
    s.text(X0 + 8, py(2.2202) - 5, 'C >= 2.2202  (sup_n c_n^(1/n))', INK, 10)
    s.text((X0 + X1) / 2, 226, 'n  (c_n^(1/n); n=8: 496 old, 512 = 2^9 found)', SEC, 10, 'middle')
    return figure('PLATE 02 / FUNSEARCH / CAP SETS IN F_3^n', s,
                  'Fig. 2. Cap sets in F_3^n: the plane AG(2,3) with a maximal 4-point cap, and c_n^(1/n) for '
                  'n = 1..6 (2, 4, 9, 20, 45, 112) with the 512-point set in n = 8 against 496.',
                  'Affine plane over F3 with a four point cap set and a plot of cap set capacity lower bounds')


# ------------------------------------------------------------------ 03 AlphaEvolve
def d_alphaevolve():
    s = Svg()
    cx, cy, r = 118, 132, 26
    for k in range(6):
        a = math.radians(60 * k + 30)
        px, py = cx + 2 * r * math.cos(a), cy - 2 * r * math.sin(a)
        s.circle(px, py, r, 'none', SEC)
        s.line(cx, cy, px, py, GUIDE, 1, '3 3')
    s.circle(cx, cy, r, 'none', INK, 1.4)
    s.path('M %s %s A 20 20 0 0 0 %s %s' % (n(cx + 20 * math.cos(math.radians(30))), n(cy - 20 * math.sin(math.radians(30))),
                                            n(cx + 20 * math.cos(math.radians(90))), n(cy - 20)), INK, 1)
    s.text(cx + 12, cy - 24, '60', INK, 10)
    s.text(cx, 224, 'K2 = 6: unit discs touching one disc', SEC, 10, 'middle')
    s.text(cx, 46, 'kissing number K_d', INK, 11, 'middle')
    # certificate triangle  0, x, y with |x-y| >= max|x|,|y|
    ox, oy, L = 272, 190, 100
    X = (ox + L, oy)
    Y = (ox + L * 0.5, oy - L * 0.866)
    s.poly([(ox, oy), X, Y], INK, 1.2, True)
    s.dot(ox, oy, 2.5)
    s.dot(*X, r=2.5)
    s.dot(*Y, r=2.5)
    s.text(ox - 8, oy + 14, '0', SEC, 10)
    s.text(X[0] + 6, X[1] + 4, 'x', INK, 11)
    s.text(Y[0], Y[1] - 8, 'y', INK, 11, 'middle')
    s.text(ox + L / 2, oy + 16, '|x|', SEC, 10, 'middle')
    s.text(ox + 6, oy - L * 0.45, '|y|', SEC, 10)
    s.text(ox + L * 0.80 + 10, oy - L * 0.45, '|x-y|', SEC, 10)
    s.path('M %s %s A 26 26 0 0 0 %s %s' % (n(ox + 26), n(oy), n(ox + 26 * 0.5), n(oy - 26 * 0.866)), SEC, 1)
    s.text(ox + 30, oy - 8, '60', INK, 10)
    s.text(ox - 8, 48, 'min |x-y| >= max |x|  =>', INK, 10)
    s.text(ox - 8, 62, '2<x,y> <= min(|x|^2,|y|^2)', INK, 10)
    s.text(ox - 8, 76, '        <= |x||y|', INK, 10)
    s.text(ox - 8, 224, 'cos angle(x,y) <= 1/2', SEC, 10)
    # results
    rx = 478
    s.line(rx - 14, 44, rx - 14, 216, GRID)
    s.text(rx, 56, 'K11 >= 593', INK, 14)
    s.text(rx, 72, '(previous 592)', SEC, 10)
    s.text(rx, 104, 'integer certificate', SEC, 10)
    s.text(rx, 118, 'C in Z^11, exact check', SEC, 10)
    s.text(rx, 154, 'rank <4,4,4> <= 48', INK, 14)
    s.text(rx, 170, 'over C (previous 49)', SEC, 10)
    s.text(rx, 202, 'K3=12  K4=24  K8=240', SEC, 10)
    return figure('PLATE 03 / ALPHAEVOLVE / KISSING CONFIGURATION IN DIMENSION 11', s,
                  'Fig. 3. Kissing configuration: six unit discs at 60 degrees in the plane, the integer '
                  'certificate triangle min|x-y| >= max|x| forcing cos(angle) <= 1/2, and the dimension-11 count 593.',
                  'Hexagonal kissing configuration and the integer certificate triangle for kissing number 593')


# ------------------------------------------------------------------ 04 Cycles
def knuth_word(i, j, k, m):
    s = (i + j + k) % m
    if s == 0:
        return '012' if j == m - 1 else '210'
    if s == m - 1:
        return '210' if i == 0 else '120'
    return '201' if i == m - 1 else '102'


def cycle_order(m, c):
    v = (0, 0, 0)
    seen = []
    for _ in range(m ** 3):
        seen.append(v)
        w = knuth_word(*v, m)
        ax = int(w[c])
        u = list(v)
        u[ax] = (u[ax] + 1) % m
        v = tuple(u)
    return seen, v


def d_cycles():
    s = Svg()
    m = 3
    order, back = cycle_order(m, 0)
    cols = [70, 190, 310]
    top, dy = 52, 19.5

    def pos(v):
        sm = sum(v) % m
        return cols[sm], top + (m * v[0] + v[1]) * dy
    for c, x in enumerate(cols):
        s.text(x, 44, 's = %d' % c, SEC, 10, 'middle')
    nxt = order[1:] + [back]
    for a, b in zip(order, nxt):
        (x1, y1), (x2, y2) = pos(a), pos(b)
        wrap = sum(a) % m == m - 1
        s.line(x1, y1, x2, y2, SEC if wrap else INK, 1, '2 3' if wrap else None)
    for i in range(m):
        for j in range(m):
            for k in range(m):
                s.circle(*pos((i, j, k)), 2.6, BG, INK, 1)
    s.text(190, 232, 'cycle 0 on (Z/3)^3: 27 vertices, one visit each', SEC, 10, 'middle')
    rx = 392
    s.line(rx - 14, 40, rx - 14, 222, GRID)
    s.text(rx, 46, 'word d = d[0]d[1]d[2], s = i+j+k mod m', INK, 10)
    s.text(rx, 60, 'cycle c adds 1 to axis d[c]', SEC, 10)
    rules = [('s = 0,  j = m-1', '012'), ('s = 0,  j < m-1', '210'), ('s = m-1, i = 0', '210'),
             ('s = m-1, i > 0', '120'), ('0<s<m-1, i = m-1', '201'), ('0<s<m-1, i < m-1', '102')]
    for k, (cond, w) in enumerate(rules):
        y = 90 + k * 17
        s.text(rx, y, cond, SEC, 10)
        s.text(rx + 150, y, '->', GUIDE, 10)
        s.text(rx + 172, y, w, INK, 11)
    s.text(rx, 208, '3 m^3 arcs = 3 arc-disjoint Hamiltonian', INK, 10)
    s.text(rx, 222, 'cycles, every odd m > 1', INK, 10)
    return figure('PLATE 04 / CYCLES / HAMILTONIAN DECOMPOSITION OF A CAYLEY DIGRAPH', s,
                  'Fig. 4. The local word rule on Cayley(Z_m^3, {e_i, e_j, e_k}); drawn for m = 3, the first '
                  'cycle visits all 27 vertices (dotted arcs close each s = m-1 layer back to s = 0).',
                  'Three layered columns of the twenty seven vertices of the three dimensional torus digraph joined by one Hamiltonian cycle')


# ------------------------------------------------------------------ 05 Jacobian
def d_jacobian():
    s = Svg()
    r1, r2, r3 = -1.2, 0.4, 1.7

    def poly(t):
        return (t - r1) * (t - r2) * (t - r3)
    X0, X1, ymid = 40, 330, 118
    tx = lambda t: 185 + t * 62
    ty = lambda v: ymid - v * 11
    s.line(X0, ymid, X1, ymid, SEC)
    pts = [(tx(-1.65 + 0.02 * i), ty(poly(-1.65 + 0.02 * i))) for i in range(int(3.75 / 0.02) + 1)]
    s.poly([(x, max(52, min(172, y))) for x, y in pts], INK, 1.4)
    for k, r in enumerate((r1, r2, r3)):
        s.dot(tx(r), ymid, 3.5)
        s.line(tx(r), ymid + 4, tx(r), 172, GUIDE, 1, '2 3')
    s.text(X0, 46, 'P(T) = c T^3 - 2 T^2 + b T - 2a = L Q', INK, 10)
    s.text(X0, 222, 'preimages: which factor L is marked', SEC, 10)
    for k, r in enumerate((r1, r2, r3)):
        s.text(tx(r), 188, 'L = T-r%d' % (k + 1), SEC, 10, 'middle')
    rx = 368
    s.line(rx - 14, 40, rx - 14, 222, GRID)
    s.text(rx, 56, 'F : Q^3 -> Q^3,  degrees (7, 6, 4)', INK, 11)
    s.text(rx, 78, 'F3 = 2x - 3x^2 y - x^3 z', SEC, 10)
    s.text(rx, 94, 'det dF/d(x,y,z) = -2', INK, 14)
    s.text(rx, 108, 'identically, in Z[x,y,z]', SEC, 10)
    s.text(rx, 134, 'F(0, 0, -1/4)', INK, 11)
    s.text(rx, 150, 'F(1, -3/2, 13/2)', INK, 11)
    s.text(rx, 166, 'F(-1, 3/2, 13/2)', INK, 11)
    s.line(rx + 130, 128, rx + 130, 162, SEC)
    s.arrow(rx + 130, 145, rx + 150, 145, SEC)
    s.text(rx + 156, 149, '(-1/4, 0, 0)', INK, 12)
    s.text(rx, 196, 'three distinct points, one image:', SEC, 10)
    s.text(rx, 210, 'not injective, so no inverse polynomial map', SEC, 10)
    return figure('PLATE 05 / JACOBIAN / THREE POINTS, ONE IMAGE, CONSTANT JACOBIAN', s,
                  'Fig. 5. The map F is a coordinatisation of multiplication (L,Q) -> LQ restricted to a slice: '
                  'a cubic with three roots has three marked-factor preimages, while det J(F) = -2 everywhere.',
                  'Cubic polynomial with three marked real roots next to the exact triple collision of the map F')


# ------------------------------------------------------------------ 06 Kakeya
def d_kakeya():
    s = Svg()
    cx, cy, R = 120, 128, 72
    for k in range(12):
        a = math.radians(15 * k)
        s.line(cx - R * math.cos(a), cy + R * math.sin(a), cx + R * math.cos(a), cy - R * math.sin(a), SEC, 1)
    s.circle(cx, cy, R, 'none', GUIDE, 1, '3 3')
    a = math.radians(45)
    w = 6
    ux, uy, vx, vy = math.cos(a), -math.sin(a), math.sin(a), math.cos(a)
    corner = [(cx + ux * s_ + vx * t_, cy + uy * s_ + vy * t_) for s_, t_ in
              [(-R, -w), (R, -w), (R, w), (-R, w)]]
    s.poly(corner, INK, 1.4, True)
    s.text(cx, 46, 'unit segment in every direction', INK, 10, 'middle')
    s.text(cx, 214, 'delta-tube around one segment', SEC, 10, 'middle')
    s.text(cx, 228, 'dim_H(Kakeya set) = n', INK, 10, 'middle')
    # Sobolev threshold plot
    X0, Y0, Y1 = 330, 190, 62
    px = lambda u: X0 + u * 520
    py = lambda v: Y0 - v * (Y0 - Y1)
    s.axes(X0, Y0, px(0.5) + 12, Y1 - 8)
    for u, lab in ((0, 'p=inf'), (0.25, 'p=4'), (1 / 3., 'p=3'), (0.5, 'p=2')):
        s.line(px(u), Y0, px(u), Y0 + 4, SEC)
        s.text(px(u), Y0 + 16, lab, SEC, 10, 'middle')
    for v in (0, 0.5, 1):
        s.line(X0 - 4, py(v), X0, py(v), SEC)
        s.text(X0 - 8, py(v) + 3, n(v) if v != 0.5 else '1/2', SEC, 10, 'end')
    s.poly([(px(0), py(1)), (px(1 / 3.), py(0)), (px(0.5), py(0))], INK, 1.6)
    s.poly([(px(0), py(0.5)), (px(0.25), py(0)), (px(0.5), py(0))], SEC, 1.4, dash='5 3')
    s.dot(px(1 / 3.), py(0), 3)
    s.dot(px(0.25), py(0), 3)
    s.text(px(0.02) + 4, py(1) - 6, 'n=3', INK, 10)
    s.text(px(0.02) + 4, py(0.5) - 6, 'n=2', SEC, 10)
    s.text(X0, 44, 's+(p) = max{0, (n-1)/2 - n/p}', INK, 11)
    s.text(px(1 / 3.) + 6, py(0) - 8, 'p_c = 2n/(n-1)', SEC, 10)
    s.text(X0, 228, 'x: 1/p.  |U(T)f|p <~ |J^(s+eps) f|p', SEC, 10)
    s.text(X0 - 8, Y1 - 12, 's', SEC, 10, 'end')
    return figure('PLATE 06 / KAKEYA / LOCAL SMOOTHING FOR THE WAVE EQUATION', s,
                  'Fig. 6. A Kakeya set holds a unit segment in every direction; the sharp local smoothing '
                  'exponent s+(p) is flat up to p_c = 2n/(n-1) and rises linearly in 1/p beyond it (n = 2 and 3 drawn).',
                  'Star of unit segments with one thin tube and the piecewise linear Sobolev threshold for dimensions two and three')


# ------------------------------------------------------------------ 07 Cohen-Lenstra
def cl_distribution(l=5, rmax=5):
    def eta(k):
        v = 1.0
        for i in range(1, k + 1):
            v *= 1 - l ** (-i)
        return v
    einf = eta(200)
    return [einf * l ** (-r * r) / eta(r) ** 2 for r in range(rmax + 1)]


def d_cohenlenstra():
    s = Svg()
    P = cl_distribution(5, 5)
    X0, Y0, Y1 = 50, 190, 74
    scale = (Y0 - Y1) / 0.8
    s.axes(X0, Y0, 330, Y1 - 6)
    for v in (0.2, 0.4, 0.6, 0.8):
        s.line(X0, Y0 - v * scale, 320, Y0 - v * scale, GRID)
        s.text(X0 - 6, Y0 - v * scale + 3, '%.1f' % v, SEC, 10, 'end')
    for r, p in enumerate(P):
        x = X0 + 18 + r * 46
        h = max(p * scale, 1.0)
        s.rect(x, Y0 - h, 28, h, INK if r < 2 else SEC, INK if r < 2 else SEC, 1)
        s.text(x + 14, Y0 + 14, str(r), SEC, 10, 'middle')
        s.text(x + 14, Y0 - h - 5, '%.1e' % p if p < 0.001 else ('%.4f' % p if p < 0.01 else '%.3f' % p), INK, 10, 'middle')
    s.text(X0, 44, 'Prob( rank_5 Cl(K) = r ),  Cohen-Lenstra, u = 0', INK, 10)
    s.text(X0 + 140, 222, 'r = rank of Cl(K)[5]', SEC, 10, 'middle')
    mean = sum(5 ** r * p for r, p in enumerate(P))
    s.text(X0 + 100, 76, 'E[#Cl[5]] = sum 5^r P(r) = %.3f' % mean, INK, 10)
    rx = 372
    s.line(rx - 14, 40, rx - 14, 222, GRID)
    s.text(rx, 56, 'main term, Tamagawa-type product', INK, 10)
    s.text(rx, 84, 'pi^4/36 * 27/128 * (8/pi^2)^3', INK, 12)
    s.text(rx, 106, '= 3 / pi^2 = %.5f' % (3 / math.pi ** 2), INK, 12)
    s.text(rx, 134, 'density of negative fundamental', SEC, 10)
    s.text(rx, 148, 'discriminants: 3 / pi^2', SEC, 10)
    s.line(rx, 160, rx + 230, 160, GUIDE)
    s.text(rx, 182, '1 non-trivial class + trivial class', INK, 10)
    s.text(rx, 204, 'mean #Cl(K)[5] -> 2', INK, 14)
    return figure('PLATE 07 / COHEN-LENSTRA / AVERAGE 5-TORSION IN CLASS GROUPS', s,
                  'Fig. 7. Cohen-Lenstra distribution of the 5-rank of imaginary quadratic class groups; its '
                  'mean #Cl[5] is exactly 2, matching the Tamagawa product 3/pi^2 divided by the discriminant density.',
                  'Bar chart of the Cohen Lenstra probabilities of five rank and the Tamagawa product identity')


# ------------------------------------------------------------------ 08 Invariant subspace problem
def d_isp():
    s = Svg()
    d = 6
    ox, oy, c = 40, 62, 22
    s.text(ox, 48, 't: nilpotent shift, d = 6', INK, 10)
    for i in range(d):
        for j in range(d):
            x, y = ox + j * c, oy + i * c
            k = i - j
            if k == 1:
                s.rect(x, y, c, c, INK, INK, 1)
                s.text(x + c / 2, y + c / 2 + 4, '1', BG, 11, 'middle')
            else:
                s.rect(x, y, c, c, 'none', GRID, 1)
                if k >= 2:
                    s.circle(x + c / 2, y + c / 2, 2.2, SEC, SEC, 1)
    s.text(ox, oy + d * c + 18, 'filled: t   dots: t^k, k>=2', SEC, 10)
    s.text(ox, oy + d * c + 32, 'ideal I(t) = t^2 C[t]', SEC, 10)
    # block diagonal limit
    bx, by = 232, 62
    sizes = [24, 38, 52]
    x = bx
    y = by
    s.text(bx, 48, 'T = lim T_k  (operator norm)', INK, 10)
    for sz in sizes:
        s.rect(x, y, sz, sz, 'none', INK, 1.2)
        x += sz
        y += sz
    x2, y2 = bx, by
    for k in range(len(sizes) - 1):
        x2 += sizes[k]
        y2 += sizes[k]
        s.dot(x2 + 3, y2 - 3, 1.6, SEC)
        s.dot(x2 - 3, y2 + 3, 1.6, SEC)
    s.text(bx + 12, by + 16, 'T1', SEC, 10, 'middle')
    s.text(bx + 24 + 19, by + 24 + 23, 'T2', SEC, 10, 'middle')
    s.text(bx + 62 + 26, by + 62 + 30, 'T3', SEC, 10, 'middle')
    s.text(bx, 204, 'nilpotent blocks, growing d', SEC, 10)
    s.text(bx, 218, 'small couplings between blocks', SEC, 10)
    rx = 420
    s.line(rx - 12, 40, rx - 12, 222, GRID)
    s.text(rx, 56, 'T on l2(N, C),  |T| <= 1', INK, 11)
    s.text(rx, 78, 'closed invariant subspaces:', SEC, 10)
    s.text(rx, 98, 'Lat T = { 0, l2 }', INK, 14)
    s.text(rx, 124, 'multiplier lemma, tau <= 1:', SEC, 10)
    s.text(rx, 142, 'prod_{j<D} (1 - u_j z) = 1 mod z^d', INK, 10)
    s.text(rx, 158, 'u_0 = -1, u_{D-1} = 1, |u_j| <= tau', INK, 10)
    s.text(rx, 184, '|p_A(X)| <= L,', SEC, 10)
    s.text(rx, 198, '|p_A(X) - p_A(Y)| <= L |X - Y|', SEC, 10)
    return figure('PLATE 08 / INVARIANT SUBSPACE PROBLEM / NILPOTENT BLOCK LIMIT', s,
                  'Fig. 8. A nilpotent Jordan block t with its ideal I(t) = t^2 C[t], and the block-diagonal '
                  'limit of growing blocks that gives a contraction on l2 with only trivial invariant subspaces.',
                  'Six by six nilpotent shift matrix and a staircase of block diagonal nilpotent blocks converging to an operator')


# ------------------------------------------------------------------ 09 Exotic S^4
def d_exotic4():
    s = Svg()
    # M: wobbly circle (atlas ticks), S4: round circle; homeomorphism arrow
    lx, ly, ls = 96, 124, 52
    pts = []
    for i in range(0, 361, 6):
        a = math.radians(i)
        rr = ls * (1 + 0.10 * math.sin(5 * a) + 0.05 * math.cos(3 * a))
        pts.append((lx + rr * math.cos(a), ly + rr * math.sin(a)))
    s.poly(pts, INK, 1.4, True)
    s.text(lx, 62 - 6, 'M (smooth structure A)', INK, 10, 'middle')
    rx_, ry, rs = 296, 124, 52
    s.circle(rx_, ry, rs, 'none', INK, 1.4)
    s.path('M %s %s A %s 14 0 0 0 %s %s' % (n(rx_ - rs), n(ry), n(rs), n(rx_ + rs), n(ry)), SEC, 1)
    s.path('M %s %s A %s 14 0 0 1 %s %s' % (n(rx_ - rs), n(ry), n(rs), n(rx_ + rs), n(ry)), GUIDE, 1, 'none', '3 3')
    s.text(rx_, 56, 'S^4 (standard)', INK, 10, 'middle')
    s.arrow(lx + 66, ly - 2, rx_ - 66, ry - 2, INK, 1.4)
    s.text((lx + rx_) / 2, ly - 22, 'homeomorphism', INK, 10, 'middle')
    s.text((lx + rx_) / 2, ly - 10, '(Freedman)', SEC, 10, 'middle')
    s.arrow(lx + 66, ly + 30, rx_ - 66, ry + 30, SEC, 1, 6, '4 3')
    mx, my = (lx + rx_) / 2, ly + 30
    s.line(mx - 6, my - 8, mx + 6, my + 8, INK, 1.6)
    s.line(mx - 6, my + 8, mx + 6, my - 8, INK, 1.6)
    s.text(mx, my + 28, 'no diffeomorphism', SEC, 10, 'middle')
    s.text(lx - 40, 214, 'claimed: smooth 4-dim Poincare fails', INK, 10)
    rx = 392
    s.line(rx - 14, 40, rx - 14, 222, GRID)
    s.text(rx, 50, 'Route A (character variety)', INK, 10)
    s.text(rx, 66, 't = tr(G) tr(G^-1) = tr(G)^2/det G', SEC, 10)
    s.text(rx, 82, 'gauge group SU(2)^4, dim 12', SEC, 10)
    s.text(rx, 108, 'Route B (torus surgery, mult. 3)', INK, 10)
    s.text(rx, 124, 'A = [ 0 -1 ; 1 3 ],  det A = 1', SEC, 10)
    s.text(rx, 140, 'A11 + 4 A01 = 3 - 4 = -1', SEC, 10)
    s.text(rx, 156, 'gauge group dim 8, F+ = t mu(Phi)', SEC, 10)
    s.line(rx, 168, rx + 232, 168, GUIDE)
    s.text(rx, 186, 'chi(Y) = 4  ->  chi(X_A) = 4/2 = 2', INK, 10)
    s.text(rx, 202, 'chi(S^4) = 2   (homotopy 4-sphere)', SEC, 10)
    return figure('PLATE 09 / EXOTIC S^4 / HOMEOMORPHIC, NOT DIFFEOMORPHIC', s,
                  'Fig. 9. The claimed statement: a smooth 4-manifold M homeomorphic to S^4 with no diffeomorphism; '
                  'both routes are checked by Euler characteristic chi = 2 and carry distinct gauge-theoretic obstructions.',
                  'A wobbly sphere mapped by a homeomorphism to the round four sphere with a crossed out diffeomorphism arrow')


# ------------------------------------------------------------------ 10 Riemann
def d_riemann():
    s = Svg()
    zeta = [14.1347, 21.0220, 25.0109, 30.4249, 32.9351, 37.5862]
    lz = [8.0397, 11.2492, 15.7046, 18.2620, 20.4558, 24.0594, 26.5779, 28.2182, 30.7450, 33.8974, 35.6084]
    X = lambda sg: 120 + sg * 180
    Y = lambda t: 206 - t * 3.9
    s.rect(X(0), Y(40), 180, Y(0) - Y(40), 'none', GRID, 1)
    s.line(X(0), Y(0), X(0), Y(40), SEC)
    s.line(X(1), Y(0), X(1), Y(40), SEC)
    s.line(X(-0.3), Y(0), X(1.15), Y(0), GUIDE, 1)
    s.line(X(0.5), Y(0) + 5, X(0.5), Y(40) - 4, INK, 1.6)
    s.text(X(0), Y(0) + 16, '0', SEC, 10, 'middle')
    s.text(X(0.5), Y(0) + 16, '1/2', INK, 10, 'middle')
    s.text(X(1), Y(0) + 16, '1', SEC, 10, 'middle')
    s.text(X(0.5), 42, 'Re s = 1/2', INK, 10, 'middle')
    for t in (10, 20, 30, 40):
        s.line(X(0) - 4, Y(t), X(0), Y(t), SEC)
        s.text(X(0) - 8, Y(t) + 3, str(t), SEC, 10, 'end')
    for t in zeta:
        s.circle(X(0.5), Y(t), 3.6, 'none', INK, 1.4)
    for t in lz:
        s.cross(X(0.5), Y(t), 3.2, SEC, 1.2)
    s.cross(X(1), Y(0), 3.5, INK, 1.4)
    s.text(X(1) + 8, Y(0) - 4, 'pole', SEC, 10)
    
    rx = 350
    s.line(rx - 14, 40, rx - 14, 222, GRID)
    s.text(rx, 52, 'K = Q(sqrt(-3))', INK, 11)
    s.text(rx, 72, 'zeta_K(s) = zeta(s) L(s, chi_-3)', INK, 12)
    s.text(rx, 90, 'L(s,chi_-3) = 3^-s [zeta(s,1/3) - zeta(s,2/3)]', SEC, 10)
    s.circle(rx + 4, 112, 3.6, 'none', INK, 1.4)
    s.text(rx + 16, 116, 'zeros of zeta :  ' + '  '.join('%.3f' % t for t in zeta[:3]), SEC, 10)
    s.text(rx + 16, 130, '                 ' + '  '.join('%.3f' % t for t in zeta[3:]), SEC, 10)
    s.cross(rx + 4, 150, 3.2, SEC)
    s.text(rx + 16, 154, 'zeros of L    :  ' + '  '.join('%.3f' % t for t in lz[:3]), SEC, 10)
    s.text(rx + 16, 168, '                 ' + '  '.join('%.3f' % t for t in lz[3:6]), SEC, 10)
    s.text(rx, 196, 'claimed: all strip zeros on Re s = 1/2', INK, 10)
    s.text(rx, 212, 'sum n_psi^2 <= m_K(rho)^2  (Artin orders)', SEC, 10)
    s.text(rx, 228, 'symmetry s <-> 1-s,  conjugate t <-> -t', SEC, 10)
    return figure('PLATE 10 / RIEMANN / ZEROS ON THE CRITICAL LINE OF A DEDEKIND ZETA', s,
                  'Fig. 10. The critical strip 0 < Re s < 1 with the computed ordinates of zeta (circles) and '
                  'L(s, chi_-3) (crosses): the zeros of zeta_K for K = Q(sqrt(-3)) lie on Re s = 1/2.',
                  'Critical strip with the first zeros of the Riemann zeta function and a Dirichlet L function on the line one half')


# ------------------------------------------------------------------ 11 abc
def prime_set(m):
    out, p = set(), 2
    while p * p <= m:
        if m % p == 0:
            out.add(p)
            while m % p == 0:
                m //= p
        p += 1
    if m > 1:
        out.add(m)
    return out


def abc_family():
    """(j, c, rad(abc)) for 1 + (3^(2^j) - 1) = 3^(2^j); b = 2 * prod_{k<j} (3^(2^k) + 1)."""
    out = []
    for j in range(1, 6):
        primes = {2, 3}
        for k in range(j):
            primes |= prime_set(3 ** (2 ** k) + 1)
        rad = 1
        for p in primes:
            rad *= p
        out.append((j, 3 ** (2 ** j), rad))
    return out


def d_abc():
    s = Svg()
    cx, cy, r = 92, 124, 46
    s.circle(cx, cy, r, 'none', INK, 1.4)
    for ang, lab in ((90, 'inf'), (210, '0'), (330, '-1')):
        a = math.radians(ang)
        px, py = cx + r * math.cos(a), cy - r * math.sin(a)
        s.dot(px, py, 4)
        dx = 10 if math.cos(a) >= -0.01 else -10
        s.text(px + dx, py + (-8 if ang == 90 else 14), lab, INK, 11, 'start' if dx > 0 else 'end')
    s.text(cx, 56, 'P^1 minus 3 marks', INK, 10, 'middle')
    s.text(cx, 204, 'F = XY(X+Y): 0, -1, inf', SEC, 10, 'middle')
    s.text(cx, 220, 'h(a:b) = log max(a,b)', SEC, 10, 'middle')
    X0, Y0, X1, Y1 = 238, 190, 500, 52
    fam = abc_family()
    xm = math.log(fam[-1][1]) * 1.06
    px = lambda lc: X0 + lc / xm * (X1 - X0)
    py = lambda v: Y0 - v * (Y0 - Y1) / xm
    s.axes(X0, Y0, X1 + 6, Y1 - 4)
    for v in (10, 20, 30):
        s.line(X0, py(v), X1, py(v), GRID)
        s.text(X0 - 6, py(v) + 3, str(v), SEC, 10, 'end')
        s.text(px(v), Y0 + 14, str(v), SEC, 10, 'middle')
    s.line(px(0), py(0), px(xm), py(xm), SEC, 1, '5 3')
    s.text(px(1.5), py(31), 'dashed: log rad = log c', SEC, 10)
    for j, c, rad in fam:
        lc, lr = math.log(c), math.log(rad)
        s.dot(px(lc), py(lr), 3.2)
        s.text(px(lc) + 5, py(lr) + 12, str(j), INK, 10)
    s.text((X0 + X1) / 2, 226, 'x: log c,  y: log rad(abc),  points = j', SEC, 10, 'middle')
    s.text(X0, 44, '1 + (3^(2^j) - 1) = 3^(2^j)', INK, 10)
    rx = 524
    s.line(rx - 12, 40, rx - 12, 222, GRID)
    s.text(rx, 60, 'c / rad(abc)', INK, 10)
    s.text(rx, 76, '>= 2^(j+1) / 3', INK, 10)
    for k, (j, c, rad) in enumerate(fam):
        s.text(rx, 106 + k * 15, 'j=%d  %6.1f' % (j, c / rad), SEC, 10)
    s.text(rx, 190, 'Theorem A:', SEC, 10)
    s.text(rx, 204, 'c <= max{tow6,', SEC, 10)
    s.text(rx, 218, 'rad(abc)^(1+eps)}', SEC, 10)
    return figure('PLATE 11 / ABC / THREE MARKS AND THE EXTREMAL FAMILY', s,
                  'Fig. 11. The three marked points 0, -1, infinity of XY(X+Y) on P^1, and the coprime triples '
                  '1 + (3^(2^j) - 1) = 3^(2^j): log rad(abc) falls below log c by about j log 2.',
                  'Projective line with three marked points and a scatter plot of the radical versus height for the extremal abc family')


# ------------------------------------------------------------------ 12 Schanuel
def d_schanuel():
    s = Svg()
    X0, Y0, X1, Y1 = 48, 196, 330, 52
    px = lambda x: X0 + x * 72
    py = lambda y: Y0 - y * 5.4
    s.axes(X0, Y0, X1, Y1 - 6)
    for y in (5, 10, 15, 20, 25):
        s.line(X0, py(y), X1, py(y), GRID)
        s.text(X0 - 6, py(y) + 3, str(y), SEC, 10, 'end')
    for x in (1, 2, 3):
        s.line(px(x), Y0, px(x), Y0 + 4, SEC)
        s.text(px(x), Y0 + 15, str(x), SEC, 10, 'middle')
    pts = [(px(i * 0.04), py(min(math.exp(i * 0.04), 25.5))) for i in range(0, 81)]
    s.poly(pts, INK, 1.5)
    lp = math.log(math.pi)
    marks = [(1, math.e, 'e', -14, -8), (lp, math.pi, 'pi', 2, -10), (math.pi, math.exp(math.pi), 'e^pi', -34, 0),
             (math.e * lp, math.pi ** math.e, 'pi^e', 6, 16)]
    for x, y, lab, dx, dy in marks:
        s.line(px(x), Y0, px(x), py(y), GUIDE, 1, '2 3')
        s.dot(px(x), py(y), 3.2)
        s.text(px(x) + dx, py(y) + dy + (4 if dy == 0 else 0), lab, INK, 10)
    s.text(X0, 44, 'y = e^x at  x = 1, log pi, pi, e log pi', INK, 10)
    s.text(X0 + 120, 222, 'real arguments, rationally independent', SEC, 10, 'middle')
    rx = 352
    s.line(rx - 14, 40, rx - 14, 222, GRID)
    s.text(rx, 52, 'z = ( 1, i pi, pi, log pi, e log pi )', INK, 10)
    s.text(rx, 68, 'exp z = ( e, -1, e^pi, pi, pi^e )', INK, 10)
    s.text(rx, 92, 'rk_Q z = 5   (Q-linearly independent)', SEC, 10)
    s.text(rx, 108, 'e^(i pi) = -1 is rational', SEC, 10)
    s.rect(rx, 124, 262, 34, 'none', INK, 1.2)
    s.text(rx + 131, 138, 'trdeg_Q Q(z, e^z)  >=  rk_Q z', INK, 11, 'middle')
    s.text(rx + 131, 152, 'for every z in C^m', SEC, 10, 'middle')
    s.text(rx, 184, 'e, pi, log pi, e^pi, pi^e', INK, 10)
    s.text(rx, 198, 'algebraically independent over Q', INK, 10)
    s.text(rx, 214, 'Th(R, <, +, *, exp) decidable', SEC, 10)
    return figure('PLATE 12 / SCHANUEL / EXPONENTIAL TRANSCENDENCE DEGREE', s,
                  'Fig. 12. The five constants of Corollary 1.2 as points on y = e^x: the arguments '
                  '(1, i pi, pi, log pi, e log pi) are Q-independent, so their exponentials contribute five algebraically independent numbers.',
                  'Graph of the exponential function with the points e, pi, e to the pi and pi to the e marked')


# ------------------------------------------------------------------ 13 Tensors
def d_tensors():
    s = Svg()
    ox, oy, L = 60, 186, 128
    x_, w_, y_ = (ox, oy), (ox + L, oy), (ox + L / 2, oy - L * 0.866)
    s.poly([x_, w_, y_], INK, 1.5, True)
    for p, lab, dx, dy in ((x_, 'x', -14, 14), (w_, 'w', 8, 14), (y_, 'y', 0, -10)):
        s.dot(*p, r=4)
        s.text(p[0] + dx, p[1] + dy, lab, INK, 12, 'middle' if dx == 0 else 'start')
    s.text(ox + L / 2, oy + 16, '1', SEC, 10, 'middle')
    s.text(ox + L * 0.17, oy - L * 0.45, '1', SEC, 10, 'middle')
    s.text(ox + L * 0.83 + 10, oy - L * 0.45, '1', SEC, 10, 'middle')
    s.text(ox + L / 2, oy - 24, 'D(d)', SEC, 10, 'middle')
    s.text(ox + L / 2, 46, 'unit triangle, Delta = 3/2', INK, 10, 'middle')
    s.text(ox + L / 2, 222, 'Delta(I) = half-perimeter of conv(I)', SEC, 10, 'middle')
    # bars: wire length per bit
    bx, sc = 280, 62
    s.text(bx, 48, 'wire length per copied bit (d = 2^n)', INK, 10)
    s.text(bx, 70, 'lower bound  w(Y) = Delta log2 d', SEC, 10)
    s.rect(bx, 76, 1.5 * sc, 16, INK, INK, 1)
    s.text(bx + 1.5 * sc + 8, 89, '3/2', INK, 12)
    s.text(bx, 114, 'two wires x-w, w-y', SEC, 10)
    s.rect(bx, 120, 2 * sc, 16, 'none', SEC, 1)
    s.text(bx + 2 * sc + 8, 133, '2', SEC, 12)
    s.line(bx + 1.5 * sc, 72, bx + 1.5 * sc, 140, GUIDE, 1, '3 3')
    s.text(bx, 164, 'Y = sum_j e_j (x) e_j (x) e_j', INK, 10)
    s.text(bx, 180, 'U = sum_{j>=2} e1 (x) ej (x) ej + 2 perm.', INK, 10)
    s.text(bx, 198, 'cut ranks fail to separate Y, U; P(Y) = w(Y) does', SEC, 10)
    s.text(bx, 213, 'Y = Z + G + L: (1-a-b) (P(Y)-P(Z))', SEC, 10)
    s.text(bx, 227, '<= (a+b) diam(S) log2 D_Y + Delta(S) log2 3', SEC, 10)
    return figure('PLATE 13 / TENSORS / PLANAR SPECTRAL COST OF SHARED-INDEX DIAGONALS', s,
                  'Fig. 13. Three tensor factors placed on a unit equilateral triangle: copying n bits among them '
                  'costs at least (3/2) n wire length; two direct wires x-w, w-y spend 2n.',
                  'Unit equilateral triangle of three tensor factors with the half perimeter cost bound and a bar comparison with two wires')


_BUILDERS = {
    'alphatensor': d_alphatensor, 'funsearch': d_funsearch, 'alphaevolve': d_alphaevolve, 'cycles': d_cycles,
    'jacobian': d_jacobian, 'kakeya': d_kakeya, 'cohenlenstra': d_cohenlenstra, 'isp': d_isp,
    'exotic4': d_exotic4, 'riemann': d_riemann, 'abc': d_abc, 'schanuel': d_schanuel, 'tensors': d_tensors,
}


def get_paper_diagram(plate_id):
    """Return the self-contained <figure class="paper-fig"> for a plate id (see PLATES)."""
    try:
        return _BUILDERS[plate_id]()
    except KeyError:
        raise KeyError('no diagram for plate %r' % plate_id)
