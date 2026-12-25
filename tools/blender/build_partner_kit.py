"""Builds pilots/shared/models/partner_kit.glb — truss banner, hoardings,
tall flags and A-frame signs used as partner ad spaces around the trailer.
Built in the same local coordinates as the old procedural `ads` group
(origin at PLACE_CX, front = +Z). Logo faces are unit anchor planes named
livery_banner / livery_board_l / livery_board_r / livery_flag_l / livery_flag_r /
livery_aframe_l / livery_aframe_r and get their material at runtime."""

import math
import os
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, empty, export_glb, join_objs, lathe, mat, plane, render_preview, reset_scene, rod, sphere, torus, tube)


def curved_flag_mesh(name, parent, fabric, bw=0.78, bh=1.95, x0=0.02, cy=2.35, cols=10, rows=12):
    """Slightly billowing fabric banner with front/back faces."""
    bm = bmesh.new()
    front = []
    back = []
    for j in range(rows + 1):
        v = j / rows
        y = cy - bh / 2 + v * bh
        rf = []
        rb = []
        for i in range(cols + 1):
            u = i / cols
            x = x0 + u * bw
            z = 0.055 * math.sin(math.pi * u) * (0.45 + 0.55 * v) + 0.012 * math.sin(2.4 * math.pi * u)
            # tiny flutter ripple along the height
            z += 0.01 * math.sin(2 * math.pi * v + u * 2.2)
            rf.append(bm.verts.new((x, -(z + 0.012), y)))
            rb.append(bm.verts.new((x, -(z - 0.012), y)))
        front.append(rf)
        back.append(rb)
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((front[j][i], front[j][i + 1], front[j + 1][i + 1], front[j + 1][i]))
            bm.faces.new((back[j][i], back[j + 1][i], back[j + 1][i + 1], back[j][i + 1]))
    # edge stitching (top, bottom, outer edge)
    for i in range(cols):
        bm.faces.new((front[rows][i], front[rows][i + 1], back[rows][i + 1], back[rows][i]))
        bm.faces.new((front[0][i + 1], front[0][i], back[0][i], back[0][i + 1]))
    for j in range(rows):
        bm.faces.new((front[j][cols], back[j][cols], back[j + 1][cols], front[j + 1][cols]))
        bm.faces.new((back[j][0], front[j][0], front[j + 1][0], back[j + 1][0]))
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(fabric)
    for poly in mesh.polygons:
        poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.parent = parent
    return obj


def build():
    reset_scene()
    steel = mat("frame_steel", "#1c2c25", 0.55, 0.4)
    steel_light = mat("frame_steel_light", "#33473d", 0.5, 0.42)
    black = mat("frame_black", "#0d1512", 0.35, 0.5)
    gold = mat("frame_gold", "#c9a24a", 0.85, 0.28)
    chrome = mat("frame_chrome", "#c8ccd6", 0.95, 0.17)
    rubber = mat("frame_rubber", "#121614", 0.0, 0.9)
    fabric_forest = mat("fabric_forest", "#132a22", 0.0, 0.86)
    fabric_cream = mat("fabric_cream", "#f5eddd", 0.0, 0.9)
    fabric_gold = mat("fabric_gold", "#c9a24a", 0.1, 0.82)
    fabric_dark = mat("fabric_dark", "#0f1f19", 0.0, 0.88)
    lamp_glow = mat("lamp_glow", "#ffe9c0", 0.0, 0.35, emission="#ffcf8a", emission_strength=3.0)
    anchor_m = mat("livery_placeholder", "#132a22", 0.1, 0.6)

    static = []

    def add(o):
        static.append(o)
        return o

    # ---------------- top banner truss ----------------
    bx, bz, BY, BW, BH = -0.15, -2.4, 5.5, 10.2, 1.14
    # two slim box-truss towers
    post_x = (-BW / 2 + 0.22, BW / 2 - 0.22)
    for px in post_x:
        wx = bx + px
        for ox in (-0.075, 0.075):
            for oz in (-0.075, 0.075):
                add(rod("truss_chord", (wx + ox, 0.12, bz + oz), (wx + ox, BY - BH / 2, bz + oz), 0.025, steel, seg=8))
        for i in range(12):
            t0 = i / 12.0
            t1 = (i + 0.5) / 12.0
            t2 = (i + 1) / 12.0
            y0 = 0.14 + t0 * (BY - BH / 2 - 0.16)
            y1 = 0.14 + t1 * (BY - BH / 2 - 0.16)
            y2 = 0.14 + t2 * (BY - BH / 2 - 0.16)
            s = -1 if i % 2 == 0 else 1
            add(rod("truss_lace", (wx - 0.075 * s, y0, bz - 0.075), (wx + 0.075 * s, y1, bz - 0.075), 0.014, steel_light, seg=6))
            add(rod("truss_lace", (wx + 0.075 * s, y1, bz - 0.075), (wx - 0.075 * s, y2, bz - 0.075), 0.014, steel_light, seg=6))
            add(rod("truss_lace", (wx - 0.075, y0, bz - 0.075 * s), (wx - 0.075, y1, bz + 0.075 * s), 0.014, steel_light, seg=6))
            add(rod("truss_lace", (wx - 0.075, y1, bz + 0.075 * s), (wx - 0.075, y2, bz - 0.075 * s), 0.014, steel_light, seg=6))
        # base plate + feet
        add(box("truss_base", 0.52, 0.06, 0.52, wx, 0.03, bz, steel, bevel=0.02))
        for fx in (-0.18, 0.18):
            add(box("truss_foot", 0.16, 0.035, 0.64, wx + fx, 0.018, bz, rubber, bevel=0.015))
        add(box("truss_collar", 0.26, 0.14, 0.26, wx, 0.12, bz, steel_light, bevel=0.025))
        add(sphere("truss_finial", 0.11, 0.11, 0.11, wx, BY + BH / 2 + 0.06, bz, gold, segs=16, rings=12))
        add(cyl("truss_finial_cap", 0.06, 0.08, wx, BY + BH / 2 - 0.02, bz, steel, seg=12))
    # top cross truss and banner frame
    add(rod("top_rail_a", (bx + post_x[0], BY - BH / 2 - 0.02, bz), (bx + post_x[1], BY - BH / 2 - 0.02, bz), 0.035, steel, seg=10))
    add(rod("top_rail_b", (bx + post_x[0], BY + BH / 2 + 0.02, bz), (bx + post_x[1], BY + BH / 2 + 0.02, bz), 0.03, steel, seg=10))
    for i in range(9):
        t0 = i / 8.0
        xa = bx + post_x[0] + t0 * (post_x[1] - post_x[0])
        xb = bx + post_x[0] + (i + 0.5) / 8.0 * (post_x[1] - post_x[0])
        if i < 8:
            add(rod("top_lace", (xa, BY - BH / 2 - 0.02, bz), (xb, BY + BH / 2 + 0.02, bz), 0.018, steel_light, seg=6))
            add(rod("top_lace", (xb, BY + BH / 2 + 0.02, bz), (bx + post_x[0] + (i + 1) / 8.0 * (post_x[1] - post_x[0]), BY - BH / 2 - 0.02, bz), 0.018, steel_light, seg=6))
    # banner body with gentle curvature
    add(box("banner_body", BW - 0.04, BH - 0.02, 0.07, bx, BY, bz + 0.02, fabric_forest, bevel=0.03))
    add(box("banner_frame_top", BW, 0.065, 0.12, bx, BY + BH / 2, bz + 0.02, steel, bevel=0.018))
    add(box("banner_frame_bottom", BW, 0.065, 0.12, bx, BY - BH / 2, bz + 0.02, steel, bevel=0.018))
    for sx in (-1, 1):
        add(box("banner_frame_side", 0.07, BH + 0.02, 0.12, bx + sx * (BW / 2 - 0.03), BY, bz + 0.02, steel, bevel=0.018))
        add(rod("banner_rigging", (bx + sx * (BW / 2 - 0.05), BY + BH / 2, bz), (bx + sx * (BW / 2 - 0.25), BY + BH / 2 + 0.38, bz), 0.012, chrome, seg=6))
    add(box("banner_trim_top", BW - 0.16, 0.045, 0.02, bx, BY + BH / 2 - 0.085, bz + 0.062, gold, bevel=0.008))
    add(box("banner_trim_bottom", BW - 0.16, 0.045, 0.02, bx, BY - BH / 2 + 0.085, bz + 0.062, gold, bevel=0.008))
    # banner spotlights
    for sx in (-3.4, -1.1, 1.1, 3.4):
        add(cyl("banner_spot", 0.055, 0.12, bx + sx, BY + BH / 2 + 0.16, bz + 0.16, steel, seg=12, rx=1.1))
        add(cyl("banner_spot_lens", 0.045, 0.02, bx + sx, BY + BH / 2 + 0.115, bz + 0.215, lamp_glow, seg=12, rx=1.1))
        add(rod("banner_spot_arm", (bx + sx, BY + BH / 2 + 0.02, bz + 0.06), (bx + sx, BY + BH / 2 + 0.16, bz + 0.12), 0.014, steel_light, seg=6))
    plane("livery_banner", 1.0, 1.0, bx, BY, bz + 0.063, anchor_m)

    # ---------------- hoardings ----------------
    def build_board(name, x, z, yaw, w, h, fabric, anchor_name):
        g = empty(name, x, 0, z, ry=yaw)
        cy = 0.74 + h / 2
        # printed fabric panel slightly inset in an aluminium frame
        add(box(name + "_panel", w, h, 0.055, 0, cy, 0, fabric, bevel=0.018, parent=g))
        # outer frame
        add(box(name + "_frame_top", w + 0.09, 0.065, 0.11, 0, cy + h / 2 + 0.02, 0, steel, bevel=0.02, parent=g))
        add(box(name + "_frame_bot", w + 0.09, 0.065, 0.11, 0, cy - h / 2 - 0.02, 0, steel, bevel=0.02, parent=g))
        for sx in (-1, 1):
            add(box(name + "_frame_side", 0.065, h + 0.06, 0.11, sx * (w / 2 + 0.02), cy, 0, steel, bevel=0.02, parent=g))
            # corner gussets
            add(box(name + "_gusset", 0.1, 0.1, 0.04, sx * (w / 2 - 0.12), cy + h / 2 - 0.12, -0.065, steel_light, bevel=0.015, parent=g))
            add(box(name + "_gusset", 0.1, 0.1, 0.04, sx * (w / 2 - 0.12), cy - h / 2 + 0.12, -0.065, steel_light, bevel=0.015, parent=g))
        # gold hairline inner trims
        trim_mat = gold if fabric is not fabric_cream else gold
        add(box(name + "_trim_top", w - 0.1, 0.032, 0.02, 0, cy + h / 2 - 0.075, 0.042, trim_mat, bevel=0.006, parent=g))
        add(box(name + "_trim_bot", w - 0.1, 0.032, 0.02, 0, cy - h / 2 + 0.075, 0.042, trim_mat, bevel=0.006, parent=g))
        # rear frame + legs + braces
        for lx in (-w * 0.31, w * 0.31):
            add(box(name + "_leg", 0.075, 0.82, 0.075, lx, 0.41, -0.06, steel, bevel=0.015, parent=g))
            add(rod(name + "_brace", (lx, 0.2, -0.06), (lx * 0.45, cy - h / 2 - 0.06, -0.08), 0.022, steel_light, seg=8, parent=g))
            add(box(name + "_foot", 0.16, 0.045, 0.56, lx, 0.022, -0.06, rubber, bevel=0.02, parent=g))
            add(box(name + "_foot_bolt", 0.07, 0.03, 0.07, lx, 0.055, -0.06, chrome, bevel=0.01, parent=g))
        add(box(name + "_crossbar", w * 0.74, 0.06, 0.06, 0, 0.42, -0.06, steel, bevel=0.015, parent=g))
        # gooseneck spotlights on top
        for sx in (-w * 0.28, w * 0.28):
            p0 = (sx, cy + h / 2 + 0.04, 0.0)
            p1 = (sx, cy + h / 2 + 0.26, 0.1)
            p2 = (sx, cy + h / 2 + 0.24, 0.24)
            add(tube(name + "_lamp_arm", [p0, p1, p2], 0.016, steel_light, seg=8, samples=4, parent=g))
            add(cyl(name + "_lamp_head", 0.058, 0.13, sx, cy + h / 2 + 0.2, 0.27, steel, seg=12, rx=1.15, parent=g))
            add(cyl(name + "_lamp_lens", 0.046, 0.02, sx, cy + h / 2 + 0.15, 0.3, lamp_glow, seg=12, rx=1.15, parent=g))
        plane(anchor_name, 1.0, 1.0, 0, cy, 0.031, anchor_m, parent=g)
        return g

    build_board("board_left", -4.25, 1.6, 0.5, 2.5, 1.5, fabric_forest, "livery_board_l")
    build_board("board_right", 4.05, 1.5, -0.12, 2.45, 1.5, fabric_cream, "livery_board_r")

    # ---------------- tall flags (pancartas) ----------------
    def build_flag(name, x, z, yaw, fabric, anchor_name):
        g = empty(name, x, 0, z, ry=yaw)
        # weighted round base, telescopic pole
        add(cyl(name + "_base", 0.24, 0.05, 0, 0.025, 0, steel, seg=20, bevel=0.018, parent=g))
        add(cyl(name + "_base_top", 0.15, 0.035, 0, 0.065, 0, rubber, seg=16, parent=g))
        add(cyl(name + "_pole", 0.04, 1.55, 0, 0.82, 0, steel, seg=14, parent=g))
        add(cyl(name + "_pole_top", 0.028, 2.02, 0, 2.03, 0, steel_light, seg=12, parent=g))
        add(cyl(name + "_pole_collar", 0.055, 0.06, 0, 1.58, 0, gold, seg=14, bevel=0.012, parent=g))
        add(sphere(name + "_finial", 0.075, 0.075, 0.075, 0, 3.08, 0, gold, segs=14, rings=10, parent=g))
        # curved fabric banner panel (billowing gently in the wind)
        bw, bh = 0.78, 1.95
        cy = 2.35
        add(curved_flag_mesh(name + "_panel", g, fabric, bw, bh, 0.02, cy))
        # top/bottom sleeves & trims
        add(box(name + "_sleeve_top", bw + 0.05, 0.05, 0.075, 0.41, cy + bh / 2 - 0.02, 0.03, gold, bevel=0.014, parent=g))
        add(box(name + "_sleeve_bot", bw + 0.05, 0.05, 0.075, 0.41, cy - bh / 2 + 0.02, 0.03, gold, bevel=0.014, parent=g))
        add(rod(name + "_arm_top", (0.01, cy + bh / 2 - 0.02, 0.02), (0.81, cy + bh / 2 - 0.02, 0.0), 0.016, chrome, seg=8, parent=g))
        add(rod(name + "_arm_bot", (0.01, cy - bh / 2 + 0.02, 0.02), (0.81, cy - bh / 2 + 0.02, 0.0), 0.016, chrome, seg=8, parent=g))
        plane(anchor_name, 1.0, 1.0, 0.42, cy, 0.095, anchor_m, parent=g)
        return g

    build_flag("flag_left", -6.35, 0.2, 0.4, fabric_forest, "livery_flag_l")
    build_flag("flag_right", 5.55, 0.35, -0.15, fabric_gold, "livery_flag_r")

    # ---------------- A-frame signs ----------------
    def build_aframe(name, x, z, yaw, anchor_name):
        g = empty(name, x, 0, z, ry=yaw)
        # front panel (tilted back) and back panel (tilted forward)
        add(box(name + "_front", 0.7, 0.96, 0.045, 0, 0.5, 0.14, fabric_cream, bevel=0.025, rx=-0.24, parent=g))
        add(box(name + "_back", 0.7, 0.96, 0.045, 0, 0.5, -0.14, fabric_forest, bevel=0.025, rx=0.24, parent=g))
        add(box(name + "_front_frame_t", 0.74, 0.05, 0.06, 0, 0.5 + 0.46, 0.14, steel, bevel=0.015, rx=-0.24, parent=g))
        add(box(name + "_front_frame_b", 0.74, 0.05, 0.06, 0, 0.5 - 0.46, 0.14, steel, bevel=0.015, rx=-0.24, parent=g))
        add(box(name + "_hinge", 0.74, 0.07, 0.13, 0, 0.955, 0.0, steel, bevel=0.02, parent=g))
        add(tube(name + "_handle", [(-0.1, 0.99, 0), (0, 1.05, 0), (0.1, 0.99, 0)], 0.018, rubber, seg=8, samples=4, parent=g))
        for sx in (-1, 1):
            add(box(name + "_foot", 0.08, 0.03, 0.34, sx * 0.3, 0.015, 0.17, rubber, bevel=0.012, rx=-0.24, parent=g))
            add(box(name + "_foot", 0.08, 0.03, 0.34, sx * 0.3, 0.015, -0.17, rubber, bevel=0.012, rx=0.24, parent=g))
        plane(anchor_name, 1.0, 1.0, 0, 0.532, 0.176, anchor_m, rx=-0.24, parent=g)
        return g

    build_aframe("aframe_left", -4.2, 4.55, 0.3, "livery_aframe_l")
    build_aframe("aframe_right", 2.78, 4.5, -0.22, "livery_aframe_r")

    # ---------------- finalise ----------------
    anchors = {o.name for o in bpy.context.scene.objects if o.name.startswith("livery_")}
    for o in list(static):
        if o.name in anchors:
            continue
        bake(o)
    to_join = [o for o in static if o.name not in anchors]
    join_objs(to_join, "partner_kit_body")
    export_glb("partner_kit.glb")


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("partner_kit.png", cam=(2.5, 4.2, 12.5), target=(-0.6, 2.4, 0.8), lens=36, res=(1300, 860))
