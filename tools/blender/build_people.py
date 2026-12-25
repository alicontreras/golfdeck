"""Builds pilots/shared/models/people.glb — seven Blender-built crowd figures
(4 women, 3 men) used across the five Escenarios venues. Each person is a
single multi-material mesh named person_<name>, facing +Z, feet at y=0."""

import math
import os
import random
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, empty, export_glb, ico, join_objs, lathe, loft, mat, render_preview, reset_scene, rod, sphere, torus, tube)

SPECS = [
    dict(name="woman_cream_dress", female=True, outfit="dress", top="#efe2c9", bottom="#efe2c9", skin="#d9a27c", hair="#3d2a1d", hair_style="long", shoe="#e9dfcb", drink=False, height=1.65),
    dict(name="woman_terra_casual", female=True, outfit="blouse_trousers", top="#b45f3f", bottom="#e4d5bc", skin="#b9825d", hair="#2d1f17", hair_style="ponytail", shoe="#f1e8d8", drink=True, height=1.62),
    dict(name="woman_forest_dress", female=True, outfit="dress", top="#23463a", bottom="#23463a", skin="#8d5f44", hair="#1c1614", hair_style="bun", shoe="#d9c6a4", drink=True, height=1.68),
    dict(name="woman_navy_skirt", female=True, outfit="blouse_skirt", top="#283c52", bottom="#d8c4a2", skin="#e0ad87", hair="#5a3c24", hair_style="long", shoe="#e8dcc4", drink=False, height=1.6),
    dict(name="man_navy_suit", female=False, outfit="suit", top="#1e3040", bottom="#1e3040", shirt="#f2e7d2", skin="#c9905f", hair="#2a1f1a", hair_style="short", shoe="#231c16", drink=True, height=1.78),
    dict(name="man_olive_casual", female=False, outfit="casual", top="#365443", bottom="#cbb896", shirt="#e8dcc4", skin="#b9825d", hair="#1c1614", hair_style="short", shoe="#2a2119", drink=True, height=1.74),
    dict(name="man_cream_shirt", female=False, outfit="casual", top="#efe1c6", bottom="#2a2f2c", shirt="#e8dcc4", skin="#d9a27c", hair="#3a2a1e", hair_style="short", shoe="#3a2a1e", drink=False, height=1.76),
]


def build_person(spec, seed):
    rng = random.Random(seed)
    female = spec["female"]
    sk = spec["skin"]
    skin = mat("p_skin_" + sk[1:], sk, 0.0, 0.64)
    top = mat("p_top_" + spec["top"][1:] + "_" + spec["name"][:6], spec["top"], 0.0, 0.84)
    bottom_c = spec["bottom"]
    bottom = mat("p_bottom_" + bottom_c[1:], bottom_c, 0.0, 0.86)
    hair = mat("p_hair_" + spec["hair"][1:], spec["hair"], 0.0, 0.74)
    shoe = mat("p_shoe_" + spec["shoe"][1:], spec["shoe"], 0.0, 0.6)
    shirt_m = mat("p_shirt_" + spec["shirt"][1:] if "shirt" in spec else "p_shirt_x", spec.get("shirt", "#efe3cd"), 0.0, 0.82)
    lip = mat("p_lip", "#ad6b5b", 0.0, 0.55)
    eye_m = mat("p_eye", "#2c1f18", 0.0, 0.5)
    cup_m = mat("p_cup", "#f3ead6", 0.0, 0.45)
    drink_m = mat("p_drink", "#c98a3e", 0.0, 0.35)
    dark = mat("p_dark", "#121614", 0.0, 0.85)
    parts = []

    def add(o):
        parts.append(o)
        return o

    # ---------------- shoes ----------------
    for sx in (-1, 1):
        fx = sx * (0.098 if female else 0.108)
        add(box("p_sole", 0.098, 0.03, 0.27, fx, 0.02, 0.035, dark, bevel=0.025))
        add(loft("p_shoe_upper", [(fx, 0.04, -0.085), (fx, 0.085, -0.045), (fx, 0.085, 0.02), (fx, 0.062, 0.085), (fx, 0.048, 0.14)], [0.038, 0.048, 0.05, 0.046, 0.036], [0.045, 0.055, 0.06, 0.055, 0.04], shoe, seg=10, samples=3))
        add(loft("p_sock", [(fx, 0.11, -0.005), (fx, 0.17, -0.005)], [0.044, 0.047], [0.05, 0.054], skin if (female and spec["outfit"] in ("dress", "blouse_skirt")) else (bottom if spec["outfit"] in ("casual", "suit") else cup_m), seg=10, samples=2))

    # ---------------- legs ----------------
    bare_legs = female and spec["outfit"] in ("dress", "blouse_skirt")
    leg_m = skin if bare_legs else bottom
    lw = [0.041, 0.052, 0.06, 0.054, 0.057, 0.066, 0.079, 0.089] if female else [0.046, 0.058, 0.067, 0.06, 0.064, 0.073, 0.088, 0.1]
    ld = [0.047, 0.06, 0.069, 0.062, 0.066, 0.076, 0.088, 0.097] if female else [0.052, 0.066, 0.076, 0.069, 0.073, 0.083, 0.096, 0.107]
    if spec["outfit"] == "blouse_trousers":
        lw = [0.052, 0.062, 0.07, 0.064, 0.07, 0.078, 0.088, 0.096]
        ld = [0.058, 0.07, 0.078, 0.072, 0.078, 0.086, 0.096, 0.104]
    for sx in (-1, 1):
        x0 = sx * (0.092 if female else 0.1)
        pts = [(x0 * 1.02, 0.16, -0.004), (x0 * 1.03, 0.3, -0.015), (x0 * 1.03, 0.44, -0.01), (x0, 0.56, 0.006), (x0 * 0.99, 0.72, 0.01), (x0 * 0.98, 0.87, 0.008)]
        add(loft("p_leg", pts, [lw[0], lw[1], lw[2], lw[4], lw[5], lw[7]], [ld[0], ld[1], ld[2], ld[4], ld[5], ld[7]], leg_m, seg=10, samples=3))

    # ---------------- lower garment: dress / skirt / hips ----------------
    if spec["outfit"] == "dress":
        hem = 0.46 if spec["name"] == "woman_cream_dress" else 0.5
        hem_w = 0.255 if spec["name"] == "woman_cream_dress" else 0.235
        levels = [(hem, hem_w + 0.02, 0.185, 0.03), (hem + 0.08, hem_w, 0.18, 0.026), (hem + 0.2, hem_w - 0.02, 0.165, 0.02), (0.76, 0.21, 0.15, 0.014), (0.86, 0.19, 0.132, 0.01), (0.94, 0.165, 0.115, 0.006), (1.0, 0.148, 0.104, 0.003)]
        add(pleated_mesh("p_dress_skirt", levels, top, seg=32))
    elif spec["outfit"] == "blouse_skirt":
        levels = [(0.58, 0.228, 0.17, 0.03), (0.66, 0.215, 0.16, 0.026), (0.76, 0.2, 0.148, 0.02), (0.86, 0.184, 0.132, 0.012), (0.94, 0.16, 0.115, 0.007), (1.0, 0.145, 0.104, 0.003)]
        add(pleated_mesh("p_skirt", levels, bottom, seg=32))
    else:
        w = 0.175 if not female else 0.168
        add(loft("p_hips", [(0, 0.8, 0.006), (0, 0.88, 0.006), (0, 0.96, 0.008), (0, 1.0, 0.008)], [w - 0.02, w, w - 0.005, 0.142], [0.105, 0.122, 0.112, 0.098], bottom, seg=10, samples=3))

    # ---------------- torso & jacket ----------------
    if spec["outfit"] in ("dress", "blouse_skirt"):
        tw = [0.136, 0.142, 0.154, 0.17, 0.18, 0.192, 0.095]
        td = [0.094, 0.1, 0.108, 0.128, 0.118, 0.104, 0.075]
    elif female:
        tw = [0.142, 0.148, 0.16, 0.174, 0.184, 0.198, 0.098]
        td = [0.098, 0.104, 0.112, 0.13, 0.12, 0.106, 0.076]
    else:
        tw = [0.16, 0.172, 0.19, 0.208, 0.218, 0.226, 0.105]
        td = [0.108, 0.116, 0.126, 0.14, 0.13, 0.116, 0.082]
    torso_pts = [(0, 0.985, 0.008), (0, 1.06, 0.012), (0, 1.14, 0.016), (0, 1.22, 0.02), (0, 1.3, 0.015), (0, 1.36, 0.006), (0, 1.412, -0.004)]
    add(loft("p_torso", torso_pts, tw, td, top, seg=10, samples=3))
    if spec["outfit"] == "suit":
        # shirt V, lapels, buttons, pocket square
        add(box("p_shirt_v", 0.12, 0.26, 0.04, 0, 1.3, 0.108, shirt_m, bevel=0.02, rx=-0.06))
        for sx in (-1, 1):
            add(tube("p_lapel", [(sx * 0.115, 1.385, 0.075), (sx * 0.075, 1.28, 0.126), (sx * 0.02, 1.12, 0.132)], [0.036, 0.048, 0.03], top, seg=8, samples=3))
        add(sphere("p_suit_btn", 0.013, 0.013, 0.008, 0.015, 1.12, 0.134, dark, segs=10, rings=6))
        add(sphere("p_suit_btn2", 0.013, 0.013, 0.008, 0.015, 1.04, 0.13, dark, segs=10, rings=6))
        add(box("p_pocket_sq", 0.055, 0.045, 0.012, -0.105, 1.29, 0.122, shirt_m, bevel=0.008, rz=0.15))
    elif spec["outfit"] == "casual":
        # open collar
        add(torus("p_collar", 0.062, 0.012, 0, 1.418, -0.004, shirt_m, seg_major=16, seg_minor=6, scale=(1.05, 0.9, 0.9)))
        add(tube("p_collar_l", [(-0.05, 1.42, 0.03), (-0.035, 1.395, 0.07), (-0.01, 1.38, 0.088)], [0.012, 0.014, 0.008], shirt_m, seg=6, samples=3))
        add(tube("p_collar_r", [(0.05, 1.42, 0.03), (0.035, 1.395, 0.07), (0.01, 1.38, 0.088)], [0.012, 0.014, 0.008], shirt_m, seg=6, samples=3))
        add(box("p_placket", 0.03, 0.22, 0.01, 0, 1.27, 0.121, shirt_m, bevel=0.005, rx=-0.06))
    elif spec["outfit"] == "blouse_trousers":
        add(torus("p_neckline", 0.06, 0.011, 0, 1.42, -0.004, top, seg_major=16, seg_minor=6, scale=(1.05, 0.9, 0.9)))
        add(tube("p_v_neck", [(0, 1.4, 0.07), (0, 1.34, 0.1), (0, 1.28, 0.112)], 0.008, skin, seg=6, samples=3))
    elif spec["outfit"] == "blouse_skirt":
        add(torus("p_neckline", 0.06, 0.011, 0, 1.42, -0.004, top, seg_major=16, seg_minor=6, scale=(1.05, 0.9, 0.9)))
        add(tube("p_v_neck", [(0, 1.4, 0.07), (0, 1.35, 0.098), (0, 1.3, 0.11)], 0.008, skin, seg=6, samples=3))
    else:
        # dress neckline
        add(torus("p_neckline", 0.06, 0.012, 0, 1.42, -0.004, top, seg_major=16, seg_minor=6, scale=(1.05, 0.9, 0.9)))
    # thin waist belt on some outfits
    if spec["outfit"] in ("dress", "blouse_skirt"):
        add(torus("p_waist_belt", 0.147, 0.008, 0, 1.025, 0.006, dark if spec["outfit"] == "dress" else bottom, seg_major=18, seg_minor=6, scale=(1.0, 1.0, 0.7)))

    # ---------------- arms & hands ----------------
    sh_x = 0.168 if female else 0.2
    long_sleeve = spec["outfit"] in ("suit", "casual") or spec["outfit"] == "blouse_trousers"
    arm_m = top if long_sleeve else skin

    def make_arm(sx, holding):
        if holding:
            pts = [(sx * sh_x, 1.35, 0.006), (sx * (sh_x + 0.04), 1.27, 0.03), (sx * (sh_x + 0.05), 1.14, 0.07), (sx * 0.15, 1.06, 0.16), (sx * 0.085, 1.045, 0.24), (sx * 0.06, 1.05, 0.285)]
        else:
            pts = [(sx * sh_x, 1.35, 0.006), (sx * (sh_x + 0.035), 1.26, 0.02), (sx * (sh_x + 0.04), 1.12, 0.04), (sx * (sh_x + 0.03), 0.99, 0.07), (sx * (sh_x + 0.02), 0.9, 0.1), (sx * (sh_x + 0.015), 0.855, 0.115)]
        wr = [0.05, 0.046, 0.038, 0.034, 0.028, 0.03]
        wd = [0.052, 0.048, 0.04, 0.036, 0.03, 0.032]
        if female:
            wr = [v * 0.9 for v in wr]
            wd = [v * 0.9 for v in wd]
        add(loft("p_arm", pts, wr, wd, arm_m, seg=10, samples=3))
        if not long_sleeve or spec["outfit"] == "casual":
            # short sleeve cap
            add(loft("p_sleeve", [pts[0], pts[1], ((pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2, (pts[1][2] + pts[2][2]) / 2)], [wr[0] + 0.016, wr[1] + 0.013, wr[2] + 0.008], [wd[0] + 0.017, wd[1] + 0.014, wd[2] + 0.009], top, seg=10, samples=3))
        hx, hy, hz = pts[-1]
        add(sphere("p_hand", 0.033 if not female else 0.029, 0.055 if not female else 0.048, 0.038 if not female else 0.033, hx, hy - 0.025, hz + 0.005, skin, segs=10, rings=7))
        if holding:
            add(cyl("p_cup", 0.04, 0.13, hx - sx * 0.01, hy + 0.06, hz + 0.035, cup_m, r2=0.046, seg=10, bevel=0.008))
            add(cyl("p_drink", 0.039, 0.02, hx - sx * 0.01, hy + 0.118, hz + 0.035, drink_m, seg=10))

    make_arm(-1, False)
    make_arm(1, spec["drink"])

    # ---------------- neck & head ----------------
    add(loft("p_neck", [(0, 1.395, -0.006), (0, 1.445, -0.004), (0, 1.495, 0.0)], [0.046, 0.042, 0.045] if female else [0.052, 0.048, 0.05], [0.05, 0.046, 0.049] if female else [0.056, 0.052, 0.054], skin, seg=10, samples=3))
    head = empty("p_head", 0, 1.492, -0.002, rx=0.06 + rng.uniform(-0.04, 0.06), ry=rng.uniform(-0.12, 0.12))
    hs = 0.95 if female else 1.02
    add(sphere("p_skull", 0.08 * hs, 0.102 * hs, 0.089 * hs, 0, 0.085, 0.002, skin, segs=14, rings=9, parent=head))
    add(sphere("p_face", 0.064 * hs, 0.079 * hs, 0.071 * hs, 0, 0.043, 0.027, skin, segs=10, rings=6, parent=head))
    add(sphere("p_jaw", 0.048 * hs, 0.045 * hs, 0.052 * hs, 0, 0.018, 0.042, skin, segs=10, rings=6, parent=head))
    add(loft("p_nose", [(0, 0.05, 0.094), (0, 0.075, 0.092), (0, 0.102, 0.076)], [0.009, 0.008, 0.006], [0.011, 0.01, 0.007], skin, seg=10, samples=3, parent=head))
    add(sphere("p_nose_tip", 0.011, 0.009, 0.012, 0, 0.046, 0.099, skin, segs=8, rings=6, parent=head))
    for sx in (-1, 1):
        add(sphere("p_ear", 0.014, 0.028, 0.02, sx * 0.078 * hs, 0.075, 0.0, skin, segs=8, rings=6, parent=head))
        add(tube("p_brow", [(sx * 0.016, 0.108, 0.085), (sx * 0.04, 0.114, 0.077), (sx * 0.06, 0.11, 0.062)], [0.0038, 0.0042, 0.0024], hair, seg=6, samples=3, parent=head))
        add(tube("p_lash", [(sx * 0.02, 0.084, 0.085), (sx * 0.038, 0.08, 0.081), (sx * 0.056, 0.083, 0.066)], [0.0022, 0.003, 0.0018], eye_m, seg=6, samples=3, parent=head))
    add(sphere("p_lip_u", 0.018 * hs, 0.006, 0.009, 0, 0.017, 0.089, lip, segs=10, rings=6, parent=head))
    add(sphere("p_lip_l", 0.016 * hs, 0.007, 0.009, 0, 0.007, 0.088, lip, segs=10, rings=6, parent=head))
    # hair styles
    style = spec["hair_style"]
    if style == "short":
        add(sphere("p_hair_top", 0.087, 0.08, 0.094, 0, 0.115, -0.018, hair, segs=14, rings=9, parent=head))
        add(sphere("p_hair_back", 0.075, 0.06, 0.05, 0, 0.07, -0.062, hair, segs=10, rings=6, parent=head))
        add(sphere("p_quiff", 0.058, 0.03, 0.05, 0.012, 0.175, 0.03, hair, segs=10, rings=6, parent=head))
        for sx in (-1, 1):
            add(sphere("p_sideburn", 0.015, 0.035, 0.03, sx * 0.076, 0.105, 0.01, hair, segs=10, rings=6, parent=head))
    else:
        add(sphere("p_hair_top", 0.09, 0.09, 0.1, 0, 0.108, -0.02, hair, segs=14, rings=9, parent=head))
        add(sphere("p_hair_part", 0.08, 0.04, 0.068, 0, 0.163, 0.014, hair, segs=10, rings=6, parent=head))
        if style == "long":
            add(sphere("p_hair_long", 0.088, 0.17, 0.058, 0, -0.01, -0.072, hair, segs=10, rings=6, parent=head))
            for sx in (-1, 1):
                add(tube("p_hair_front", [(sx * 0.052, 0.155, 0.045), (sx * 0.082, 0.105, -0.006), (sx * 0.072, 0.04, -0.055)], [0.02, 0.025, 0.02], hair, seg=8, samples=3, parent=head))
        elif style == "bun":
            add(sphere("p_hair_bun", 0.055, 0.055, 0.05, 0, 0.155, -0.098, hair, segs=10, rings=7, parent=head))
            add(sphere("p_hair_back", 0.078, 0.07, 0.052, 0, 0.065, -0.065, hair, segs=10, rings=6, parent=head))
        else:  # ponytail
            add(sphere("p_pony_knot", 0.034, 0.034, 0.03, 0, 0.15, -0.1, hair, segs=10, rings=6, parent=head))
            add(tube("p_ponytail", [(0, 0.15, -0.102), (0.006, 0.075, -0.15), (0.008, -0.02, -0.165), (0.004, -0.105, -0.148)], [0.028, 0.042, 0.04, 0.008], hair, seg=10, samples=3, parent=head))
            add(sphere("p_hair_back", 0.078, 0.068, 0.052, 0, 0.065, -0.062, hair, segs=10, rings=6, parent=head))
    return parts


def pleated_mesh(name, levels, m, seg=32):
    bm = bmesh.new()
    rings = []
    for (y, w, d, amp) in levels:
        ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            mod = 1.0 + amp * math.cos(8 * a)
            x = math.cos(a) * w * mod
            z = math.sin(a) * d * mod + 0.01
            ring.append(bm.verts.new((x, -z, y)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        a, b = rings[k], rings[k + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            bm.faces.new((a[i], a[i2], b[i2], b[i]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(m)
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def build():
    reset_scene()
    out = []
    for i, spec in enumerate(SPECS):
        parts = build_person(spec, 100 + i * 7)
        bpy.context.view_layer.update()
        for o in parts:
            bake(o)
        person = join_objs(parts, "person_" + spec["name"])
        k = spec["height"] / 1.68
        person.scale = (k, k, k)
        bake(person)
        # ensure parented head parts baked? join already baked world transforms into person space; bake again with scale
        out.append(person)
    export_glb("people.glb")
    return out


if __name__ == "__main__":
    out = build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        for i, o in enumerate(out):
            o.location.x += i * 0.75 - 2.25
        render_preview("people.png", cam=(0.2, 1.35, 5.2), target=(0.2, 0.95, 0), lens=44, res=(1400, 720))
