"""Builds pilots/shared/models/venue_estate.glb — the manor house and clipped
hedges for the celebrations garden (set-local coords)."""

import math
import os
import random
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, empty, export_glb, ico, join_objs, lathe, mat, render_preview, reset_scene, rod, sphere, torus, tube)


def prism_x(name, w, profile_zy, cx, cy, cz, m, bevel=0.0):
    """Extrude a convex (z,y) polygon profile along X, centred at cx."""
    bm = bmesh.new()
    x0, x1 = cx - w / 2, cx + w / 2
    left = [bm.verts.new((x0, -(cz + z), cy + y)) for (z, y) in profile_zy]
    right = [bm.verts.new((x1, -(cz + z), cy + y)) for (z, y) in profile_zy]
    n = len(profile_zy)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((left[i], left[j], right[j], right[i]))
    bm.faces.new(list(reversed(left)))
    bm.faces.new(right)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, profile=0.5, affect="EDGES")
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(m)
    for p in mesh.polygons:
        p.use_smooth = False
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def hedge(name, cx, cy, cz, w, h, d, m, seed=1):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts)
    bmesh.ops.subdivide_edges(bm, edges=list(bm.edges), cuts=3, use_grid_fill=True)
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(0.22, h * 0.3), segments=2, profile=0.5, affect="EDGES")
    rng = random.Random(seed)
    for v in bm.verts:
        if v.co.z > -h * 0.38:
            v.co.x += (rng.random() - 0.5) * 0.07
            v.co.y += (rng.random() - 0.5) * 0.07
            v.co.z += (rng.random() - 0.5) * 0.04
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(m)
    for p in mesh.polygons:
        p.use_smooth = True
    mesh.set_sharp_from_angle(angle=math.radians(50))
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = (cx, -cz, cy)
    return obj


def build():
    reset_scene()
    stone = mat("estate_stone", "#d8c4a6", 0.0, 0.9)
    stone_dark = mat("estate_stone_dark", "#b39c7c", 0.0, 0.92)
    stone_trim = mat("estate_stone_trim", "#eadcc4", 0.0, 0.85)
    slate = mat("estate_slate", "#343831", 0.05, 0.78)
    slate_hi = mat("estate_slate_hi", "#454a41", 0.05, 0.74)
    glass_lit = mat("estate_glass_lit", "#ffdda2", 0.0, 0.4, emission="#ffc97e", emission_strength=2.4)
    glass_dim = mat("estate_glass_dim", "#d8a76b", 0.0, 0.45, emission="#e0a766", emission_strength=1.1)
    glass_dark = mat("estate_glass_dark", "#2d3a36", 0.3, 0.25)
    frame = mat("estate_frame", "#f2e7d4", 0.0, 0.75)
    door_m = mat("estate_door", "#173027", 0.1, 0.6)
    iron = mat("estate_iron", "#1a2620", 0.5, 0.48)
    gold = mat("estate_gold", "#c9a24a", 0.85, 0.3)
    chimney_stone = mat("estate_chimney", "#c9b493", 0.0, 0.92)
    hedge_m = mat("estate_hedge", "#24432f", 0.0, 0.95)
    hedge_hi = mat("estate_hedge_hi", "#2e5239", 0.0, 0.92)

    objs = []

    def add(o):
        objs.append(o)
        return o

    HX, HZ = -6.0, -14.8
    W, D = 11.4, 3.4
    H = 5.2
    zf = HZ + D / 2  # front facade plane
    # plinth
    add(box("plinth", W + 0.3, 0.55, D + 0.3, HX, 0.275, HZ, stone_dark, bevel=0.04))
    # main body
    add(box("body", W, H - 0.5, D, HX, 0.5 + (H - 0.5) / 2, HZ, stone, bevel=0.05))
    # corner quoins
    for sx in (-1, 1):
        for k in range(9):
            qw = 0.34 if k % 2 == 0 else 0.24
            add(box("quoin", qw, 0.48, 0.08, HX + sx * (W / 2 - qw / 2 + 0.02), 0.72 + k * 0.49, zf + 0.02, stone_trim, bevel=0.025))
    # string course + main cornice
    add(box("course_mid", W + 0.1, 0.14, 0.16, HX, 3.18, zf + 0.04, stone_trim, bevel=0.03))
    add(box("cornice_a", W + 0.26, 0.2, D + 0.26, HX, H + 0.04, HZ, stone_trim, bevel=0.04))
    add(box("cornice_b", W + 0.42, 0.15, D + 0.42, HX, H + 0.2, HZ, stone_trim, bevel=0.04))
    # pilasters between bays
    for px in (-4.55, -2.25, 0.25, 2.45, 4.55):
        add(box("pilaster", 0.26, H - 0.9, 0.1, HX + px, 0.5 + (H - 0.9) / 2, zf + 0.025, stone_trim, bevel=0.025))
    # central pavilion
    PW = 4.4
    PH = 6.4
    add(box("pavilion", PW, PH - 0.4, 0.55, HX, 0.5 + (PH - 0.4) / 2, zf + 0.1, stone, bevel=0.04))
    add(box("pavilion_cornice", PW + 0.24, 0.2, 0.72, HX, PH + 0.1, zf + 0.12, stone_trim, bevel=0.04))
    # pavilion pediment (triangular gable facing +Z)
    bm = bmesh.new()
    pts = [(-PW / 2 - 0.1, 0), (PW / 2 + 0.1, 0), (0, 1.15)]
    yfront = -(zf + 0.5)
    yback = -(zf + 0.12)
    fr = [bm.verts.new((HX + px, yfront, PH + 0.2 + py)) for px, py in pts]
    bk = [bm.verts.new((HX + px, yback, PH + 0.2 + py)) for px, py in pts]
    bm.faces.new(fr)
    bm.faces.new(list(reversed(bk)))
    for i in range(3):
        j = (i + 1) % 3
        bm.faces.new((fr[i], bk[i], bk[j], fr[j]))
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new("pediment")
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(stone_trim)
    ped = bpy.data.objects.new("pediment", mesh)
    bpy.context.scene.collection.objects.link(ped)
    add(ped)
    # gold medallion in pediment
    add(cyl("pediment_medallion", 0.26, 0.06, HX, PH + 0.62, zf + 0.52, gold, seg=24, axis="z", bevel=0.015))
    add(cyl("pediment_medallion_inner", 0.18, 0.08, HX, PH + 0.62, zf + 0.52, stone_trim, seg=24, axis="z"))

    # roof: main gable prism
    eave = H + 0.24
    ridge = H + 2.25
    add(prism_x("roof_main", W + 0.36, [(-D / 2 - 0.35, 0.0), (D / 2 + 0.35, 0.0), (0.0, ridge - eave)], HX, eave, HZ, slate, bevel=0.03))
    # pavilion hip roof block behind pediment
    add(prism_x("roof_pavilion", PW + 0.2, [(-0.6, 0.0), (0.6, 0.0), (0.0, 1.25)], HX, PH + 0.15, zf + 0.02, slate_hi, bevel=0.03))
    # dormers on the main roof
    for dx in (-3.9, -1.8, 1.8, 3.7):
        add(box("dormer_box", 0.78, 0.95, 0.6, HX + dx, eave + 0.62, HZ + D / 2 - 0.62, stone_trim, bevel=0.035))
        add(box("dormer_glass", 0.5, 0.62, 0.04, HX + dx, eave + 0.66, HZ + D / 2 - 0.3, glass_lit if abs(dx) < 2 else glass_dim, bevel=0.015))
        add(box("dormer_mullion", 0.04, 0.62, 0.03, HX + dx, eave + 0.66, HZ + D / 2 - 0.272, frame))
        add(prism_x("dormer_roof", 0.95, [(-0.42, 0.0), (0.42, 0.0), (0.0, 0.34)], HX + dx, eave + 1.1, HZ + D / 2 - 0.6, slate, bevel=0.02))
    # chimneys
    for cx in (HX - 3.6, HX + 3.4, HX - 1.9):
        add(box("chimney", 0.62, 1.45, 0.62, cx, ridge - 0.35, HZ - 0.4, chimney_stone, bevel=0.04))
        add(box("chimney_cap", 0.78, 0.14, 0.78, cx, ridge + 0.4, HZ - 0.4, stone_trim, bevel=0.03))
        for ox in (-0.16, 0.16):
            add(cyl("chimney_pot", 0.1, 0.34, cx + ox, ridge + 0.62, HZ - 0.4, stone_dark, r2=0.085, seg=12))
    # ridge tiles hint
    add(box("ridge_cap", W + 0.42, 0.09, 0.24, HX, ridge + 0.02, HZ, slate_hi, bevel=0.025))

    # tall upper windows
    def add_window(wx, wy, ww, wh, lit, cols=2, rows=3, arch=False, surround=True):
        if surround:
            add(box("win_surround", ww + 0.28, wh + 0.3, 0.12, wx, wy, zf + 0.06, stone_trim, bevel=0.03))
            add(box("win_keystone", 0.18, 0.24, 0.16, wx, wy + wh / 2 + 0.12, zf + 0.09, stone_trim, bevel=0.03))
        add(box("win_glass", ww, wh, 0.05, wx, wy, zf + 0.13, glass_lit if lit else glass_dim if (wx * 7 % 3) < 1 else glass_dark, bevel=0.012))
        for c in range(1, cols):
            add(box("win_mullion_v", 0.035, wh, 0.035, wx - ww / 2 + c * ww / cols, wy, zf + 0.16, frame))
        for r in range(1, rows):
            add(box("win_mullion_h", ww, 0.035, 0.035, wx, wy - wh / 2 + r * wh / rows, zf + 0.16, frame))
        add(box("win_sill", ww + 0.36, 0.09, 0.22, wx, wy - wh / 2 - 0.17, zf + 0.1, stone_trim, bevel=0.025))

    upper_w = [HX - 4.2, HX - 2.75, HX + 2.75, HX + 4.2]
    for i, wx in enumerate(upper_w):
        add_window(wx, 4.12, 0.86, 1.75, i % 2 == 0, cols=2, rows=3)
        if i in (0, 3):
            # small iron balconette
            add(box("balc_slab", 1.25, 0.09, 0.34, wx, 3.2, zf + 0.2, stone_trim, bevel=0.025))
            for k in range(6):
                add(box("balc_bar", 0.025, 0.5, 0.025, wx - 0.5 + k * 0.2, 3.5, zf + 0.35, iron))
            add(box("balc_rail", 1.15, 0.035, 0.035, wx, 3.76, zf + 0.35, iron))
    # pavilion windows (taller, pair) and ground-floor flank windows
    for wx in (HX - 1.2, HX + 1.2):
        add_window(wx, 4.78, 0.9, 1.95, True, cols=2, rows=3)
        add_window(wx, 2.22, 0.95, 1.8, True, cols=2, rows=3)
    for i, wx in enumerate(upper_w):
        add_window(wx, 2.0, 0.9, 1.65, i in (1, 2), cols=2, rows=3)

    # portico: columns, entablature, balcony, entrance
    col_z = zf + 0.85
    for cx in (HX - 1.85, HX - 0.62, HX + 0.62, HX + 1.85):
        add(box("col_plinth", 0.34, 0.14, 0.34, cx, 0.62, col_z, stone_trim, bevel=0.025))
        add(lathe("col_base", [(0.0, 0.0), (0.2, 0.0), (0.21, 0.05), (0.18, 0.11), (0.16, 0.14), (0.0, 0.14)], cx, 0.69, col_z, stone_trim, seg=20))
        add(lathe("col_shaft", [(0.145, 0.0), (0.16, 0.5), (0.15, 1.7), (0.128, 2.5), (0.0, 2.5)], cx, 0.83, col_z, stone, seg=20))
        add(lathe("col_capital", [(0.13, 0.0), (0.15, 0.06), (0.2, 0.14), (0.24, 0.18), (0.24, 0.24), (0.0, 0.24)], cx, 3.33, col_z, stone_trim, seg=20))
    add(box("entablature", PW + 0.2, 0.44, 1.5, HX, 3.8, zf + 0.48, stone_trim, bevel=0.04))
    add(box("portico_balcony", PW + 0.1, 0.12, 1.3, HX, 4.06, zf + 0.44, stone_trim, bevel=0.03))
    for k in range(16):
        add(box("portico_baluster", 0.03, 0.48, 0.03, HX - 2.0 + k * 0.267, 4.35, zf + 1.02, iron))
    add(box("portico_rail", PW - 0.1, 0.045, 0.05, HX, 4.62, zf + 1.02, iron))
    # entrance double door + fanlight
    add(box("door_surround", 2.3, 2.6, 0.12, HX, 1.62, zf + 0.36, stone_trim, bevel=0.04))
    add(box("door_frame", 1.9, 2.3, 0.15, HX, 1.5, zf + 0.4, frame, bevel=0.03))
    add(box("door_a", 0.84, 2.1, 0.1, HX - 0.44, 1.45, zf + 0.46, door_m, bevel=0.025))
    add(box("door_b", 0.84, 2.1, 0.1, HX + 0.44, 1.45, zf + 0.46, door_m, bevel=0.025))
    for dx in (-0.44, 0.44):
        add(box("door_glass", 0.5, 0.9, 0.03, HX + dx, 1.85, zf + 0.52, glass_lit, bevel=0.01))
        add(box("door_panel", 0.52, 0.56, 0.03, HX + dx, 0.82, zf + 0.52, door_m, bevel=0.015))
        add(sphere("door_handle", 0.04, 0.04, 0.04, HX + (0.06 if dx < 0 else -0.06), 1.38, zf + 0.58, gold, segs=10, rings=8))
    add(box("door_fanlight", 1.86, 0.34, 0.05, HX, 2.76, zf + 0.47, glass_lit, bevel=0.015))
    # entrance steps
    for k in range(3):
        add(box("entrance_step", 2.7 - k * 0.2, 0.14, 0.42, HX, 0.14 + (2 - k) * 0.16, zf + 0.95 + k * 0.34, stone_trim, bevel=0.025))
    # wall lanterns beside door
    for sx in (-1.45, 1.45):
        add(box("lantern_bracket", 0.06, 0.06, 0.26, HX + sx, 2.85, zf + 0.42, iron))
        add(lathe("wall_lantern", [(0.0, 0.0), (0.11, 0.0), (0.13, 0.3), (0.09, 0.36), (0.0, 0.36)], HX + sx, 2.55, zf + 0.55, glass_lit, seg=8))
        add(cyl("wall_lantern_cap", 0.16, 0.09, HX + sx, 2.94, zf + 0.55, iron, r2=0.04, seg=8))
    # sculpted clipped hedges
    for cx, cz, w, h, d, seed in ((HX - 2.6, -9.2, 4.2, 1.05, 0.95, 5), (7.6, -9.4, 4.6, 1.05, 0.95, 6), (-11.4, -7.4, 2.8, 1.0, 0.9, 7), (10.6, -7.2, 2.6, 1.0, 0.9, 8)):
        add(hedge("hedge", cx, h / 2, cz, w, h, d, hedge_m, seed=seed))
        add(hedge("hedge_top", cx, h + 0.06, cz, w * 0.94, 0.22, d * 0.86, hedge_hi, seed=seed + 20))

    for o in objs:
        bake(o)
    join_objs(objs, "venue_estate")
    export_glb("venue_estate.glb")


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("venue_estate.png", cam=(0.5, 3.5, 8.0), target=(-5.2, 3.8, -13.5), lens=32, res=(1300, 820))
