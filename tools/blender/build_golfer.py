"""Builds pilots/shared/models/golfer_girl.glb — the female host golfer
standing over the ball on the hitting mat in the Escenarios showcase."""

import math
import os
import sys

import bmesh
import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, empty, export_glb, ico, join_objs, lathe, loft, mat, render_preview, reset_scene, rod, sphere, torus, tube)


def pleated_skirt(name, levels, m, seg=24, parent=None):
    """levels = [(y, width, depth, pleat_amp), ...] bottom to top."""
    bm = bmesh.new()
    rings = []
    for (y, w, d, amp) in levels:
        ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            mod = 1.0 + amp * math.cos(8 * a)
            x = math.cos(a) * w * mod
            z = math.sin(a) * d * mod + 0.012
            ring.append(bm.verts.new((x, -z, y)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        a, b = rings[k], rings[k + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            bm.faces.new((a[i], a[i2], b[i2], b[i]))
    # hem inner rim to give some thickness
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
    if parent is not None:
        obj.parent = parent
    return obj


def build():
    reset_scene()
    skin = mat("skin", "#d49c79", 0.0, 0.62)
    skin_dark = mat("skin_dark", "#b97f5f", 0.0, 0.68)
    lip = mat("lip", "#b06a5a", 0.0, 0.55)
    polo = mat("polo", "#f2e7d2", 0.0, 0.82)
    polo_shade = mat("polo_shade", "#e6d8be", 0.0, 0.85)
    forest = mat("forest", "#1c3b2d", 0.05, 0.82)
    forest_dark = mat("forest_dark", "#132a22", 0.05, 0.8)
    gold = mat("gold", "#c9a24a", 0.85, 0.3)
    hair = mat("hair", "#3d2a1d", 0.0, 0.72)
    hair_hi = mat("hair_hi", "#553a26", 0.0, 0.7)
    shoe = mat("shoe", "#f4efe3", 0.0, 0.55)
    sole = mat("sole", "#c9c2b3", 0.0, 0.75)
    dark_sole = mat("dark_sole", "#3b3a35", 0.0, 0.85)
    chrome = mat("chrome", "#c8ccd6", 0.95, 0.16)
    rubber = mat("rubber", "#151917", 0.0, 0.7)
    ball_m = mat("ball", "#fffaf0", 0.0, 0.35)
    glove = mat("glove", "#f7f1e3", 0.0, 0.7)
    visor_m = mat("visor", "#132a22", 0.05, 0.78)
    visor_under = mat("visor_under", "#1e3a2f", 0.05, 0.8)
    eye_m = mat("eye", "#2c1f18", 0.0, 0.5)

    parts = []

    def add(o):
        parts.append(o)
        return o

    # ---------------- shoes & socks ----------------
    def make_shoe(sx, yaw):
        g = empty("shoe_group", sx * 0.105, 0, 0.015 + (0.01 if sx > 0 else 0.0), ry=yaw)
        # sole layers
        add(box("shoe_outsole", 0.098, 0.022, 0.275, 0, 0.014, 0.035, dark_sole, bevel=0.03, parent=g))
        add(box("shoe_midsole", 0.102, 0.022, 0.278, 0, 0.033, 0.035, sole, bevel=0.03, parent=g))
        # upper sculpted from overlapping smooth volumes
        add(loft("shoe_upper", [(0, 0.04, -0.095), (0, 0.085, -0.06), (0, 0.09, -0.005), (0, 0.075, 0.055), (0, 0.06, 0.11), (0, 0.048, 0.15)], [0.035, 0.049, 0.052, 0.05, 0.046, 0.038], [0.04, 0.055, 0.06, 0.06, 0.05, 0.035], shoe, seg=8, samples=4, parent=g))
        add(box("shoe_heel", 0.07, 0.075, 0.022, 0, 0.1, -0.105, polo, bevel=0.02, parent=g))
        add(box("shoe_tongue", 0.055, 0.026, 0.12, 0, 0.112, -0.005, polo, bevel=0.022, rx=-0.42, parent=g))
        for k in range(3):
            add(box("shoe_lace", 0.058, 0.008, 0.014, 0, 0.128 - k * 0.011, -0.015 + k * 0.032, polo_shade, bevel=0.005, rx=-0.35, parent=g))
        add(box("shoe_heel_tab", 0.03, 0.042, 0.012, 0, 0.135, -0.113, gold, bevel=0.008, parent=g))
        # sock
        add(loft("sock", [(sx * 0.105, 0.11, -0.01), (sx * 0.105, 0.145, -0.008), (sx * 0.105, 0.18, -0.008)], [0.044, 0.046, 0.049], [0.052, 0.054, 0.056], polo, seg=8, samples=3, parent=None))
        return g

    make_shoe(-1, -0.12)
    make_shoe(1, 0.1)

    # ---------------- legs ----------------
    leg_l_pts = [(-0.102, 0.17, 0.0), (-0.103, 0.27, -0.01), (-0.104, 0.37, -0.016), (-0.102, 0.46, -0.004), (-0.098, 0.505, 0.006), (-0.095, 0.58, 0.012), (-0.092, 0.70, 0.014), (-0.09, 0.86, 0.012)]
    leg_w = [0.043, 0.051, 0.061, 0.055, 0.058, 0.067, 0.08, 0.089]
    leg_d = [0.05, 0.06, 0.071, 0.063, 0.067, 0.077, 0.089, 0.096]
    add(loft("leg_l", leg_l_pts, leg_w, leg_d, skin, seg=8, samples=4))
    leg_r_pts = [(0.107, 0.17, -0.006), (0.108, 0.27, -0.02), (0.11, 0.37, -0.027), (0.11, 0.46, -0.014), (0.108, 0.505, 0.01), (0.103, 0.58, 0.02), (0.097, 0.70, 0.018), (0.092, 0.86, 0.012)]
    add(loft("leg_r", leg_r_pts, leg_w, [0.05, 0.06, 0.07, 0.063, 0.067, 0.077, 0.089, 0.095], skin, seg=8, samples=4))
    # subtle knee caps
    add(sphere("knee_l", 0.046, 0.052, 0.05, -0.098, 0.5, 0.015, skin, segs=10, rings=7))
    add(sphere("knee_r", 0.046, 0.052, 0.05, 0.108, 0.5, 0.018, skin, segs=10, rings=7))

    # ---------------- skort ----------------
    skirt_levels = [
        (0.655, 0.256, 0.196, 0.028),
        (0.70, 0.246, 0.186, 0.026),
        (0.76, 0.232, 0.172, 0.021),
        (0.83, 0.216, 0.156, 0.016),
        (0.9, 0.196, 0.14, 0.011),
        (0.96, 0.17, 0.122, 0.006),
        (1.0, 0.152, 0.108, 0.003),
        (1.045, 0.146, 0.103, 0.0),
    ]
    add(pleated_skirt("skort", skirt_levels, forest, seg=40))
    # waistband piping
    add(torus("waist_pipe", 0.146, 0.007, 0, 1.038, 0, gold, seg_major=24, seg_minor=6, scale=(1.0, 1.0, 0.7)))
    # small side zip pull
    add(box("zip_pull", 0.012, 0.03, 0.008, 0.143, 0.985, 0.03, gold, bevel=0.004, ry=0.35))

    # ---------------- torso: cream polo ----------------
    torso_pts = [(0, 0.995, 0.008), (0, 1.06, 0.012), (0, 1.14, 0.016), (0, 1.22, 0.022), (0, 1.3, 0.016), (0, 1.36, 0.006), (0, 1.412, -0.004)]
    torso_w = [0.138, 0.145, 0.157, 0.172, 0.184, 0.2, 0.098]
    torso_d = [0.096, 0.102, 0.11, 0.132, 0.122, 0.108, 0.076]
    add(loft("polo_body", torso_pts, torso_w, torso_d, polo, seg=8, samples=4))
    # polo placket & buttons
    add(box("placket", 0.032, 0.15, 0.012, 0, 1.33, 0.128, polo_shade, bevel=0.006, rx=-0.06))
    add(sphere("button_a", 0.008, 0.008, 0.006, 0, 1.375, 0.136, gold, segs=8, rings=6))
    add(sphere("button_b", 0.008, 0.008, 0.006, 0, 1.325, 0.139, gold, segs=8, rings=6))
    # collar: forest ring + two folded tips
    add(torus("collar_ring", 0.063, 0.011, 0, 1.424, -0.006, forest, seg_major=12, seg_minor=6, scale=(1.06, 0.92, 0.95)))
    add(tube("collar_tip_l", [(-0.056, 1.43, 0.022), (-0.043, 1.407, 0.06), (-0.012, 1.393, 0.081)], [0.011, 0.014, 0.009], forest, seg=8, samples=4))
    add(tube("collar_tip_r", [(0.056, 1.43, 0.022), (0.043, 1.407, 0.06), (0.012, 1.393, 0.081)], [0.011, 0.014, 0.009], forest, seg=8, samples=4))
    # shoulder seam hints
    for sx in (-1, 1):
        add(tube("shoulder_seam", [(sx * 0.09, 1.4, -0.01), (sx * 0.145, 1.378, -0.004), (sx * 0.185, 1.352, 0.004)], 0.004, polo_shade, seg=6, samples=4))

    # ---------------- neck & head ----------------
    add(loft("neck", [(0, 1.395, -0.006), (0, 1.445, -0.004), (0, 1.495, 0.0)], [0.048, 0.043, 0.046], [0.052, 0.047, 0.05], skin, seg=8, samples=4))
    head = empty("head_group", 0, 1.492, -0.002, rx=0.16)
    # skull + face (smooth blended volumes)
    add(sphere("skull", 0.08, 0.102, 0.089, 0, 0.085, 0.002, skin, segs=8, rings=6, parent=head))
    add(sphere("face", 0.064, 0.079, 0.071, 0, 0.043, 0.027, skin, segs=10, rings=7, parent=head))
    add(sphere("jaw", 0.048, 0.045, 0.052, 0, 0.018, 0.042, skin, segs=8, rings=6, parent=head))
    # ears + earrings
    for sx in (-1, 1):
        add(sphere("ear", 0.014, 0.029, 0.021, sx * 0.079, 0.075, 0.0, skin, segs=8, rings=6, parent=head))
        add(sphere("earring", 0.0075, 0.0075, 0.0075, sx * 0.083, 0.045, 0.004, gold, segs=8, rings=6, parent=head))
    # nose
    add(loft("nose_bridge", [(0, 0.05, 0.094), (0, 0.075, 0.092), (0, 0.102, 0.076)], [0.009, 0.008, 0.006], [0.011, 0.01, 0.007], skin, seg=8, samples=4, parent=head))
    add(sphere("nose_tip", 0.0105, 0.009, 0.0115, 0, 0.047, 0.097, skin, segs=8, rings=6, parent=head))
    # lips
    add(sphere("lip_upper", 0.019, 0.006, 0.01, 0, 0.017, 0.089, lip, segs=8, rings=6, parent=head))
    add(sphere("lip_lower", 0.017, 0.007, 0.01, 0, 0.007, 0.088, lip, segs=8, rings=6, parent=head))
    # brows & lowered lashes
    for sx in (-1, 1):
        add(tube("brow", [(sx * 0.016, 0.108, 0.086), (sx * 0.04, 0.116, 0.078), (sx * 0.062, 0.112, 0.062)], [0.004, 0.0045, 0.0025], hair, seg=6, samples=4, parent=head))
        add(tube("lash", [(sx * 0.018, 0.082, 0.086), (sx * 0.037, 0.078, 0.082), (sx * 0.057, 0.082, 0.066)], [0.0025, 0.0035, 0.002], eye_m, seg=6, samples=4, parent=head))
    # hair: swept back cap, sides, back, ponytail
    add(sphere("hair_top", 0.091, 0.088, 0.1, 0, 0.106, -0.02, hair, segs=8, rings=6, parent=head))
    add(sphere("hair_front", 0.083, 0.042, 0.07, 0, 0.172, 0.014, hair, segs=14, rings=9, parent=head))
    add(sphere("hair_back", 0.074, 0.086, 0.058, 0, 0.038, -0.066, hair, segs=14, rings=9, parent=head))
    for sx in (-1, 1):
        add(sphere("hair_side", 0.024, 0.07, 0.044, sx * 0.073, 0.062, -0.034, hair, segs=10, rings=7, parent=head))
        add(tube("hair_tuck", [(sx * 0.058, 0.16, 0.036), (sx * 0.082, 0.115, -0.006), (sx * 0.07, 0.06, -0.05)], [0.016, 0.02, 0.014], hair_hi, seg=8, samples=4, parent=head))
    # ponytail
    add(sphere("pony_knot", 0.036, 0.036, 0.032, 0, 0.145, -0.102, hair, segs=10, rings=7, parent=head))
    add(tube("ponytail", [(0, 0.145, -0.104), (0.008, 0.075, -0.155), (0.012, -0.02, -0.175), (0.006, -0.115, -0.158), (0.0, -0.18, -0.128)], [0.032, 0.047, 0.045, 0.032, 0.009], hair, seg=8, samples=4, parent=head))
    add(tube("pony_strand_a", [(0.02, 0.145, -0.106), (0.035, 0.07, -0.16), (0.04, -0.02, -0.175), (0.028, -0.1, -0.16)], [0.012, 0.018, 0.018, 0.006], hair_hi, seg=8, samples=4, parent=head))
    add(tube("pony_strand_b", [(-0.018, 0.145, -0.106), (-0.032, 0.08, -0.162), (-0.034, -0.015, -0.172), (-0.022, -0.095, -0.16)], [0.01, 0.016, 0.016, 0.005], hair_hi, seg=8, samples=4, parent=head))
    add(torus("pony_tie", 0.03, 0.009, 0, 0.137, -0.112, gold, seg_major=12, seg_minor=6, parent=head, rx=0.6))
    # visor: band + curved brim
    add(torus("visor_band", 0.088, 0.019, 0, 0.135, -0.004, visor_m, seg_major=20, seg_minor=6, scale=(1.02, 0.95, 1.07), parent=head))
    add(sphere("visor_brim", 0.118, 0.013, 0.105, 0, 0.132, 0.1, visor_under, segs=16, rings=8, rx_rot=0.14, parent=head))
    add(sphere("visor_brim_top", 0.113, 0.011, 0.098, 0, 0.139, 0.099, visor_m, segs=16, rings=8, rx_rot=0.14, parent=head))
    add(sphere("visor_pin", 0.01, 0.01, 0.006, 0, 0.142, 0.092, gold, segs=8, rings=6, parent=head))

    # ---------------- arms & hands ----------------
    def make_arm(name, pts, hand_pos, hand_quat_roll, glove_hand):
        add(loft(name + "_skin", pts, [0.05, 0.048, 0.039, 0.038, 0.032, 0.026], [0.052, 0.05, 0.041, 0.041, 0.034, 0.027], skin, seg=8, samples=4))
        # short sleeve covers shoulder to just above the elbow
        sl_pts = [pts[0], pts[1], pts[2]]
        add(loft(name + "_sleeve", sl_pts, [0.056, 0.054, 0.048], [0.057, 0.055, 0.049], polo, seg=8, samples=4))
        # forest cuff at sleeve end
        cuff_p = sl_pts[-1]
        add(loft(name + "_cuff", [cuff_p, (cuff_p[0] + (pts[3][0] - cuff_p[0]) * 0.12, cuff_p[1] + (pts[3][1] - cuff_p[1]) * 0.12, cuff_p[2] + (pts[3][2] - cuff_p[2]) * 0.12)], [0.051, 0.051], [0.052, 0.052], forest, seg=8, samples=3))
        # hand gripping the club (plus subtle finger hints)
        hm = glove if glove_hand else skin
        hx, hy, hz = hand_pos
        add(sphere(name + "_hand", 0.032, 0.06, 0.038, hx, hy, hz, hm, segs=8, rings=6, rz_rot=hand_quat_roll))
        for k in range(2):
            add(sphere(name + "_finger", 0.014, 0.017, 0.032, hx - 0.03, hy - 0.022 + k * 0.036, hz + 0.02, hm, segs=8, rings=6))
        add(sphere(name + "_thumb", 0.015, 0.032, 0.02, hx + 0.02, hy + 0.012, hz + 0.026, hm, segs=8, rings=6, rx_rot=-0.5))

    # negative X arm reaches across to the upper grip; positive X arm holds the lower grip
    arm_l_pts = [(-0.155, 1.33, 0.006), (-0.202, 1.27, 0.028), (-0.218, 1.155, 0.085), (-0.168, 1.095, 0.18), (-0.07, 1.085, 0.265), (0.018, 1.098, 0.303)]
    arm_r_pts = [(0.155, 1.33, 0.006), (0.202, 1.27, 0.028), (0.218, 1.145, 0.075), (0.176, 1.07, 0.16), (0.092, 1.012, 0.245), (0.042, 1.004, 0.302)]
    add(sphere("shoulder_l", 0.062, 0.058, 0.058, -0.16, 1.337, 0.005, polo, segs=8, rings=6))
    add(sphere("shoulder_r", 0.062, 0.058, 0.058, 0.16, 1.337, 0.005, polo, segs=8, rings=6))
    make_arm("arm_l", arm_l_pts, (0.02, 1.096, 0.305), 0.18, True)
    make_arm("arm_r", arm_r_pts, (0.04, 1.002, 0.304), 0.14, False)
    # glove cuff
    add(torus("glove_cuff", 0.03, 0.008, -0.022, 1.088, 0.285, glove, seg_major=12, seg_minor=6, rx=1.1))
    # thin gold bracelet on right wrist
    add(torus("bracelet", 0.029, 0.005, 0.075, 1.02, 0.255, gold, seg_major=12, seg_minor=6, rx=1.2))

    # ---------------- club & ball ----------------
    head_c = (0.128, 0.052, 0.382)
    grip_top = (0.02, 1.14, 0.298)
    hosel_top = (0.134, 0.085, 0.37)
    add(rod("club_shaft", hosel_top, grip_top, 0.0075, chrome, seg=8))
    add(rod("club_grip", (0.046, 1.014, 0.315), (0.016, 1.143, 0.297), 0.0155, rubber, seg=8, bevel=0.004))
    add(sphere("club_butt", 0.019, 0.011, 0.019, 0.016, 1.146, 0.297, rubber, segs=8, rings=6))
    # putter-style mallet head with chrome body and dark face insert
    add(box("club_head", 0.115, 0.052, 0.042, head_c[0], head_c[1], head_c[2], chrome, bevel=0.02, ry=0.12))
    add(box("club_face", 0.105, 0.036, 0.01, head_c[0] + 0.004, head_c[1], head_c[2] + 0.021, dark_sole, bevel=0.008, ry=0.12))
    add(box("club_sole", 0.1, 0.012, 0.04, head_c[0], 0.027, head_c[2], gold, bevel=0.01, ry=0.12))
    add(sphere("club_hosel", 0.016, 0.024, 0.016, 0.134, 0.078, 0.37, chrome, segs=8, rings=6))
    # ball slightly in front of the face
    add(sphere("ball", 0.0425, 0.0425, 0.0425, 0.166, 0.0425, 0.405, ball_m, segs=14, rings=9))

    # ---------------- finalise ----------------
    bpy.context.view_layer.update()
    for o in parts:
        bake(o)
    girl = join_objs(parts, "golfer_girl")
    export_glb("golfer_girl.glb")
    return girl


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("golfer_front.png", cam=(0.35, 1.0, 2.6), target=(0.02, 0.92, 0.06), lens=55, res=(900, 1200), ground=True)
        render_preview("golfer_3q.png", cam=(1.4, 1.15, 2.2), target=(0.02, 0.92, 0.08), lens=55, res=(1000, 1100), ground=True)
        render_preview("golfer_head.png", cam=(0.45, 1.58, 1.05), target=(0.0, 1.56, 0.05), lens=70, res=(1000, 900), ground=False)
        render_preview("golfer_back.png", cam=(-0.8, 1.1, -2.4), target=(0.02, 0.92, 0.05), lens=55, res=(900, 1100), ground=True)
