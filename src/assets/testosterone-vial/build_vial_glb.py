# Builds Testosterone_Cypionate_Vial.glb from NAD_Bottle.glb: same geometry, UVs and glass;
# the cap and label photograph (image 0) is replaced by the landing product shot aligned to the
# model's front projection; opaque textures are re-encoded as JPEG and the geometry is packed.
#
# The other vials of the 503A / 503B cards are the same vial with another label, so they share this
# model and only swap the photograph. With an alignment from measure_shot.py (ax bx ay by: how the shot
# sits relative to the reference shot), the script writes just that photograph, aligned the same way:
#   python3 build_vial_glb.py ../nad-bottle/NAD_Bottle.glb <shot.png> labels/<name>.jpg <ax> <bx> <ay> <by>
import io, json, struct, sys
from PIL import Image, ImageFilter
src, photo_path, out = sys.argv[1:4]
AX, BX, AY, BY = [float(v) for v in sys.argv[4:8]] if len(sys.argv) >= 8 else (1, 0, 1, 0)
label_only = out.endswith('.jpg')
b = open(src, 'rb').read()
clen, _ = struct.unpack('<II', b[12:20]); j = json.loads(b[20:20 + clen])
o = 20 + clen; blen, _ = struct.unpack('<II', b[o:o + 8]); BIN = b[o + 8:o + 8 + blen]

def view(i):
    bv = j['bufferViews'][i]; s = bv.get('byteOffset', 0); return BIN[s:s + bv['byteLength']]

# 1. Align the product shot to the photo frame the UVs were made from (measured from both silhouettes:
#    body width 1222/582 px, cap-top to base 2.030, centre 1180.0 / 545.7, cap top 208 / 69).
#    A smaller shot gets a smaller frame (K), so it is enlarged no more than the reference shot is.
K = min(1, max(AX, AY))
W, H = round(2360 * K), round(2944 * K)
photo = Image.open(photo_path).convert('RGBA')
SX, SY = 1222 / 582, 2.030
OX, OY = 1180.0 - 545.7 * SX, 208 - 69 * SY
SX, SY, OX, OY = K * SX / AX, K * SY / AY, K * (OX - BX * SX / AX), K * (OY - BY * SY / AY)
big = photo.resize((round(photo.width * SX), round(photo.height * SY)), Image.LANCZOS)
atlas = Image.new('RGBA', (W, H), (0, 0, 0, 0)); atlas.alpha_composite(big, (round(OX), round(OY)))
# 2. Extend edge colours into the empty surround so filtering and mip-maps never pull in black:
#    each pass gives unknown pixels the average colour of the pixels around them. Transparent pixels
#    are black, so a blur of the colours divided by a blur of the known mask is that average.
rgb = atlas.convert('RGB')
known = atlas.getchannel('A').point(lambda v: 255 if v > 200 else 0)
fill = rgb
for radius in (max(2, round(r * K)) for r in (9, 9, 17, 33, 65)):
    colour, weight = fill.filter(ImageFilter.GaussianBlur(radius)), known.filter(ImageFilter.GaussianBlur(radius))
    grown = fill.copy(); cp, wp, kp, gp = colour.load(), weight.load(), known.load(), grown.load()
    for y in range(H):
        for x in range(W):
            if kp[x, y] == 0 and wp[x, y] > 8:
                k = 255 / wp[x, y]; r, g, bl = cp[x, y]
                gp[x, y] = (min(255, int(r * k)), min(255, int(g * k)), min(255, int(bl * k)))
    fill = grown
    known = Image.composite(Image.new('L', (W, H), 255), known, weight.point(lambda v: 255 if v > 8 else 0))
final = Image.composite(rgb, fill, atlas.getchannel('A').point(lambda v: 255 if v > 200 else v))

def jpeg(img, q):
    buf = io.BytesIO(); img.save(buf, 'JPEG', quality=q, subsampling=0, optimize=True); return buf.getvalue()

if label_only:
    open(out, 'wb').write(jpeg(final, 93))
    print('wrote', out, final.size)
    sys.exit()
new_images = {0: jpeg(final, 93)}
rear = Image.open(io.BytesIO(view(j['images'][1]['bufferView'])))
new_images[1] = jpeg(rear.convert('RGB'), 90)

# 3. Rebuild the binary chunk: the replaced images, then the geometry packed for the web
#    (KHR_mesh_quantization, read natively by three.js): positions and normals as 16-bit, UVs as
#    16-bit, colours as 8-bit, indices as 16-bit. Identical arrays (the glass and its reflection shell
#    share their shape) are stored once. At the vial's size on screen this is far below a pixel.
assert 'animations' not in j and 'skins' not in j
COMPONENTS = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
out_bin = bytearray(); views = []; accessors = []; packed = {}

def add_view(data, stride=None, target=None):
    while len(out_bin) % 4: out_bin.append(0)
    v = {'buffer': 0, 'byteOffset': len(out_bin), 'byteLength': len(data)}
    if stride: v['byteStride'] = stride
    if target: v['target'] = target
    out_bin.extend(data); views.append(v); return len(views) - 1

def read(index):
    a = j['accessors'][index]; n = COMPONENTS[a['type']]
    fmt = {5126: 'f', 5125: 'I', 5123: 'H', 5121: 'B'}[a['componentType']]
    raw = view(a['bufferView']); stride = j['bufferViews'][a['bufferView']].get('byteStride', n * struct.calcsize(fmt))
    return a, n, [struct.unpack_from('<' + fmt * n, raw, a.get('byteOffset', 0) + k * stride) for k in range(a['count'])]

def pack(index, semantic):
    a, n, values = read(index)
    stride = None
    if semantic == 'INDICES':
        ct, fmt = (5123, 'H') if max(v[0] for v in values) < 65535 else (5125, 'I')
        data = struct.pack('<%d%s' % (len(values), fmt), *(v[0] for v in values))
        spec, target = {'componentType': ct, 'type': 'SCALAR'}, 34963
    else:
        ct, fmt, scale, low, pad = {'POSITION': (5122, 'h', 32767, -1, 1), 'NORMAL': (5122, 'h', 32767, -1, 1),
                                    'TEXCOORD_0': (5123, 'H', 65535, 0, 0), 'COLOR_0': (5121, 'B', 255, 0, 0)}[semantic]
        assert all(low - 1e-5 <= c <= 1 + 1e-5 for v in values for c in v), semantic
        rows = [[round(max(low, min(1, c)) * scale) for c in v] + [0] * pad for v in values]
        data = b''.join(struct.pack('<%d%s' % (n + pad, fmt), *r) for r in rows)
        stride = 8 if pad else None  # vertex elements stay 4-byte aligned
        spec, target = {'componentType': ct, 'type': a['type'], 'normalized': True}, 34962
        if semantic == 'POSITION':
            spec.update(min=[min(r[i] for r in rows) for i in range(3)], max=[max(r[i] for r in rows) for i in range(3)])
    key = (data, spec['componentType'], spec['type'], stride)
    if key not in packed:
        accessors.append({'bufferView': add_view(data, stride, target), 'count': len(values), **spec})
        packed[key] = len(accessors) - 1
    return packed[key]

for k, im in enumerate(j['images']):
    im['bufferView'] = add_view(new_images.get(k) or view(im['bufferView']))
for mesh in j['meshes']:
    for prim in mesh['primitives']:
        assert 'targets' not in prim
        prim['attributes'] = {sem: pack(acc, sem) for sem, acc in prim['attributes'].items()}
        prim['indices'] = pack(prim['indices'], 'INDICES')
while len(out_bin) % 4: out_bin.append(0)
j['accessors'], j['bufferViews'] = accessors, views
j['buffers'][0]['byteLength'] = len(out_bin)
for key in ('extensionsUsed', 'extensionsRequired'):
    j[key] = sorted(set(j.get(key, [])) | {'KHR_mesh_quantization'})
j['images'][0].update(name='Testosterone Cypionate product shot (aligned)', mimeType='image/jpeg')
j['images'][1]['mimeType'] = 'image/jpeg'
j['nodes'][0]['name'] = 'Testosterone Cypionate 200mg/mL vial'
label = next(m for m in j['materials'] if m['name'] == 'Editable product label')
label['extras'] = {'source': 'landing-reference/testosterone-cypionate-503b.png, aligned to the front projection',
                   'note': 'The cap and label share this photograph.'}
js = json.dumps(j, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
glb = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(out_bin))
glb += struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(out_bin), 0x004E4942) + bytes(out_bin)
open(out, 'wb').write(glb)
print('wrote', out, len(glb), 'bytes; images', {k: len(v) for k, v in new_images.items()}, 'accessors', len(accessors))
