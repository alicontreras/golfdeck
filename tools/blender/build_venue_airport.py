"""Builds pilots/shared/models/venue_airport.glb — the airport terminal
interior (curtain wall, exposed apron/runway/tower/aircraft, coffered ceiling,
columns and hanging SALIDAS sign) in set-local coords."""

import math
import os
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, col, cyl, empty, export_glb, ico, join_objs, lathe, mat, plane, render_preview, reset_scene, rod, sphere, text_mesh, torus, tube)


def make_sky_material():
    w, h = 8, 128
    img = bpy.data.images.new("airport_sky_grad", width=w, height=h, alpha=False)
    top = col("#f6ead2")
    mid = col("#f2cfa0")
    bot = col("#e3a066")
    pixels = []
    for j in range(h):
        t = j / (h - 1)
        if t < 0.55:
            k = t / 0.55
            c = tuple(bot[i] + (mid[i] - bot[i]) * k for i in range(3))
        else:
            k = (t - 0.55) / 0.45
            c = tuple(mid[i] + (top[i] - mid[i]) * k for i in range(3))
        pixels.extend([c[0], c[1], c[2], 1.0] * w)
    img.pixels = pixels
    img.pack()
    m = bpy.data.materials.new("airport_sky")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (0.02, 0.02, 0.02, 1)
    bsdf.inputs["Roughness"].default_value = 1.0
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    tex.extension = "EXTEND"
    for iname in ("Emission Color", "Emission"):
        if iname in bsdf.inputs:
            nt.links.new(tex.outputs["Color"], bsdf.inputs[iname])
            break
    bsdf.inputs["Emission Strength"].default_value = 1.25
    return m


def build():
    reset_scene()
    steel = mat("airport_steel", "#1c2a25", 0.55, 0.42)
    steel_light = mat("airport_steel_light", "#33473d", 0.5, 0.45)
    trim = mat("airport_trim", "#c9a24a", 0.85, 0.3, emission="#8f6f2f", emission_strength=0.35)
    wall = mat("airport_wall", "#ddd3c2", 0.05, 0.78)
    wall_dark = mat("airport_wall_dark", "#b9ae9b", 0.05, 0.82)
    ceil = mat("airport_ceiling", "#e8e0d2", 0.0, 0.9)
    light = mat("airport_light", "#fff2d8", 0.0, 0.35, emission="#ffe7bd", emission_strength=4.5)
    sign_board = mat("airport_sign", "#132a22", 0.15, 0.6)
    sign_text = mat("airport_sign_text", "#f5eddd", 0.0, 0.5, emission="#f5eddd", emission_strength=0.5)
    tarmac = mat("airport_tarmac", "#6e685d", 0.0, 0.95)
    tarmac_dark = mat("airport_tarmac_dark", "#4e4b45", 0.0, 0.95)
    tarmac_line = mat("airport_tarmac_line", "#e3d6ba", 0.0, 0.85, emission="#e3d6ba", emission_strength=0.25)
    runway_light = mat("airport_runway_light", "#ffe3ac", 0.0, 0.4, emission="#ffd48a", emission_strength=5.0)
    tower = mat("airport_tower", "#77817a", 0.1, 0.7)
    tower_dark = mat("airport_tower_dark", "#4c5852", 0.1, 0.6)
    tower_glass = mat("airport_tower_glass", "#e8c68f", 0.1, 0.25, emission="#ffcf8a", emission_strength=1.2)
    plane_body = mat("airport_plane", "#8a938d", 0.25, 0.48)
    plane_dark = mat("airport_plane_dark", "#4e5954", 0.25, 0.5)
    plane_light = mat("airport_plane_light", "#ffe0a6", 0.0, 0.4, emission="#ffd08a", emission_strength=3.0)
    hill = mat("airport_hill", "#bca88a", 0.0, 1.0)
    sun_m = mat("airport_sun", "#ffe9bf", 0.0, 0.4, emission="#ffd9a0", emission_strength=4.0)
    glass_m = mat("airport_glass", "#ffe9cc", 0.05, 0.1, alpha=0.16)
    sky_m = make_sky_material()

    objs = []

    def add(o):
        objs.append(o)
        return o

    # ---------------- exterior: sky, sun, hills, apron, runway ----------------
    add(plane("sky_backdrop", 100, 42, 0, 17, -52, sky_m))
    add(sphere("sun_disc", 2.3, 2.3, 2.3, -6.5, 11.2, -46, sun_m, segs=24, rings=16))
    for hx, hz, sx, sy, sz in ((-22, -46, 20, 2.6, 5), (-6, -49, 24, 3.4, 6), (16, -47, 22, 2.8, 5), (34, -46, 16, 3.0, 5)):
        add(ico("far_hill", 1.0, hx, sy * 0.25, hz, hill, subdiv=2, scale=(sx, sy, sz), jitter=0.05, seed=int(hx + 100), flat=True))
    add(box("apron_ground", 90, 0.06, 46, 0, -0.02, -33, tarmac))
    add(box("runway_strip", 76, 0.03, 2.6, 0, 0.03, -28.5, tarmac_dark))
    for i in range(18):
        add(box("runway_dash", 1.9, 0.02, 0.14, -32 + i * 3.8, 0.055, -28.5, tarmac_line))
    for i in range(34):
        add(box("runway_edge_l", 0.22, 0.09, 0.22, -39.6 + i * 2.4, 0.075, -27.15, runway_light))
        add(box("runway_edge_r", 0.22, 0.09, 0.22, -39.6 + i * 2.4, 0.075, -29.85, runway_light))
    # taxilane + markings
    add(box("taxilane", 46, 0.025, 1.5, 4, 0.02, -20, tarmac_dark))
    for i in range(9):
        add(box("taxi_dash", 0.9, 0.02, 0.1, -12 + i * 3.6, 0.045, -20, tarmac_line))
    # control tower
    tx, tz = -10.5, -35
    add(lathe("tower_shaft", [(0.0, 0.0), (0.95, 0.0), (0.85, 0.5), (0.6, 1.2), (0.52, 8.2), (0.75, 8.8), (1.55, 9.3), (1.6, 10.6), (1.5, 10.7), (0.0, 10.7)], tx, 0, tz, tower, seg=18))
    add(cyl("tower_cab_glass", 1.62, 1.2, tx, 10.55, tz, tower_glass, seg=18))
    add(cyl("tower_roof", 1.85, 0.35, tx, 11.45, tz, tower_dark, r2=0.9, seg=18))
    add(rod("tower_antenna", (tx, 11.6, tz), (tx, 13.8, tz), 0.055, tower_dark, seg=8))
    add(sphere("tower_beacon", 0.13, 0.13, 0.13, tx, 13.85, tz, runway_light, segs=12, rings=8))
    add(box("tower_annex", 4.2, 2.4, 4.0, tx - 1.8, 1.2, tz - 0.5, tower_dark, bevel=0.08))
    add(box("tower_annex_roof", 4.5, 0.22, 4.3, tx - 1.8, 2.5, tz - 0.5, tower, bevel=0.05))
    # parked aircraft (rear-quarter silhouette on the apron)
    px0, pz, py = 4.8, -31.5, 2.0
    add(cyl("plane_fuselage", 1.35, 13.5, px0 + 2.2, py, pz, plane_body, seg=18, axis="x"))
    add(sphere("plane_nose", 1.35, 1.35, 1.35, px0 + 8.9, py, pz, plane_body, segs=18, rings=12))
    # vertical fin and tailplane
    add(box("plane_fin", 3.2, 5.8, 0.34, px0 - 3.75, py + 2.45, pz - 0.15, plane_body, bevel=0.07, rz=0.3))
    add(box("plane_fin_tip", 1.4, 0.42, 0.38, px0 - 5.2, py + 5.0, pz - 0.15, plane_dark, bevel=0.08, rz=0.3))
    add(box("plane_stabiliser", 1.9, 0.28, 5.2, px0 - 4.55, py + 0.55, pz - 0.15, plane_body, bevel=0.05))
    add(box("plane_wing", 5.0, 0.28, 8.0, px0 + 1.6, py - 1.2, pz - 0.5, plane_body, bevel=0.07, ry=0.16))
    add(cyl("plane_engine", 0.72, 2.0, px0 + 1.6, py - 1.85, pz + 2.1, plane_dark, seg=16, axis="z"))
    add(cyl("plane_engine_in", 0.6, 0.12, px0 + 1.6, py - 1.85, pz + 3.12, tower_dark, seg=16, axis="z"))
    for i in range(13):
        add(box("plane_window", 0.045, 0.2, 0.3, px0 - 3.4 + i * 0.82, py + 0.45, pz - 1.29, plane_light))
    add(box("plane_belly", 12.0, 0.45, 2.3, px0 + 2.2, py - 1.1, pz, plane_dark, bevel=0.1))

    # ---------------- curtain wall mullions ----------------
    zGlass = -11.86
    for i in range(17):
        x = -14 + i * 1.75
        add(box("mullion_v", 0.14, 17.5, 0.3, x, 8.75, -11.78, steel, bevel=0.02))
    for y in (0.25, 2.4, 5.6, 8.8, 12.0, 15.0, 17.35):
        add(box("mullion_h", 28.2, 0.17 if y not in (0.25, 17.35) else 0.42, 0.3, 0, y, -11.78, steel, bevel=0.02))
    # glass pane (separate object so runtime can tune transparency)
    glass = plane("airport_glass", 28, 17.5, 0, 8.75, zGlass, glass_m)

    # ---------------- ceiling, beams and light panels ----------------
    add(box("ceiling_slab", 28.2, 0.16, 27, 0, 9.02, 1.4, ceil))
    for x in (-11.2, -8.0, -4.8, -1.6, 1.6, 4.8, 8.0, 11.2):
        add(box("ceiling_beam_z", 0.24, 0.36, 26.4, x, 8.8, 1.5, steel_light))
    for z in (-10.6, -6.4, -2.2, 2.0, 6.2, 10.4):
        add(box("ceiling_beam_x", 27.6, 0.3, 0.22, 0, 8.82, z, steel_light))
    for x in (-6.4, -3.2, 0.0, 3.2, 6.4):
        for z in (-8.5, -4.3, -0.1, 4.1, 8.3):
            add(box("ceiling_light_frame", 2.1, 0.07, 0.42, x, 8.75, z, steel))
            add(box("ceiling_light_strip", 1.92, 0.05, 0.28, x, 8.7, z, light))
    # slim linear pendants over the hall
    for z in (-7.2, -2.0, 3.2):
        add(box("pendant_bar", 9.0, 0.09, 0.16, -1.2, 6.9, z, steel))
        add(box("pendant_light", 8.8, 0.04, 0.12, -1.2, 6.84, z, light))
        for hx in (-5.4, -1.2, 3.0):
            add(rod("pendant_rod", (hx, 6.95, z), (hx, 8.72, z), 0.022, steel, seg=6))

    # ---------------- columns ----------------
    for cx, cz in ((-9.5, -4.8), (2.95, -4.8)):
        add(box("col_plinth", 0.82, 0.22, 0.82, cx, 0.11, cz, steel, bevel=0.03))
        add(box("col_shaft", 0.62, 8.5, 0.62, cx, 4.47, cz, wall, bevel=0.04))
        for sy in (1.9, 3.5, 5.1, 6.7):
            add(box("col_seam", 0.64, 0.035, 0.64, cx, sy, cz, wall_dark))
        add(box("col_band", 0.66, 0.17, 0.66, cx, 2.75, cz, trim, bevel=0.02))
        add(box("col_capital", 0.78, 0.26, 0.78, cx, 8.66, cz, steel_light, bevel=0.03))
        for sx in (-1, 1):
            add(box("col_rib", 0.04, 8.3, 0.12, cx + sx * 0.33, 4.47, cz, wall_dark))
            add(box("col_rib_z", 0.12, 8.3, 0.04, cx, 4.47, cz + sx * 0.33, wall_dark))

    # ---------------- hanging SALIDAS sign ----------------
    sgx, sgy, sgz = -1.15, 4.38, -3.2
    sg = empty("sign_group", sgx, sgy, sgz)
    add(box("sign_board", 2.7, 0.68, 0.09, 0, 0, 0, sign_board, bevel=0.03, parent=sg))
    add(box("sign_border_t", 2.46, 0.035, 0.02, 0, 0.25, 0.052, trim, bevel=0.008, parent=sg))
    add(box("sign_border_b", 2.46, 0.035, 0.02, 0, -0.25, 0.052, trim, bevel=0.008, parent=sg))
    add(text_mesh("sign_text_mesh", "SALIDAS", size=0.33, depth=0.02, x=-0.33, y=0.005, z=0.05, m=sign_text, rx=math.pi / 2, parent=sg, extrude=0.012))
    add(box("sign_arrow_shaft", 0.46, 0.06, 0.025, 0.7, 0.0, 0.056, sign_text, bevel=0.008, parent=sg))
    add(box("sign_arrow_top", 0.22, 0.055, 0.025, 0.91, 0.065, 0.056, sign_text, bevel=0.008, rz=-0.72, parent=sg))
    add(box("sign_arrow_bot", 0.22, 0.055, 0.025, 0.91, -0.065, 0.056, sign_text, bevel=0.008, rz=0.72, parent=sg))
    for rx in (-1.0, 1.0):
        add(rod("sign_hanger", (sgx + rx, sgy + 0.36, sgz), (sgx + rx, 8.9, sgz), 0.02, steel, seg=8))
        add(cyl("sign_hanger_cap", 0.07, 0.05, sgx + rx, 8.88, sgz, steel, seg=12))

    # bake and join everything except the glass pane
    for o in objs:
        bake(o)
    bake(glass)
    join_objs(objs, "venue_airport_body")
    glass.name = "airport_glass"
    export_glb("venue_airport.glb")


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("venue_airport.png", cam=(0.8, 3.6, 11.5), target=(-0.4, 4.1, -8.0), lens=30, res=(1300, 820), world_color="#d8cdbd", world_strength=0.55)
