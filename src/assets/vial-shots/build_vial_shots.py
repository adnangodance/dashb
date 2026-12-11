# Fits the 3D vial (../testosterone-vial/Testosterone_Cypionate_Vial.glb) to other product shots of
# the same vial. For each shot it writes `<id>.jpg`, the cap-and-label texture (the shot aligned to the
# model's front projection, like image 0 of the GLB), and the shot's entry in `vial-shots.json`: how
# mesh space maps onto the shot's pixels, the cap's box, and the neck fit.
#
# Every number is measured relative to the Testosterone Cypionate shot, whose fit was made by hand
# (see ../testosterone-vial/README.md and vial-burst-scene.ts): the same measurement is taken on both
# shots, and the hand-made values are scaled by the ratio. So the reference shot reproduces its own
# values exactly, and any bias of the measurement cancels out.
#
# Run from this folder: uv run --with numpy --with scipy --with pillow python build_vial_shots.py
import json
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

SHOTS = '../landing-reference/'
REFERENCE = 'testosterone-cypionate-503b.png'
VIALS = {
    # id: (shot, liquid). Oil is the golden oil of the Testosterone vial; water is a clear solution.
    'testosterone-cypionate': (REFERENCE, 'oil'),
    'testosterone-cypionate-propionate': ('testosterone-cypionate-propionate-503b.png', 'oil'),
    'glutathione': ('Product-image-6.png', 'water'),
    'tri-mix': ('Product-image-2.png', 'water'),
}

# The model's front projection (from build_vial_glb.py): the atlas the UVs were made from, and where
# the reference shot's body width, centre line and cap top land in it.
ATLAS_W, ATLAS_H = 2360, 2944
BODY_W, CENTRE, CAP_TOP = 1222, 1180.0, 208
LABEL_U = (0.5756234, 0.5042373)  # u = a * x + b (mesh x)
LABEL_V = (-0.4536189, 0.4920477)  # v = a * y + b (mesh y)
# The hand fit of the reference shot (build_vial_glb.py and vial-burst-scene.ts).
REF = {
    'body': 582, 'centre': 545.7, 'top': 69, 'sy': 2.030,
    'cap': {'left': 275, 'right': 815, 'top': 69, 'bottom': 277},
    'neck': {'from': 0.3, 'step': 0.01, 'shift': -0.0107, 'bore': 0.285, 'scale': [
        1.0012, 1.0007, 0.9979, 0.9955, 0.9902, 0.9836, 0.9756, 0.9681, 0.9571, 0.9476, 0.936, 0.9239, 0.9141, 0.8986, 0.8886, 0.8701,
        0.9017, 0.8955, 0.9083, 0.927, 0.9354, 0.9411, 0.9452, 0.9473, 0.9486, 0.9499, 0.9511, 0.9523, 0.9535, 0.9535, 0.9514, 0.9585]},
}
SCALE = 0.5  # the textures are made at half the GLB's size: the shots are no sharper than that on screen


def measure(path):
    """The silhouette, row by row: coverage width and centre (alpha-weighted, so sub-pixel)."""
    image = Image.open(SHOTS + path).convert('RGBA')
    alpha = np.asarray(image)[:, :, 3].astype(float) / 255
    xs = np.arange(alpha.shape[1])
    width = alpha.sum(1)
    centre = (alpha * xs).sum(1) / np.maximum(width, 1e-6)
    solid = np.where((alpha > 0.5).any(1))[0]
    top, bottom = int(solid[0]), int(solid[-1]) + 1
    tall = bottom - top
    body_rows = slice(top + int(0.4 * tall), top + int(0.8 * tall))
    # The cap: its rows are the widest near the top; its sides are where the solid part starts and ends.
    cap_rows = range(top + int(0.03 * tall), top + int(0.13 * tall))
    lefts = [np.where(alpha[r] > 0.5)[0][0] for r in cap_rows]
    rights = [np.where(alpha[r] > 0.5)[0][-1] + 1 for r in cap_rows]
    cap_w = float(np.median(width[cap_rows.start:cap_rows.stop]))
    # The neck: the narrowest stretch in the upper quarter, below the cap.
    upper = range(top + int(0.12 * tall), top + int(0.3 * tall))
    neck_w = float(min(width[r] for r in upper))
    neck_rows = [r for r in upper if width[r] < neck_w + 0.01 * tall]
    # The cap ends where the width has come halfway down from the cap to the neck (sub-pixel).
    half = (cap_w + neck_w) / 2
    r = cap_rows.stop
    while width[r] > half: r += 1
    cap_bottom = r - (half - width[r]) / (width[r - 1] - width[r])
    return {
        'image': image, 'width': width, 'centreline': centre, 'top': top, 'bottom': bottom,
        'body': float(np.median(width[body_rows])), 'centre': float(np.median(centre[body_rows])),
        'cap_left': float(np.median(lefts)), 'cap_right': float(np.median(rights)), 'cap_bottom': float(cap_bottom),
        'neck': neck_w, 'neck_centre': float(np.median(centre[neck_rows])),
    }


def at(values, row):
    """A row-by-row measurement at a fractional row."""
    low = int(np.floor(row)); t = row - low
    return float(values[low] * (1 - t) + values[low + 1] * t)


def fit(m, ref):
    # Scale the hand-made alignment of the reference shot by this shot's size relative to it.
    k = m['body'] / ref['body']
    sx = BODY_W / (REF['body'] * k)
    sy = REF['sy'] * (ref['bottom'] - ref['top']) / (m['bottom'] - m['top'])
    centre = m['centre'] + (REF['centre'] - ref['centre']) * k
    top = m['top'] + (REF['top'] - ref['top']) * k
    ox, oy = CENTRE - centre * sx, CAP_TOP - top * sy
    shot = {
        'width': m['image'].width, 'height': m['image'].height,
        'x0': (LABEL_U[1] * ATLAS_W - ox) / sx, 'xScale': LABEL_U[0] * ATLAS_W / sx,
        'y0': (LABEL_V[1] * ATLAS_H - oy) / sy, 'yScale': -LABEL_V[0] * ATLAS_H / sy,
    }
    ky = (m['bottom'] - m['top']) / (ref['bottom'] - ref['top'])
    cap = {
        'left': m['cap_left'] + (REF['cap']['left'] - ref['cap_left']) * k,
        'right': m['cap_right'] + (REF['cap']['right'] - ref['cap_right']) * k,
        'top': top,
        'bottom': m['cap_bottom'] + (REF['cap']['bottom'] - ref['cap_bottom']) * ky,
    }
    return (sx, sy, ox, oy), shot, cap


def neck_fit(m, shot, ref, ref_shot):
    """The reference neck fit, scaled at each height by how much wider this shot's glass is there."""
    n = REF['neck']
    scale = []
    for i, factor in enumerate(n['scale']):
        y = n['from'] + n['step'] * i
        # Stay below the cap's flare: the fit is for the glass.
        row = max(shot['y0'] - y * shot['yScale'], m['cap_bottom'] + 3)
        ref_row = max(ref_shot['y0'] - y * ref_shot['yScale'], ref['cap_bottom'] + 3)
        ratio = (at(m['width'], row) / shot['xScale']) / (at(ref['width'], ref_row) / ref_shot['xScale'])
        scale.append(round(factor * ratio, 4))
    offset = (m['neck_centre'] - m['centre']) / shot['xScale']
    ref_offset = (ref['neck_centre'] - ref['centre']) / ref_shot['xScale']
    bore = n['bore'] * (m['neck'] / shot['xScale']) / (ref['neck'] / ref_shot['xScale'])
    return {'from': n['from'], 'step': n['step'], 'shift': round(n['shift'] + offset - ref_offset, 4), 'bore': round(bore, 4), 'scale': scale}


def atlas(m, sx, sy, ox, oy):
    """The shot in the model's front projection, its surround filled with the colours at its edge."""
    w, h = round(ATLAS_W * SCALE), round(ATLAS_H * SCALE)
    photo = m['image']
    big = photo.resize((round(photo.width * sx * SCALE), round(photo.height * sy * SCALE)), Image.LANCZOS)
    canvas = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    canvas.alpha_composite(big, (round(ox * SCALE), round(oy * SCALE)))
    rgba = np.asarray(canvas).astype(float)
    alpha = rgba[:, :, 3]
    known = (alpha > 200).astype(float)
    fill = rgba[:, :, :3] * known[:, :, None]

    def blur(values, radius):
        return gaussian_filter(values, (radius, radius, 0) if values.ndim == 3 else radius, mode='nearest')
    # Each pass gives unknown pixels the average colour of the known pixels around them.
    for radius in (5, 5, 9, 17, 33, 65):
        colour, weight = blur(fill * known[:, :, None], radius), blur(known, radius)
        grow = (known == 0) & (weight > 0.03)
        fill[grow] = colour[grow] / weight[grow][:, None]
        known = np.where(grow, 1.0, known)
    fill[known == 0] = fill[known > 0].mean(0)
    cover = np.where(alpha > 200, 1.0, alpha / 255)[:, :, None]
    final = rgba[:, :, :3] * cover + fill * (1 - cover)
    return Image.fromarray(np.clip(final + 0.5, 0, 255).astype(np.uint8), 'RGB')


ref = measure(REFERENCE)
ref_align, ref_shot, _ = fit(ref, ref)
entries = {}
for vial, (path, liquid) in VIALS.items():
    m = measure(path)
    align, shot, cap = fit(m, ref)
    neck = neck_fit(m, shot, ref, ref_shot)
    entries[vial] = {
        'shot': path, 'liquid': liquid,
        'texture': None if path == REFERENCE else f'{vial}.jpg',
        'frame': {key: round(value, 3) if isinstance(value, float) else value for key, value in shot.items()},
        'cap': {key: round(value, 2) for key, value in cap.items()},
        'neck': neck,
    }
    if path != REFERENCE:
        atlas(m, *align).save(f'{vial}.jpg', quality=90, subsampling=0, optimize=True)
    print(vial, json.dumps(entries[vial]['frame']), json.dumps(entries[vial]['cap']), 'shift', neck['shift'], 'bore', neck['bore'])
with open('vial-shots.json', 'w') as out:
    json.dump(entries, out, indent=1)
    out.write('\n')
