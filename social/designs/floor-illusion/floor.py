"""Anamorphic floor: a flat floor painted so that, from one camera, it looks like a bulging checkerboard.
Writes SVGs: view (camera 1), top (painted floor from above), side (camera 2)."""
import math
INK, PAPER, WALL, WALL2, LINE = "#16181d", "#f7f4ee", "#e9e4da", "#ddd7cb", "#b9b3a8"
W, L, S = 3.2, 16.0, 0.4           # corridor width, length, tile size
def h(x, y):                      # the imaginary bulge the paint imitates: a diagonal ridge
    d = (y - 3.0) - 0.7 * x
    taper = max(0.0, 1 - (x / (W/2)) ** 2) ** 1.2
    return (0.6 * math.exp(-d * d / 2.0) - 0.22 * math.exp(-(d + 2.4) ** 2 / 1.2)) * taper
C1 = (0.0, -2.6, 1.6)
def cam(C, yaw, pitch, F, cx, cy):
    cp, sp, cyw, syw = math.cos(pitch), math.sin(pitch), math.cos(yaw), math.sin(yaw)
    f = (syw * cp, cyw * cp, -sp); r = (cyw, -syw, 0.0)
    u = (r[1]*f[2]-r[2]*f[1], r[2]*f[0]-r[0]*f[2], r[0]*f[1]-r[1]*f[0])
    def proj(P):
        d = (P[0]-C[0], P[1]-C[1], P[2]-C[2])
        zc = d[0]*f[0]+d[1]*f[1]+d[2]*f[2]
        return (cx + F*(d[0]*r[0]+d[1]*r[1]+d[2]*r[2])/zc, cy - F*(d[0]*u[0]+d[1]*u[1]+d[2]*u[2])/zc)
    return proj
def paint(P):                     # where the ray from camera 1 through surface point P meets the floor z=0
    t = C1[2] / (C1[2] - P[2])
    return (C1[0] + t*(P[0]-C1[0]), C1[1] + t*(P[1]-C1[1]), 0.0)
def cell_outline(i, j, n=6):
    x0, y0 = -W/2 + i*S, j*S - 1.2
    pts = [(x0 + S*k/n, y0) for k in range(n)] + [(x0 + S, y0 + S*k/n) for k in range(n)] + \
          [(x0 + S - S*k/n, y0 + S) for k in range(n)] + [(x0, y0 + S - S*k/n) for k in range(n)]
    return [paint((x, y, h(x, y))) for x, y in pts]
def svg(proj, w, hgt, walls=True, top=False):
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {hgt}" width="{w}" height="{hgt}">']
    out.append(f'<rect width="{w}" height="{hgt}" fill="{WALL}"/>')
    if walls and not top:
        Z = 2.6
        def poly(ps, fill): out.append('<polygon points="' + " ".join(f"{a:.1f},{b:.1f}" for a, b in map(proj, ps)) + f'" fill="{fill}" stroke="{LINE}" stroke-width="2"/>')
        poly([(-W/2, -1.2, 0), (-W/2, L, 0), (-W/2, L, Z), (-W/2, -1.2, Z)], WALL2)
        poly([(W/2, -1.2, 0), (W/2, L, 0), (W/2, L, Z), (W/2, -1.2, Z)], WALL2)
        poly([(-W/2, L, 0), (W/2, L, 0), (W/2, L, Z), (-W/2, L, Z)], WALL)
        poly([(-W/2, 0, Z), (W/2, 0, Z), (W/2, L, Z), (-W/2, L, Z)], "#f1ede5")
        # a doorway at the end, for scale
        poly([(-0.6, L, 0), (0.6, L, 0), (0.6, L, 2.1), (-0.6, L, 2.1)], "#cfc8bb")
    cols, rows = int(W/S), int((L+1.2)/S) if not top else int((10.0)/S)
    for j in reversed(range(rows)):
        for i in range(cols):
            pts = cell_outline(i, j)
            if top: xy = pts
            else: xy = [proj(p) for p in pts]
            fill = INK if (i + j) % 2 == 0 else PAPER
            out.append('<polygon points="' + " ".join(f"{a:.1f},{b:.1f}" for a, b in (xy if not top else [proj(p) for p in pts])) + f'" fill="{fill}" stroke="{fill}" stroke-width="0.8" stroke-linejoin="round"/>')
    out.append('</svg>')
    return "\n".join(out)
if __name__ == "__main__":
    import sys
    d = sys.argv[1]
    open(f"{d}/view.svg", "w").write(svg(cam(C1, 0, 0.17, 760, 456, 330), 912, 820))
    # top-down: map floor (x,y) to the page, far end at top
    sc = 54
    tp = lambda p: (170 + p[0]*62, 612 - p[1]*62)
    t = svg(tp, 340, 840, top=True).replace("</svg>", "")
    cx, cy = tp((0, -2.6, 0))
    t += f'<path d="M{cx} {cy} L{tp((-1.6,-1.2,0))[0]} {tp((-1.6,-1.2,0))[1]} M{cx} {cy} L{tp((1.6,-1.2,0))[0]} {tp((1.6,-1.2,0))[1]}" stroke="#c0391b" stroke-width="4" stroke-dasharray="10 8"/>'
    t += f'<circle cx="{cx}" cy="{cy}" r="16" fill="#c0391b"/>'
    t += f'<text x="{cx}" y="{cy+52}" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="24" letter-spacing="2.5" fill="#16181d">CAMERA</text></svg>'
    open(f"{d}/top.svg", "w").write(t)
    open(f"{d}/side.svg", "w").write(svg(cam((1.45, 1.0, 2.7), -0.42, 0.75, 560, 456, 240), 912, 760))
