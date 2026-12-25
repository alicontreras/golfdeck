"""Builds pilots/shared/models/trailer_open.glb — the open GolfDeck trailer
used in the Escenarios showcase (static, fully deployed, hero quality)."""

import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(__file__))
from common import (MODELS_DIR, bake, box, cyl, empty, export_glb, ico, join_objs, lathe, mat, plane, render_preview, reset_scene, rod, sphere, torus, tube)


def build():
    reset_scene()

    # palette
    shell = mat("shell", "#12211b", 0.45, 0.42)
    shell_dark = mat("shell_dark", "#0a1511", 0.4, 0.5)
    trim = mat("trim", "#22382f", 0.4, 0.44)
    trim_light = mat("trim_light", "#2b4539", 0.35, 0.5)
    lining = mat("lining", "#13231c", 0.15, 0.85)
    slat = mat("slat", "#1b3027", 0.2, 0.72)
    fabric_dark = mat("fabric_dark", "#172a22", 0.0, 0.92)
    gold = mat("gold", "#c9a24a", 0.85, 0.28)
    gold_soft = mat("gold_soft", "#b08c3e", 0.65, 0.42)
    chrome = mat("chrome", "#c8ccd6", 0.95, 0.18)
    steel = mat("steel", "#6f7a76", 0.8, 0.35)
    black = mat("black", "#0a0e0c", 0.15, 0.62)
    rubber = mat("rubber", "#101412", 0.0, 0.95)
    deck_wood = mat("deck_wood", "#1d3028", 0.1, 0.8)
    deck_dark = mat("deck_dark", "#101b16", 0.1, 0.85)
    turf_dark = mat("turf_dark", "#2f5a3f", 0.0, 1.0)
    turf_light = mat("turf_light", "#4c8a5a", 0.0, 1.0)
    mat_base = mat("mat_base", "#141f19", 0.0, 0.9)
    led = mat("led", "#ffd08a", 0.0, 0.35, emission="#ffbf6e", emission_strength=5.5)
    led_white = mat("led_white", "#fff0d2", 0.0, 0.3, emission="#ffe6ba", emission_strength=5.0)
    glass_dark = mat("glass_dark", "#0b1210", 0.3, 0.12)
    ceramic = mat("ceramic", "#e6dbc4", 0.05, 0.38)
    soil = mat("soil", "#2c231b", 0.0, 1.0)
    leaf_a = mat("leaf_a", "#3f6f4a", 0.0, 0.8)
    leaf_b = mat("leaf_b", "#2e5639", 0.0, 0.85)
    leaf_c = mat("leaf_c", "#588455", 0.0, 0.75)
    bag_body = mat("bag_body", "#1b3229", 0.1, 0.82)
    bag_dark = mat("bag_dark", "#12211b", 0.1, 0.85)
    leather = mat("leather", "#3a2a1e", 0.05, 0.72)
    monitor = mat("monitor", "#1a2320", 0.45, 0.42)
    screen_ph = mat("screen_placeholder", "#0f1e18", 0.2, 0.4)
    livery_ph = mat("livery_placeholder", "#132a22", 0.2, 0.6)
    # black cable
    static = []

    def add(o):
        static.append(o)
        return o

    def l3(a, b, t):
        return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)

    # ---------------- chassis, jacks and drawbar ----------------
    add(box("frame_rail_l", 5.0, 0.14, 0.12, 0, 0.68, -0.62, trim))
    add(box("frame_rail_r", 5.0, 0.14, 0.12, 0, 0.68, 0.62, trim))
    for cx in (-2.0, -1.0, 0.0, 1.0, 2.0):
        add(box("cross_member", 0.1, 0.1, 1.36, cx, 0.68, 0, trim))
    add(box("floor_pan", 5.3, 0.08, 2.16, 0, 0.79, 0, shell_dark))
    # stabiliser jacks
    for jx, jz in ((-2.34, -0.78), (-2.34, 0.78), (2.34, -0.78), (2.34, 0.78)):
        add(box("jack_outer", 0.11, 0.62, 0.11, jx, 0.48, jz, trim, bevel=0.015))
        add(box("jack_inner", 0.07, 0.5, 0.07, jx, 0.2, jz, steel))
        add(box("jack_foot", 0.3, 0.045, 0.3, jx, 0.022, jz, shell_dark, bevel=0.02))
        add(cyl("jack_crank", 0.02, 0.22, jx + 0.1, 0.66, jz, chrome, axis="x", seg=8))
        add(box("jack_bracket", 0.16, 0.12, 0.16, jx, 0.76, jz, trim, bevel=0.02))
    # A-frame drawbar with coupler and jockey wheel (right end)
    add(box("drawbar_l", 1.0, 0.09, 0.08, 3.05, 0.6, -0.28, trim, bevel=0.015, ry=0.24))
    add(box("drawbar_r", 1.0, 0.09, 0.08, 3.05, 0.6, 0.28, trim, bevel=0.015, ry=-0.24))
    add(box("drawbar_cross", 0.1, 0.11, 0.62, 2.72, 0.6, 0, trim))
    add(box("coupler_body", 0.34, 0.17, 0.22, 3.55, 0.6, 0, trim, bevel=0.04))
    add(box("coupler_head", 0.2, 0.14, 0.16, 3.76, 0.6, 0, gold_soft, bevel=0.035))
    add(cyl("coupler_pin", 0.022, 0.24, 3.7, 0.68, 0, chrome, seg=8))
    add(cyl("jockey_post", 0.045, 0.72, 3.25, 0.32, 0, steel, seg=10))
    add(cyl("jockey_handle", 0.018, 0.24, 3.25, 0.72, 0, chrome, axis="x", seg=8))
    add(cyl("jockey_wheel", 0.12, 0.08, 3.25, 0.12, 0.02, rubber, axis="z", seg=18, bevel=0.015))
    add(cyl("jockey_hub", 0.045, 0.09, 3.25, 0.12, 0.02, chrome, axis="z", seg=10))

    # ---------------- body shell ----------------
    add(box("body_floor", 5.4, 0.22, 2.24, 0, 0.83, 0, shell, bevel=0.03))
    add(box("wall_back", 5.4, 2.5, 0.12, 0, 2.2, -1.06, shell, bevel=0.03))
    add(box("wall_left", 0.12, 2.52, 2.26, -2.66, 2.2, 0, shell, bevel=0.03))
    add(box("wall_right", 0.12, 2.52, 2.26, 2.66, 2.2, 0, shell, bevel=0.03))
    add(box("roof", 5.46, 0.2, 2.36, 0, 3.44, 0, shell, bevel=0.05))
    add(box("roof_trim", 5.52, 0.06, 2.42, 0, 3.56, 0, trim, bevel=0.02))
    # opening frame
    add(box("header_beam", 5.42, 0.2, 0.16, 0, 3.31, 1.06, trim, bevel=0.025))
    add(box("sill_beam", 5.42, 0.12, 0.18, 0, 0.9, 1.07, trim, bevel=0.02))
    for sx in (-2.66, 2.66):
        add(box("corner_post", 0.14, 2.5, 0.15, sx, 2.15, 1.05, trim, bevel=0.025))
    # side panel seams + gold belt + LED corner strips
    for sx in (-2.725, 2.725):
        for sz in (-0.55, 0.0, 0.55):
            add(box("side_seam", 0.014, 2.3, 0.018, sx, 2.17, sz, shell_dark))
        add(box("gold_belt", 0.02, 0.075, 2.16, sx, 2.3, 0, gold))
    for sx in (-2.725, 2.725):
        for sz in (-1.08, 1.08):
            add(box("corner_led", 0.028, 2.36, 0.028, sx, 2.13, sz, led, bevel=0.006))
    # roof top edge trim and LED strips
    for sz in (-1.15, 1.15):
        add(box("roof_edge_trim", 5.34, 0.055, 0.055, 0, 3.535, sz, trim_light, bevel=0.015))
        add(box("roof_led", 5.32, 0.028, 0.028, 0, 3.56, sz, led, bevel=0.005))
    # front LED sill line along the opening
    add(box("sill_led", 5.05, 0.022, 0.022, 0, 0.985, 1.155, led, bevel=0.004))

    # right end wall livery anchor (facing +X)
    plane("livery_wall", 1.0, 1.0, 2.722, 2.08, 0.02, livery_ph, ry=math.pi / 2)
    # left end wall vent grille
    for gy in (1.4, 1.52, 1.64, 1.76, 1.88, 2.0, 2.12, 2.24, 2.36, 2.48, 2.6, 2.72, 2.84):
        add(box("end_vent_slat", 0.02, 0.035, 0.9, -2.73, gy, 0.05, shell_dark))
    add(box("end_vent_frame", 0.03, 1.62, 1.06, -2.722, 2.12, 0.05, trim, bevel=0.02))
    # roof hardware: AC shroud, vents
    add(box("ac_unit", 1.2, 0.28, 0.86, -1.25, 3.72, -0.25, trim_light, bevel=0.06))
    add(box("ac_top", 1.06, 0.04, 0.72, -1.25, 3.87, -0.25, shell_dark, bevel=0.02))
    for ax in range(-4, 5):
        add(box("ac_vent", 0.035, 0.18, 0.03, -1.25 + ax * 0.11, 3.72, 0.185, shell_dark))
    add(cyl("roof_vent_a", 0.16, 0.1, 0.9, 3.6, -0.45, trim_light, seg=18, bevel=0.015))
    add(cyl("roof_vent_b", 0.12, 0.08, 1.55, 3.59, 0.35, trim_light, seg=18, bevel=0.015))

    # interior lining, slats and ceiling lights
    add(box("lining_back", 5.14, 2.34, 0.04, 0, 2.14, -0.975, lining))
    add(box("lining_left", 0.04, 2.34, 2.06, -2.585, 2.14, 0, lining))
    add(box("lining_right", 0.04, 2.34, 2.06, 2.585, 2.14, 0, lining))
    add(box("lining_ceiling", 5.12, 0.04, 2.08, 0, 3.32, 0, fabric_dark))
    for sx in (-2.35, -1.55, -0.75, 0.75, 1.55, 2.35):
        add(box("wall_slat", 0.045, 2.2, 0.035, sx, 2.14, -0.94, slat, bevel=0.01))
    for sz in (0.22, 0.62, 0.93):
        add(box("ceiling_strip", 4.5, 0.022, 0.055, 0, 3.295, sz, led, bevel=0.006))
    for lx in (-1.9, -0.65, 0.65, 1.9):
        add(cyl("ceiling_downlight", 0.055, 0.016, lx, 3.292, 0.42, led_white, seg=14))
        add(cyl("ceiling_downlight_ring", 0.072, 0.014, lx, 3.296, 0.42, trim, seg=14))

    # ---------------- awning (hinged open at -1.72 rad) ----------------
    hinge = empty("awning_hinge", 0, 3.36, 1.1, rx=-1.72)
    # local awning coords: y from -2.52 (outer edge) to 0 (hinge)
    add(box("awning_outer", 5.36, 2.5, 0.1, 0, -1.27, 0.04, shell, bevel=0.045, parent=hinge))
    add(box("awning_inner", 5.12, 2.24, 0.035, 0, -1.27, -0.035, fabric_dark, bevel=0.02, parent=hinge))
    for ay in (-0.42, -1.27, -2.1):
        add(box("awning_rib", 5.1, 0.065, 0.045, 0, ay, -0.072, trim, parent=hinge, bevel=0.012))
    for ax in (-2.45, 2.45):
        add(box("awning_longeron", 0.07, 2.26, 0.05, ax, -1.27, -0.075, shell_dark, parent=hinge, bevel=0.012))
    add(box("awning_gold_edge", 5.32, 0.075, 0.03, 0, -2.47, 0.1, gold, parent=hinge, bevel=0.01))
    add(box("awning_top_seam", 5.3, 0.03, 0.02, 0, -0.06, 0.1, trim_light, parent=hinge))
    # lock handles / latches
    for ax in (-1.72, 1.72):
        add(box("awning_latch", 0.28, 0.075, 0.045, ax, -2.35, 0.105, chrome, parent=hinge, bevel=0.015))
    # livery anchor on the outer face
    plane("livery_panel", 1.0, 1.0, 0, -1.16, 0.102, livery_ph, parent=hinge)
    # underside LED perimeter
    add(box("awn_led_bottom", 4.96, 0.028, 0.028, 0, -2.38, -0.075, led, parent=hinge, bevel=0.005))
    add(box("awn_led_top", 5.1, 0.026, 0.026, 0, -0.12, -0.075, led, parent=hinge, bevel=0.005))
    for ax in (-2.5, 2.5):
        add(box("awn_led_side", 0.026, 2.24, 0.026, ax, -1.25, -0.075, led, parent=hinge, bevel=0.005))
    # recessed downlights
    for ay in (-0.78, -1.95):
        for ax in (-1.72, 0.0, 1.72):
            add(cyl("awn_light_ring", 0.07, 0.012, ax, ay, -0.062, trim, seg=16, parent=hinge))
            add(cyl("awn_light_disc", 0.052, 0.018, ax, ay, -0.07, led_white, seg=16, parent=hinge))
    for sx in (-2.3, 0.0, 2.3):
        add(cyl("hinge_knuckle", 0.06, 0.36, sx, 3.36, 1.1, trim, axis="x", seg=14, bevel=0.012))
    # gas struts (body to awning underside)
    for sx in (-2.25, 2.25):
        a = (sx, 3.19, 1.16)
        b = (sx, 3.56, 2.72)
        m = l3(a, b, 0.6)
        add(rod("strut_barrel", a, m, 0.038, trim, seg=12))
        add(rod("strut_piston", l3(a, b, 0.46), b, 0.019, chrome, seg=10))
        add(box("strut_bracket_body", 0.13, 0.12, 0.15, sx, 3.18, 1.15, trim, bevel=0.025))
        add(sphere("strut_bracket_awn", 0.05, 0.05, 0.05, b[0], b[1], b[2], trim, segs=10, rings=8))

    # ---------------- deck ----------------
    add(box("deck_slab", 5.42, 0.1, 2.46, 0, 0.89, 2.3, trim, bevel=0.025))
    add(box("deck_surface", 5.26, 0.022, 2.3, 0, 0.945, 2.3, deck_wood, bevel=0.008))
    for gx in (-2.25, -1.6, -0.95, -0.3, 0.35, 1.0, 1.65, 2.25):
        add(box("deck_groove", 0.012, 0.006, 2.24, gx, 0.958, 2.3, deck_dark))
    # fascia with gold belt and LED
    add(box("fascia", 5.46, 0.86, 0.1, 0, 0.53, 3.52, trim, bevel=0.03, rx=-0.14))
    add(box("fascia_gold", 5.3, 0.06, 0.025, 0, 0.78, 3.59, gold, bevel=0.008, rx=-0.14))
    add(box("fascia_led", 5.18, 0.026, 0.028, 0, 0.17, 3.61, led, bevel=0.006, rx=-0.14))
    for sx in (-2.72, 2.72):
        add(box("deck_skirt", 0.07, 0.8, 2.38, sx, 0.54, 2.3, trim, bevel=0.02))
        add(box("deck_skirt_led", 0.02, 0.03, 2.2, sx + (0.045 if sx > 0 else -0.045), 0.16, 2.3, led, bevel=0.005))
    # supports under deck
    for sx in (-2.3, 2.3):
        add(box("deck_leg", 0.08, 0.82, 0.08, sx, 0.41, 3.1, trim))
        add(rod("deck_brace", (sx, 0.08, 3.0), (sx, 0.86, 1.5), 0.028, trim, seg=8))
    for sx in (-1.9, 1.9):
        add(box("deck_under_beam", 0.08, 0.12, 2.2, sx, 0.79, 2.3, trim))

    # ---------------- steps ----------------
    step_cx = 1.55
    for k in range(1, 5):
        ty = 0.94 - k * 0.19
        tz = 3.66 + (k - 1) * 0.3
        add(box("step_tread", 1.5, 0.07, 0.32, step_cx, ty, tz, trim, bevel=0.02))
        add(box("step_nosing", 1.42, 0.018, 0.022, step_cx, ty + 0.045, tz + 0.15, led, bevel=0.004))
        add(box("step_riser", 1.46, 0.14, 0.035, step_cx, ty - 0.1, tz - 0.135, deck_dark))
    for sx in (step_cx - 0.72, step_cx + 0.72):
        add(rod("step_stringer", (sx, 0.9, 3.56), (sx, 0.08, 4.78), 0.038, trim, seg=8))
        add(box("step_foot", 0.09, 0.04, 0.4, sx, 0.02, 4.55, shell_dark))
    # slim handrails
    for sx in (step_cx - 0.78, step_cx + 0.78):
        add(tube("handrail", [(sx, 1.92, 3.66), (sx, 1.55, 4.1), (sx, 1.21, 4.58)], [0.032, 0.032, 0.032], trim, seg=10, samples=4))
        add(rod("handrail_post_top", (sx, 0.94, 3.63), (sx, 1.9, 3.63), 0.028, trim, seg=8))
        add(rod("handrail_post_bottom", (sx, 0.26, 4.5), (sx, 1.2, 4.5), 0.028, trim, seg=8))
        add(sphere("handrail_cap", 0.042, 0.042, 0.042, sx, 1.94, 3.64, gold, segs=10, rings=8))

    # ---------------- simulator ----------------
    # impact screen
    add(box("impact_bezel", 3.18, 2.02, 0.1, 0, 2.26, -0.9, trim, bevel=0.035))
    screen = plane("screen_impact", 2.86, 1.68, 0, 2.26, -0.842, screen_ph)
    for sx in (-1.47, 1.47):
        add(box("screen_tension_side", 0.025, 1.78, 0.035, sx, 2.26, -0.835, chrome, bevel=0.006))
    add(box("screen_tension_bottom", 2.96, 0.03, 0.035, 0, 1.39, -0.835, chrome, bevel=0.006))
    add(box("screen_tension_top", 2.96, 0.03, 0.035, 0, 3.13, -0.835, chrome, bevel=0.006))
    add(cyl("screen_roll", 0.075, 3.25, 0, 3.24, 0.74, trim, axis="x", seg=16, bevel=0.012))
    for sx in (-1.66, 1.66):
        add(box("screen_roll_bracket", 0.1, 0.18, 0.16, sx, 3.22, 0.7, trim, bevel=0.02))
    # side screens on angled mounts
    left_p = empty("side_left_mount", -2.02, 1.47, -0.9, ry=0.2)
    add(box("side_left_housing", 0.86, 1.52, 0.06, 0, 0.76, 0, trim, bevel=0.03, parent=left_p))
    plane("screen_side_l", 0.7, 1.35, 0, 0.76, 0.036, screen_ph, parent=left_p)
    add(box("side_left_arm", 0.08, 0.08, 0.24, 0.38, 1.3, -0.12, trim, parent=left_p, bevel=0.015))
    right_p = empty("side_right_mount", 2.02, 1.47, -0.9, ry=-0.2)
    add(box("side_right_housing", 0.86, 1.52, 0.06, 0, 0.76, 0, trim, bevel=0.03, parent=right_p))
    plane("screen_side_r", 0.7, 1.35, 0, 0.76, 0.036, screen_ph, parent=right_p)
    add(box("side_right_arm", 0.08, 0.08, 0.24, -0.38, 1.3, -0.12, trim, parent=right_p, bevel=0.015))
    # hitting mat
    add(box("mat_base", 2.92, 0.055, 1.92, 0, 0.972, 1.0, mat_base, bevel=0.03))
    add(box("mat_turf_edge", 2.4, 0.03, 1.62, 0, 1.005, 0.94, turf_dark, bevel=0.015))
    add(box("mat_turf", 2.14, 0.018, 1.36, 0, 1.022, 0.9, turf_light, bevel=0.008))
    add(cyl("tee_holder_a", 0.036, 0.028, -0.08, 1.038, 0.57, rubber, seg=12, bevel=0.008))
    add(cyl("tee_holder_b", 0.036, 0.028, 0.28, 1.038, 0.62, rubber, seg=12, bevel=0.008))
    # launch monitor
    add(cyl("monitor_base", 0.22, 0.035, 1.2, 0.972, 2.08, monitor, seg=22, bevel=0.015))
    add(cyl("monitor_pole", 0.03, 0.6, 1.2, 1.27, 2.08, monitor, seg=12))
    add(box("monitor_head", 0.4, 0.27, 0.28, 1.2, 1.64, 2.08, monitor, bevel=0.055, rx=-0.18))
    add(cyl("monitor_lens_ring", 0.062, 0.03, 1.2, 1.65, 2.225, chrome, axis="z", seg=18, bevel=0.008))
    add(cyl("monitor_lens", 0.047, 0.034, 1.2, 1.65, 2.232, glass_dark, axis="z", seg=18))
    add(cyl("monitor_led", 0.011, 0.01, 1.325, 1.71, 2.22, led, axis="z", seg=8))
    add(tube("monitor_cable", [(1.2, 1.0, 1.9), (1.42, 0.99, 1.72), (1.5, 0.99, 1.35), (1.35, 0.99, 1.15), (1.0, 0.99, 1.12)], 0.014, black, seg=8, samples=5))
    # projector
    add(cyl("projector_plate", 0.07, 0.025, 0, 3.3, 0.42, monitor, seg=16))
    add(cyl("projector_neck", 0.028, 0.13, 0, 3.24, 0.42, monitor, seg=10))
    add(box("projector_body", 0.5, 0.14, 0.37, 0, 3.16, 0.42, monitor, bevel=0.035))
    add(cyl("projector_lens_ring", 0.055, 0.035, 0.12, 3.155, 0.615, chrome, axis="z", seg=16, bevel=0.008))
    add(cyl("projector_lens", 0.04, 0.04, 0.12, 3.155, 0.622, glass_dark, axis="z", seg=16))
    for vx in (-0.16, 0.16):
        add(box("projector_vent", 0.07, 0.01, 0.2, vx, 3.23, 0.4, black))

    # ---------------- golf bags ----------------
    def build_bag(name, bx, bz, yaw, anchor_name):
        bag = empty(name, bx, 0.94, bz, ry=yaw)
        add(lathe(name + "_body", [(0.0, 0.0), (0.15, 0.0), (0.172, 0.03), (0.19, 0.36), (0.185, 0.72), (0.168, 0.9), (0.0, 0.9)], 0, 0, 0, bag_body, seg=20, parent=bag))
        add(box(name + "_base", 0.33, 0.035, 0.33, 0, 0.02, 0, bag_dark, bevel=0.02, parent=bag))
        add(cyl(name + "_collar", 0.178, 0.085, 0, 0.915, 0, bag_dark, seg=20, bevel=0.015, parent=bag))
        add(cyl(name + "_band", 0.194, 0.07, 0, 0.69, 0, gold, seg=20, bevel=0.012, parent=bag))
        add(box(name + "_pocket", 0.27, 0.33, 0.12, 0, 0.4, 0.175, bag_dark, bevel=0.055, parent=bag))
        add(box(name + "_zip", 0.22, 0.016, 0.025, 0, 0.53, 0.228, gold, bevel=0.006, parent=bag))
        add(box(name + "_side_pocket_l", 0.09, 0.26, 0.17, -0.17, 0.36, 0.02, bag_dark, bevel=0.04, parent=bag))
        add(box(name + "_side_pocket_r", 0.09, 0.26, 0.17, 0.17, 0.36, 0.02, bag_dark, bevel=0.04, parent=bag))
        add(tube(name + "_handle", [(-0.09, 0.86, -0.06), (-0.04, 0.99, -0.11), (0.04, 0.99, -0.11), (0.09, 0.86, -0.06)], 0.024, leather, seg=8, samples=5, parent=bag))
        for sx in (-1, 1):
            add(rod(name + "_leg", (sx * 0.07, 0.72, -0.12), (sx * 0.27, 0.035, -0.3), 0.017, chrome, seg=8, parent=bag))
            add(box(name + "_leg_foot", 0.06, 0.035, 0.16, sx * 0.27, 0.02, -0.33, rubber, bevel=0.012, parent=bag))
        add(rod(name + "_leg_strut", (-0.2, 0.28, -0.22), (0.2, 0.28, -0.22), 0.014, trim, seg=8, parent=bag))
        # five clubs
        for i in range(5):
            x0 = (i - 2) * 0.052
            z0 = ((i % 2) - 0.5) * 0.07
            x1 = x0 + (i - 2) * 0.1 + 0.02 * math.sin(i * 1.7)
            z1 = z0 + ((i % 2) * 0.12 - 0.06)
            y1 = 1.62 + 0.08 * math.sin(i * 2.1 + 0.5)
            add(rod(name + "_shaft", (x0, 0.86, z0), (x1, y1, z1), 0.012, chrome, seg=8, parent=bag))
            add(rod(name + "_grip", l3((x0, 0.86, z0), (x1, y1, z1), 0.72), (x1, y1, z1), 0.018, leather, seg=8, parent=bag))
            if i < 2:
                add(sphere(name + "_headcover", 0.115, 0.075, 0.085, x1, y1 + 0.05, z1, gold if i == 0 else bag_dark, segs=14, rings=10, parent=bag))
            else:
                add(box(name + "_iron", 0.085, 0.03, 0.05, x1 + 0.035, y1 + 0.035, z1, chrome, bevel=0.014, rz=-0.35, parent=bag))
        plane(anchor_name, 1.0, 1.0, 0, 0.46, 0.238, livery_ph, parent=bag)

    build_bag("bag_left", -1.88, 1.62, 0.25, "livery_bag_l")
    build_bag("bag_right", 2.06, 1.45, -0.3, "livery_bag_r")

    # ---------------- potted plants on deck corners ----------------
    def build_plant(px, pz, seed):
        rng = random.Random(seed)
        add(lathe("pot", [(0.0, 0.0), (0.115, 0.0), (0.13, 0.03), (0.17, 0.3), (0.185, 0.36), (0.168, 0.365), (0.0, 0.365)], px, 0.94, pz, ceramic, seg=20))
        add(cyl("pot_band", 0.174, 0.035, px, 0.94 + 0.32, pz, gold_soft, seg=20, bevel=0.008))
        add(cyl("pot_soil", 0.158, 0.02, px, 0.94 + 0.355, pz, soil, seg=18))
        # stems and umbrella leaves using tubes
        for i in range(8):
            ang = (i / 8) * math.pi * 2 + rng.random() * 0.5
            out = 0.18 + rng.random() * 0.15
            tip_y = 0.94 + 0.72 + rng.random() * 0.22
            p0 = (px + math.cos(ang) * 0.05, 0.94 + 0.34, pz + math.sin(ang) * 0.05)
            p1 = (px + math.cos(ang) * out * 0.55, 0.94 + 0.56, pz + math.sin(ang) * out * 0.55)
            p2 = (px + math.cos(ang) * out, tip_y, pz + math.sin(ang) * out)
            add(tube("stem", [p0, p1, p2], [0.012, 0.01, 0.006], leaf_b, seg=6, samples=4))
            add(sphere("leaf_blade", 0.11, 0.035, 0.06, p2[0], p2[1], p2[2], [leaf_a, leaf_b, leaf_c][i % 3], segs=12, rings=8, ry_rot=ang, rz_rot=-0.5))

    for px, pz, seed in ((-2.42, 3.04, 1), (2.4, 3.04, 2)):
        build_plant(px, pz, seed)

    # ---------------- finalise ----------------
    static_objs = list(static)
    for o in static_objs:
        bake(o)
    body = join_objs(static_objs, "trailer_body")
    export_glb("trailer_open.glb")
    return body


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("trailer_front.png", cam=(3.6, 3.9, 12.5), target=(-1.4, 2.3, 1.2), lens=38, res=(1280, 860))
        render_preview("trailer_side.png", cam=(8.5, 3.2, 8.5), target=(-1.2, 2.2, 1.0), lens=42, res=(1280, 860))
        render_preview("trailer_close.png", cam=(-1.4, 2.6, 5.2), target=(-2.0, 2.2, 0.4), lens=42, res=(1280, 860))
