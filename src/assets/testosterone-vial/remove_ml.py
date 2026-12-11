# Takes "/ML" off a vial shot's strength line ("200MG/ML" -> "200MG"): the user asked for the vials of
# the 503A / 503B cards to read in mg only (2026-12-11). Finds the line of text inside the given box
# of the colour band (x0 y0 x1 y1, shot pixels: the band's inside, clear of its edges), finds where
# "/ML" begins, and paints it over with the band's own colour, taken column by column
# from just above and below the text so a gradient band stays a gradient. Needs Pillow and numpy.
#   python3 remove_ml.py <shot.png> <out.png> <x0> <y0> <x1> <y1> <keep>
import sys
import numpy as np
from PIL import Image
src, out = sys.argv[1:3]
x0, y0, x1, y1 = [int(v) for v in sys.argv[3:7]]
keep = float(sys.argv[7])
image = Image.open(src).convert('RGBA')
pixels = np.array(image).astype(float)
band = pixels[y0:y1, x0:x1, :3]
ground = np.median(band, axis=0)                       # the band's colour in each column
text = np.abs(band - ground).max(axis=2) > 38
rows = np.where(text.sum(axis=1) > 2)[0]
top, bottom = rows[0], rows[-1] + 1
# Glyphs touch, so the cut is the emptiest column near where the "G" ends: `keep` is the share of the
# line's width that stays (about 0.59 of "200MG/ML", 0.485 of "1MG/ML" in this typeface).
ink = text[top:bottom].sum(axis=0)
columns = np.where(ink > 0)[0]
first, last = columns[0], columns[-1] + 1
expected = first + keep * (last - first)
reach = max(2, round(0.05 * (last - first)))
cut = min(range(round(expected) - reach, round(expected) + reach + 1), key=lambda x: (ink[x], abs(x - expected)))
print('line', x0 + first, x0 + last, 'rows', y0 + top, y0 + bottom, 'cut at', x0 + cut, 'ink there', int(ink[cut]))
left, right = cut, last + 2
pad = max(2, (bottom - top) // 8)
above = np.median(band[max(0, top - pad - 3):top - pad, left:right], axis=0)
below = np.median(band[bottom + pad:bottom + pad + 3, left:right], axis=0)
for y in range(top - pad, bottom + pad):
    t = (y - (top - pad)) / (bottom - top + 2 * pad - 1)
    pixels[y0 + y, x0 + left:x0 + right, :3] = above * (1 - t) + below * t
Image.fromarray(pixels.round().clip(0, 255).astype('uint8')).save(out, optimize=True)
print('wrote', out, 'erased columns', x0 + left, x0 + right)
