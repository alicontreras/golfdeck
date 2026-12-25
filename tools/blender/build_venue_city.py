"""Builds pilots/shared/models/venue_city.glb — the championship city square
backdrop (seven detailed facades, street lamps and bollards) in set-local coords."""

import math
import os
import random
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, export_glb, ico, join_objs, lathe, mat, render_preview, reset_scene, rod, sphere, torus, tube)


def build():
    reset_scene()
    trim_mat = mat("stone_trim", "#d9cbb2", 0.0, 0.82)
    trim_dark = mat("stone_trim_dark", "#8d7a63", 0.0, 0.86)
    slate = mat("slate", "#4a4b44", 0.1, 0.72)
    roof_dark = mat("roof_dark", "#353731", 0.1, 0.78)
    glass_dark = mat("glass_dark", "#2f3a38", 0.35, 0.22)
    glass_mid = mat("glass_mid", "#465450", 0.3, 0.25)
    glass_lit = mat("glass_lit", "#f3d49c", 0.0, 0.4, emission="#ffd38c", emission_strength=1.2)
    glass_lit_soft = mat("glass_lit_soft", "#e7bd82", 0.0, 0.45, emission="#f0be7c", emission_strength=0.75)
    frame_white = mat("frame_cream", "#e8dcc4", 0.0, 0.75)
    iron = mat("iron", "#1b2923", 0.55, 0.45)
    gold = mat("gold", "#c9a24a", 0.85, 0.3)
    awning_forest = mat("awning_forest", "#1e3d30", 0.0, 0.85)
    awning_terra = mat("awning_terra", "#a9543a", 0.0, 0.85)
    awning_cream = mat("awning_cream", "#efe2c6", 0.0, 0.85)
    lamp_glass = mat("lamp_glass", "#ffe4ae", 0.0, 0.35, emission="#ffc57d", emission_strength=2.8)
    rubber = mat("rubber", "#141816", 0.0, 0.9)

    objs = []

    def add(o):
        objs.append(o)
        return o

    building_specs = [
        # x, h, w, d, colour, cols, rows, lit, z, roof
        (-11.6, 5.4, 3.2, 6.4, "#c9a983", 3, 2, 0.32, -13.8, "flat"),
        (-8.1, 7.6, 3.4, 8.4, "#b98f6a", 3, 3, 0.48, -16.0, "mansard"),
        (-4.4, 5.8, 3.0, 5.4, "#d9c3a4", 3, 2, 0.3, -13.8, "flat"),
        (-0.8, 10.2, 3.7, 9.6, "#a98565", 3, 4, 0.55, -16.0, "tower"),
        (3.2, 6.6, 3.2, 6.2, "#d3b592", 3, 2, 0.45, -13.8, "mansard"),
        (6.9, 8.2, 3.2, 8.8, "#8f7b66", 3, 3, 0.5, -16.0, "flat"),
        (10.6, 5.6, 3.0, 6.8, "#c2a17d", 2, 2, 0.35, -13.8, "mansard"),
    ]
    rng = random.Random(42)

    for bi, (bx, bh, bw, bd, color, cols, rows, lit, z, roof) in enumerate(building_specs):
        stone = mat(f"stone_{bi}", color, 0.0, 0.88)
        stone_dark = mat(f"stone_{bi}_dark", "#8a7560", 0.0, 0.9)
        zf = z + bd / 2
        # main body
        add(box(f"b{bi}_body", bw, bh, bd, bx, bh / 2, z, stone, bevel=0.05))
        # corner quoins / pilasters
        for sx in (-1, 1):
            add(box(f"b{bi}_pilaster", 0.16, bh - 0.1, 0.18, bx + sx * (bw / 2 - 0.08), bh / 2, zf - 0.01, stone_dark, bevel=0.025))
        # ground floor band
        add(box(f"b{bi}_ground_band", bw + 0.06, 1.32, 0.12, bx, 0.66, zf + 0.03, stone_dark, bevel=0.025))
        # rustication grooves on ground band
        for k in range(4):
            add(box(f"b{bi}_rust", bw - 0.2, 0.025, 0.02, bx, 0.24 + k * 0.28, zf + 0.095, trim_dark))
        # shopfront window & door
        add(box(f"b{bi}_shop_glass", bw * 0.48, 0.82, 0.05, bx - bw * 0.17, 0.74, zf + 0.095, glass_mid if bi % 2 else glass_lit_soft, bevel=0.01))
        add(box(f"b{bi}_shop_frame", bw * 0.48 + 0.12, 0.94, 0.05, bx - bw * 0.17, 0.74, zf + 0.075, frame_white, bevel=0.02))
        add(box(f"b{bi}_shop_mullion", 0.05, 0.84, 0.03, bx - bw * 0.17, 0.74, zf + 0.125, frame_white))
        add(box(f"b{bi}_door", 0.62, 1.18, 0.06, bx + bw * 0.28, 0.6, zf + 0.095, iron, bevel=0.02))
        add(box(f"b{bi}_door_glass", 0.42, 0.7, 0.02, bx + bw * 0.28, 0.76, zf + 0.128, glass_dark))
        add(sphere(f"b{bi}_door_knob", 0.035, 0.035, 0.035, bx + bw * 0.28 - 0.22, 0.62, zf + 0.14, gold, segs=10, rings=8))
        # awning on some shops
        if bi in (0, 2, 4, 5):
            am = [awning_forest, awning_cream, awning_terra, awning_forest][bi % 4]
            add(box(f"b{bi}_awning", bw * 0.62, 0.07, 0.62, bx - bw * 0.16, 1.25, zf + 0.36, am, bevel=0.02, rx=-0.42))
            add(box(f"b{bi}_awning_valance", bw * 0.62, 0.16, 0.03, bx - bw * 0.16, 1.06, zf + 0.62, am, bevel=0.01))
        # floor cornice above ground band
        add(box(f"b{bi}_band_cornice", bw + 0.14, 0.11, 0.2, bx, 1.38, zf + 0.04, trim_mat, bevel=0.03))

        # upper windows
        top_y = bh - 0.72
        bot_y = 1.75
        floor_h = (top_y - bot_y) / max(1, rows)
        win_w = min(0.82, (bw - 0.55) / cols * 0.56)
        win_h = min(1.12, floor_h * 0.62)
        margin = (bw - (cols - 1) * ((bw - 0.55) / cols) - win_w) / 2
        for r in range(rows):
            wy = bot_y + r * floor_h + floor_h * 0.42
            # string course at each floor
            if r > 0:
                add(box(f"b{bi}_course", bw + 0.08, 0.07, 0.12, bx, bot_y + r * floor_h - 0.06, zf + 0.04, trim_mat, bevel=0.02))
            for c in range(cols):
                cell = (bw - 0.55) / cols
                wx = bx - bw / 2 + 0.275 + cell * (c + 0.5)
                is_lit = rng.random() < lit
                gmat = glass_lit if (is_lit and rng.random() < 0.65) else glass_lit_soft if is_lit else (glass_mid if rng.random() < 0.3 else glass_dark)
                # frame, glass, sill, lintel
                add(box(f"b{bi}_win_frame", win_w + 0.16, win_h + 0.16, 0.08, wx, wy, zf + 0.025, frame_white, bevel=0.02))
                add(box(f"b{bi}_win_glass", win_w, win_h, 0.04, wx, wy, zf + 0.075, gmat, bevel=0.01))
                # centre mullion + transom
                add(box(f"b{bi}_win_mv", 0.035, win_h, 0.03, wx, wy, zf + 0.1, frame_white))
                add(box(f"b{bi}_win_mh", win_w, 0.035, 0.03, wx, wy + win_h * 0.16, zf + 0.1, frame_white))
                add(box(f"b{bi}_win_sill", win_w + 0.3, 0.075, 0.2, wx, wy - win_h / 2 - 0.13, zf + 0.07, trim_mat, bevel=0.02))
                add(box(f"b{bi}_win_lintel", win_w + 0.24, 0.06, 0.12, wx, wy + win_h / 2 + 0.11, zf + 0.04, trim_mat, bevel=0.015))
                # little balconies on some first-floor windows
                if r == 0 and cols >= 3 and (c + bi) % 3 == 0:
                    add(box(f"b{bi}_balcony_slab", win_w + 0.5, 0.09, 0.44, wx, wy - win_h / 2 - 0.2, zf + 0.2, trim_mat, bevel=0.025))
                    for k in range(6):
                        add(box(f"b{bi}_rail_bar", 0.025, 0.5, 0.025, wx - win_w / 2 - 0.16 + k * (win_w + 0.32) / 5, wy - win_h / 2 + 0.08, zf + 0.39, iron))
                    add(box(f"b{bi}_rail_top", win_w + 0.42, 0.035, 0.035, wx, wy - win_h / 2 + 0.34, zf + 0.39, iron))
        # main cornice
        add(box(f"b{bi}_cornice_1", bw + 0.22, 0.16, bd + 0.22, bx, bh + 0.04, z, trim_mat, bevel=0.035))
        add(box(f"b{bi}_cornice_2", bw + 0.36, 0.12, bd + 0.36, bx, bh + 0.15, z, trim_mat, bevel=0.035))
        # roofs & rooftop clutter
        if roof == "mansard":
            add(box(f"b{bi}_mansard", bw + 0.04, 1.05, bd + 0.04, bx, bh + 0.72, z, slate, bevel=0.05))
            add(box(f"b{bi}_mansard_top", bw - 0.35, 0.12, bd - 0.35, bx, bh + 1.28, z, roof_dark, bevel=0.03))
            for c in range(cols):
                cell = (bw - 0.55) / cols
                dx = bx - bw / 2 + 0.275 + cell * (c + 0.5)
                add(box(f"b{bi}_dormer_frame", 0.62, 0.72, 0.3, dx, bh + 0.65, zf - 0.02, trim_mat, bevel=0.03))
                add(box(f"b{bi}_dormer_glass", 0.44, 0.52, 0.04, dx, bh + 0.64, zf + 0.14, glass_lit_soft if rng.random() < lit else glass_dark, bevel=0.015))
                add(rod(f"b{bi}_dormer_cap", (dx, bh + 1.02, zf + 0.28), (dx, bh + 1.02, zf - 0.3), 0.05, roof_dark, seg=8))
            add(box(f"b{bi}_chimney", 0.5, 1.2, 0.5, bx - bw * 0.25, bh + 1.9, z - 0.6, stone_dark, bevel=0.04))
            add(box(f"b{bi}_chimney_cap", 0.62, 0.12, 0.62, bx - bw * 0.25, bh + 2.54, z - 0.6, trim_mat, bevel=0.03))
        elif roof == "tower":
            add(box(f"b{bi}_parapet", bw + 0.1, 0.55, bd + 0.1, bx, bh + 0.4, z, stone, bevel=0.04))
            add(box(f"b{bi}_tower_base", 2.1, 1.1, 2.1, bx, bh + 1.15, z, stone_dark, bevel=0.05))
            add(box(f"b{bi}_tower_mid", 1.6, 1.5, 1.6, bx, bh + 2.35, z, stone, bevel=0.05))
            # clock faces on 4 sides (gold rings + glass)
            for ang, dx, dz in ((0, 0, 0.82), (math.pi / 2, 0.82, 0), (math.pi, 0, -0.82), (-math.pi / 2, -0.82, 0)):
                add(cyl(f"b{bi}_clock_ring", 0.42, 0.06, bx + dx, bh + 2.4, z + dz, gold, seg=24, axis="z" if dz else "x"))
                add(cyl(f"b{bi}_clock_face", 0.34, 0.08, bx + dx, bh + 2.4, z + dz, trim_mat, seg=24, axis="z" if dz else "x"))
            # spire
            add(ico(f"b{bi}_spire", 1.0, bx, bh + 3.65, z, slate, subdiv=1, scale=(1.15, 1.15, 1.15), flat=True))
            add(rod(f"b{bi}_spire_rod", (bx, bh + 4.5, z), (bx, bh + 5.3, z), 0.03, iron, seg=8))
            add(sphere(f"b{bi}_spire_ball", 0.12, 0.12, 0.12, bx, bh + 5.35, z, gold, segs=12, rings=8))
        else:
            # parapet + rooftop plant
            add(box(f"b{bi}_parapet_f", bw + 0.1, 0.5, 0.16, bx, bh + 0.35, zf - 0.04, stone, bevel=0.03))
            add(box(f"b{bi}_parapet_b", bw + 0.1, 0.5, 0.16, bx, bh + 0.35, z - bd / 2 + 0.04, stone, bevel=0.03))
            add(box(f"b{bi}_roof_flat", bw - 0.1, 0.08, bd - 0.1, bx, bh + 0.24, z, roof_dark))
            add(box(f"b{bi}_roof_box", 1.0, 0.55, 0.85, bx - bw * 0.18, bh + 0.55, z - 0.6, stone_dark, bevel=0.04))
            add(box(f"b{bi}_ac_unit", 0.75, 0.4, 0.65, bx + bw * 0.2, bh + 0.48, z - 0.8, trim_dark, bevel=0.04))
            add(rod(f"b{bi}_antenna", (bx + bw * 0.05, bh + 0.3, z - 0.3), (bx + bw * 0.05, bh + 1.9, z - 0.3), 0.018, iron, seg=6))
            add(rod(f"b{bi}_antenna_bar", (bx + bw * 0.05 - 0.25, bh + 1.75, z - 0.3), (bx + bw * 0.05 + 0.25, bh + 1.75, z - 0.3), 0.012, iron, seg=6))

    # ---------------- street lamps ----------------
    for lx, lz in ((-7.4, -7.2), (0.8, -8.4), (6.2, -7.0)):
        add(cyl("lamp_base", 0.22, 0.12, lx, 0.06, lz, iron, seg=16, bevel=0.02))
        add(cyl("lamp_base2", 0.15, 0.2, lx, 0.22, lz, iron, r2=0.1, seg=14))
        add(cyl("lamp_shaft", 0.06, 2.7, lx, 1.65, lz, iron, r2=0.045, seg=14))
        add(torus("lamp_ring", 0.075, 0.02, lx, 2.25, lz, gold, seg_major=16, seg_minor=6))
        add(tube("lamp_arm", [(lx, 3.0, lz), (lx, 3.3, lz + 0.12), (lx, 3.38, lz + 0.42), (lx, 3.28, lz + 0.56)], 0.035, iron, seg=10, samples=4))
        add(cyl("lamp_cap", 0.16, 0.1, lx, 3.32, lz + 0.56, iron, r2=0.05, seg=8))
        add(lathe("lamp_lantern", [(0.0, 0.0), (0.11, 0.0), (0.13, 0.3), (0.1, 0.36), (0.0, 0.36)], lx, 2.92, lz + 0.56, lamp_glass, seg=8))
        for k in range(4):
            a = k * math.pi / 4
            add(rod("lamp_bar", (lx + math.cos(a) * 0.115, 2.93, lz + 0.56 + math.sin(a) * 0.115), (lx + math.cos(a) * 0.125, 3.26, lz + 0.56 + math.sin(a) * 0.125), 0.012, iron, seg=6))

    # ---------------- bollards ----------------
    for i in range(7):
        bx = -10.5 + i * 3.2
        bz = -6.0
        add(lathe("bollard", [(0.0, 0.0), (0.15, 0.0), (0.14, 0.06), (0.1, 0.1), (0.09, 0.42), (0.12, 0.46), (0.11, 0.52), (0.06, 0.56), (0.0, 0.56)], bx, 0, bz, iron, seg=16))
        add(sphere("bollard_cap", 0.095, 0.095, 0.095, bx, 0.59, bz, iron, segs=14, rings=10))
        add(torus("bollard_band", 0.1, 0.016, bx, 0.45, bz, gold, seg_major=16, seg_minor=6))

    for o in objs:
        bake(o)
    join_objs(objs, "venue_city")
    export_glb("venue_city.glb")


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("venue_city.png", cam=(1.0, 3.6, 11.0), target=(0.2, 4.4, -12.5), lens=34, res=(1300, 820))
