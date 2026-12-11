# Testosterone Cypionate vial (3D)

`Testosterone_Cypionate_Vial.glb` is the NAD+ vial model (`../nad-bottle/NAD_Bottle.glb`: same geometry,
UVs and glass) dressed as the 503B product shot `../landing-reference/testosterone-cypionate-503b.png`.
The landing page's Current design uses it for the 503B card's entrance (`app/landing/VialBurst.tsx`).

The model's cap and label are textured by a straight-on photograph of the vial, projected from the
front. The product shot is the same vial photographed the same way, so it was aligned to that frame
(body width, cap-top-to-base height and centre line measured from both silhouettes) and baked in as
the cap and label texture. Seen from the front, the 3D vial therefore shows the product shot.

The rear paper texture is re-encoded as JPEG, and the geometry is packed with KHR_mesh_quantization
(16-bit positions, normals and UVs, 8-bit colours, 16-bit indices; identical arrays stored once),
which three.js reads natively. The file is 4.5 MB instead of 11.7 MB, and renders the same to within
a pixel's anti-aliasing.

Fitted at runtime in `vial-burst-scene.ts`, from measurements of the product shot:
- the shot was saved about 3.5% narrower than the original photograph, so the model's width is scaled;
- the NAD cap and neck are slightly larger than this vial's, so the cap is fitted to the shot's cap
  box and the glass above the label is narrowed to the shot's shoulder and neck.

Rebuild: `python3 build_vial_glb.py ../nad-bottle/NAD_Bottle.glb ../landing-reference/testosterone-cypionate-503b.png Testosterone_Cypionate_Vial.glb`
(run from this folder; needs Pillow).

## The other vials

Every vial in the 503A / 503B cards is this same vial with another label, so they all use this model
and swap only the photograph on the label and cap (`labels/*.jpg`), fetched when that vial enters.
Each vial's fit and its contents (oil, capsules, tablets or pills) are in `app/landing/vial-burst-vials.ts`.

To add a vial from a straight-on product shot (needs Pillow and numpy):
1. `python3 measure_shot.py ../landing-reference/testosterone-cypionate-503b.png <shot.png>` prints the
   shot's alignment (`ax bx ay by`) and its `shot`, `cap` and `neck` constants.
2. `python3 build_vial_glb.py ../nad-bottle/NAD_Bottle.glb <shot.png> labels/<name>.jpg <ax> <bx> <ay> <by>`
   writes the aligned photograph.
3. Add the vial to `VIALS` with those constants and the photograph.
