"""Cuts a generated icon sheet (magenta background) into clean 48x48 pixel art PNGs.

    python tools/cut_sheet.py sheet.png --grid 4x4 --names hoe,neighbor,tractor,... --out art/
    python tools/cut_sheet.py sheet.png --grid 2x2 --names a,b,c,d --purple d --out art/

Names go left to right, top to bottom. --purple lists icons that really have purple or pink in
them, so the cleanup does not mistake those colors for background. Needs numpy, pillow and scipy.
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

SIZE = 48


def cut(mask, rgb, purple):
    ys, xs = np.nonzero(mask)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    k = max(y1 - y0, x1 - x0) / (SIZE - 2)
    w, h = max(1, round((x1 - x0) / k)), max(1, round((y1 - y0) / k))
    out = np.zeros((SIZE, SIZE, 4), np.uint8)
    ox, oy = (SIZE - w) // 2, (SIZE - h) // 2
    core = nd.binary_erosion(mask, iterations=2)  # without the 2 px that blend into the background
    for j in range(h):
        for i in range(w):
            a = slice(int(y0 + j * k), max(int(y0 + (j + 1) * k), int(y0 + j * k) + 1))
            b = slice(int(x0 + i * k), max(int(x0 + (i + 1) * k), int(x0 + i * k) + 1))
            inside = mask[a, b]
            if inside.mean() < .5:
                continue
            good = core[a, b]
            color = np.median(rgb[a, b][good] if good.sum() >= 3 else rgb[a, b][inside], axis=0)
            r, g, bl = color
            if not purple and bl > g + 22 and r > g + 22:  # leftover background tint
                if r > 150:
                    continue
                color = np.array([55, 26, 18])
            out[oy + j, ox + i] = [*color.astype(int), 255]
    return Image.fromarray(out)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('sheet')
    p.add_argument('--grid', required=True, help='columns x rows, like 4x4')
    p.add_argument('--names', required=True)
    p.add_argument('--purple', default='')
    p.add_argument('--out', default='art')
    o = p.parse_args()
    cols, rows = map(int, o.grid.split('x'))
    names, purple = o.names.split(','), set(o.purple.split(','))
    rgb = np.array(Image.open(o.sheet).convert('RGB')).astype(int)
    h, w, _ = rgb.shape
    mask = ~((rgb[..., 0] > 165) & (rgb[..., 2] > 165) & (rgb[..., 1] < 95))
    lab, _ = nd.label(nd.binary_dilation(mask, iterations=7))
    cells = {}
    for i, s in enumerate(nd.find_objects(lab), 1):
        part = (lab[s] == i) & mask[s]
        if part.sum() < 40:
            continue
        cy, cx = nd.center_of_mass(part)
        cells.setdefault(int((cy + s[0].start) / (h / rows)) * cols + int((cx + s[1].start) / (w / cols)), []).append(i)
    if sorted(cells) != list(range(len(names))):
        raise SystemExit(f'expected {len(names)} icons, found something in cells {sorted(cells)}')
    out = Path(o.out)
    out.mkdir(parents=True, exist_ok=True)
    for c, n in enumerate(names):
        cut(np.isin(lab, cells[c]) & mask, rgb, n in purple).save(out / f'{n}.png')
    print(f'{len(names)} icons in {out}/')


if __name__ == '__main__':
    main()
