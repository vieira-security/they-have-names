"""Puts 48x48 PNGs into the sprite table of the game (src/js/art/sprites.js).

    python tools/encode_sprites.py art/tractor.png art/bank.png

The file name is the sprite id: art/g2.png replaces (or adds) ARTE.g2. Colors are matched to the
palette already in the file, so everything keeps the same look. Needs numpy and pillow.
"""
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

FILE = Path(__file__).resolve().parent.parent / 'src/js/art/sprites.js'


def encode(png, letters, colors):
    a = np.array(Image.open(png).convert('RGBA')).astype(int)
    if a.shape != (48, 48, 4):
        raise SystemExit(f'{png}: must be 48x48')
    near = ((a[..., None, :3] - colors) ** 2).sum(-1).argmin(-1) + 1
    flat = np.where(a[..., 3] > 127, near, 0).ravel()
    out, i = '', 0
    while i < len(flat):
        j = i
        while j < len(flat) and flat[j] == flat[i]:
            j += 1
        out += letters[flat[i]] + (str(j - i) if j - i > 1 else '')
        i = j
    return re.sub(re.escape(letters[0]) + r'\d*$', '', out)


def main(files):
    s = FILE.read_text(encoding='utf-8')
    letters = re.search(r'const AL="([^"]*)"', s)[1]
    hexes = re.search(r'AP="([0-9a-f]*)"', s)[1]
    colors = np.array([[int(hexes[i + j:i + j + 2], 16) for j in (0, 2, 4)] for i in range(0, len(hexes), 6)])
    for f in files:
        name, data = Path(f).stem, encode(f, letters, colors)
        s, n = re.subn(rf'"{re.escape(name)}":"[^"]*"', lambda _: f'"{name}":"{data}"', s, count=1)
        if not n:
            s = s.replace(',AT={', f',AT={{"{name}":"{data}",', 1)
        print(('replaced ' if n else 'added ') + name)
    FILE.write_text(s, encoding='utf-8')


if __name__ == '__main__':
    main(sys.argv[1:]) if sys.argv[1:] else print(__doc__)
