# Measures a vial product shot against the reference shot (testosterone-cypionate-503b.png), which the
# 3D model was fitted to by hand. Every shot is the same vial photographed the same way, at another
# size and stretch, so its fit follows from its silhouette: prints the alignment for build_vial_glb.py
# and the constants for app/landing/vial-burst-vials.ts. Needs Pillow and numpy.
#   python3 measure_shot.py ../landing-reference/testosterone-cypionate-503b.png <shot.png>
import json, sys
import numpy as np
from PIL import Image

REF = {'x0': 550.46, 'xScale': 646.99, 'y0': 680.13, 'yScale': 657.86}
REF_CAP = {'left': 275, 'right': 815, 'top': 69, 'bottom': 277}
REF_NECK = {'from': 0.3, 'step': 0.01, 'shift': -0.0107, 'scale': [
    1.0012, 1.0007, 0.9979, 0.9955, 0.9902, 0.9836, 0.9756, 0.9681, 0.9571, 0.9476, 0.936, 0.9239, 0.9141, 0.8986, 0.8886, 0.8701,
    0.9017, 0.8955, 0.9083, 0.927, 0.9354, 0.9411, 0.9452, 0.9473, 0.9486, 0.9499, 0.9511, 0.9523, 0.9535, 0.9535, 0.9514, 0.9585]}

def silhouette(path):
    alpha = np.array(Image.open(path).convert('RGBA'))[..., 3].astype(float) / 255
    solid = alpha > 0.5
    rows = np.where(solid.sum(1) > 0.2 * solid.sum(1).max())[0]  # ignores a stray tip of the cap's rim or base
    # Sub-pixel edges: the first and last solid pixel, moved by the coverage of the pixel beside it.
    left = np.full(len(alpha), np.nan); right = np.full(len(alpha), np.nan)
    for y in np.where(solid.any(1))[0]:
        xs = np.where(solid[y])[0]; a, b = xs[0], xs[-1]
        left[y] = a - (alpha[y, a - 1] if a > 0 else 0); right[y] = b + 1 + (alpha[y, b + 1] if b + 1 < alpha.shape[1] else 0)
    return alpha.shape, rows[0], rows[-1] + 1, left, right

def edges(left, right, at):
    """Left and right edges at a fractional row."""
    k = int(np.floor(at)); t = at - k
    return left[k] * (1 - t) + left[k + 1] * t, right[k] * (1 - t) + right[k + 1] * t

ref_shape, ref_top, ref_bottom, ref_left, ref_right = silhouette(sys.argv[1])
shape, top, bottom, left, right = silhouette(sys.argv[2])
# Rows: cap top to base. Columns: the straight body's edges, over the middle of the vial.
ay = (bottom - top) / (ref_bottom - ref_top); by = top - ay * ref_top
body = lambda l, r, t, b: (np.nanmedian(l[int(t + .45 * (b - t)):int(t + .8 * (b - t))]), np.nanmedian(r[int(t + .45 * (b - t)):int(t + .8 * (b - t))]))
(rl, rr), (l, r) = body(ref_left, ref_right, ref_top, ref_bottom), body(left, right, top, bottom)
ax = (r - l) / (rr - rl); bx = l - ax * rl
shot = {'width': shape[1], 'height': shape[0], 'x0': ax * REF['x0'] + bx, 'xScale': ax * REF['xScale'], 'y0': ay * REF['y0'] + by, 'yScale': ay * REF['yScale']}
row = lambda y: shot['y0'] - y * shot['yScale']          # mesh height to this shot's row
ref_row = lambda y: REF['y0'] - y * REF['yScale']
# The cap: its sides are the widest rows near the top, its top and bottom follow the reference's.
cap_rows = slice(int(ay * (REF_CAP['top'] + 30) + by), int(ay * (REF_CAP['bottom'] - 40) + by))
cap = {'left': float(np.nanmedian(left[cap_rows])), 'right': float(np.nanmedian(right[cap_rows])), 'top': float(top), 'bottom': ay * REF_CAP['bottom'] + by}
# The neck: the reference's fit, corrected by how this silhouette differs from the reference's at each
# height (up to where the cap hides the glass), and re-centred.
scale, shifts = [], []
for k, factor in enumerate(REF_NECK['scale']):
    y = min(REF_NECK['from'] + REF_NECK['step'] * k, 0.585)
    (l1, r1), (l0, r0) = edges(left, right, row(y)), edges(ref_left, ref_right, ref_row(y))
    scale.append(round(factor * ((r1 - l1) / ax) / (r0 - l0), 4))
    if y >= 0.46: shifts.append(((l1 + r1) / 2 - shot['x0']) / shot['xScale'])
neck = {'from': REF_NECK['from'], 'step': REF_NECK['step'], 'shift': round(float(np.mean(shifts)), 4), 'scale': scale}
print('alignment (ax bx ay by):', round(ax, 5), round(bx, 3), round(ay, 5), round(by, 3))
print('shot:', json.dumps({k: round(v, 2) for k, v in shot.items()}))
print('cap:', json.dumps({k: round(v, 1) for k, v in cap.items()}))
print('neck:', json.dumps(neck))
