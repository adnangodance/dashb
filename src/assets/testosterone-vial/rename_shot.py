# Replaces the product name printed on a vial shot (the user asked for the Glutathione vial to read
# Anastrozole on 2026-12-11). Finds the name's dark lettering inside the given box of the white label
# (x0 y0 x1 y1, shot pixels: around the name only), paints it over with the paper's own shade taken
# column by column from just above and below, and sets the new name in the label's typeface
# (../bebas-neue.ttf) at the old name's height, centred where it was, no wider, on the same sag.
# Needs Pillow and numpy.
#   python3 rename_shot.py <shot.png> <out.png> <x0> <y0> <x1> <y1> <NEW NAME> [widest]
# With `widest` (px) the name starts at the old one's left edge and, if it would run wider than that,
# is set smaller (not squeezed), centred on the old line's height.
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1:3]
x0, y0, x1, y1 = [int(v) for v in sys.argv[3:7]]
name = sys.argv[7]
room = int(sys.argv[8]) if len(sys.argv) > 8 else 0   # widest the new name may be; 0: as wide as the old
image = Image.open(src).convert('RGBA')
pixels = np.array(image).astype(float)
box = pixels[y0:y1, x0:x1, :3]
dark = (box.mean(axis=2) < 150) & (pixels[y0:y1, x0:x1, 3] > 200)
rows, columns = np.where(dark.sum(axis=1) > 1)[0], np.where(dark.sum(axis=0) > 0)[0]
top, bottom, left, right = rows[0], rows[-1] + 1, columns[0], columns[-1] + 1
# The label wraps a cylinder, so the line of text sags towards the middle: fit that sag from the
# old name's lower edge (a parabola across its width) and set the new name on the same curve.
feet = np.array([np.where(dark[:, x])[0].max() if dark[:, x].any() else -1 for x in range(left, right)])
heads = np.array([np.where(dark[:, x])[0].min() if dark[:, x].any() else 9999 for x in range(left, right)])
on, over = feet > bottom - 1 - (bottom - top) // 8, heads < top + (bottom - top) // 8
# Several lines of different lengths: read the curve from whichever edge runs the full width.
edge, on = (heads, over) if over.sum() > on.sum() else (feet, on)
sag = np.polyfit(np.arange(left, right)[on], edge[on], 2)
drop = np.polyval(sag, np.arange(left, right)); base = drop.min(); drop = drop - base
bottom -= int(round(drop.max()))
print('sag', round(float(drop.max()), 1), 'px')
ink = np.median(box[dark & (box.mean(axis=2) < 60)], axis=0)
print('old name at', x0 + left, y0 + top, x0 + right, y0 + bottom, 'ink', ink.round())
pad = max(3, (bottom - top) // 10)   # clears the soft edge the old lettering leaves around itself
low = bottom + int(np.ceil(drop.max()))
pad = min(pad, top - 3, y1 - y0 - low - 3, left, x1 - x0 - right)   # stay inside the box given
above = np.median(box[max(0, top - pad - 3):top - pad, left - pad:right + pad], axis=0)
below = np.median(box[low + pad:low + pad + 3, left - pad:right + pad], axis=0)
for y in range(top - pad, low + pad):
    t = (y - (top - pad)) / (low - top + 2 * pad - 1)
    pixels[y0 + y, x0 + left - pad:x0 + right + pad, :3] = above * (1 - t) + below * t
# The new name, drawn 8 times larger and scaled down, so its edges are as soft as the photograph's.
K = 8
height, width = (bottom - top) * K, (right - left) * K
# A name of several lines is given with "|" between them: set left-aligned, a third of a cap apart.
lines = name.split('|')
font = ImageFont.truetype('../bebas-neue.ttf', 400)
boxes = [font.getbbox(line) for line in lines]
cap = max(b - t for l, t, r, b in boxes)
gap = round(cap * 0.3)
mask = Image.new('L', (max(r - l for l, t, r, b in boxes), cap * len(lines) + gap * (len(lines) - 1)), 0)
for n, (line, (l, t, r, b)) in enumerate(zip(lines, boxes)):
    ImageDraw.Draw(mask).text((-l, n * (cap + gap) - t), line, font=font, fill=255)
mask = mask.resize((round(mask.width * height / mask.height), height), Image.LANCZOS)
tall = bottom - top
if room:
    if mask.width > room * K: tall = int(tall * room * K / mask.width)
    mask = mask.resize((round(mask.width * tall * K / mask.height), tall * K), Image.LANCZOS)
elif mask.width > width: mask = mask.resize((width, mask.height), Image.LANCZOS)
first = top + (bottom - top - tall) // 2
mask = np.array(mask).astype(float) / 255
small = round(mask.shape[1] / K)
start = left if room else left + (right - left - small) // 2   # centred where the old name was
for x in range(small):
    column = Image.fromarray((mask[:, x * K:(x + 1) * K].mean(axis=1, keepdims=True) * 255).astype('uint8'))
    shift = float(np.polyval(sag, min(left + x, right - 1) if room else start + x)) - base
    whole, part = int(shift), shift - int(shift)
    alpha = np.array(column.resize((1, tall), Image.LANCZOS)).astype(float)[:, 0] / 255
    alpha = np.concatenate([[0], alpha, [0]])
    alpha = alpha[1:] * (1 - part) + alpha[:-1] * part          # the sub-pixel part of the sag
    ys = slice(y0 + first + whole, y0 + first + whole + len(alpha))
    pixels[ys, x0 + start + x, :3] = pixels[ys, x0 + start + x, :3] * (1 - alpha[:, None]) + ink * alpha[:, None]
Image.fromarray(pixels.round().clip(0, 255).astype('uint8')).save(out, optimize=True)
print('wrote', out, 'new name width', small, 'of', right - left)
