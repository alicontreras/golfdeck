"""Builds pilots/shared/models/venue_festival.glb — sculpted mountain ridges,
glamping tents and meadow boulders for the festivals venue."""

import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, export_glb, ico, join_objs, lathe, mat, render_preview, reset_scene, rod, sphere, torus, tube)


def make_ridge(name, peaks, x0, x1, z0, z1, nx, nz, snow_line, mats, seed=1):
    """Heightfield ridge with per-face rock/snow materials."""
    rng = random.Random(seed)
    xs = [x0 + (x1 - x0) * i / nx for i in range(nx + 1)]
    zs = [z0 + (z1 - z0) * j / nz for j in range(nz + 1)]
    verts = []
    for j, z in enumerate(zs):
        row = []
        for i, x in enumerate(xs):
            h = 0.0
            for (px, pz, ph, sx, sz) in peaks:
                h += ph * math.exp(-(((x - px) ** 2) / (2 * sx * sx) + ((z - pz) ** 2) / (2 * sz * sz)))
            # ridged detail noise
            h += 0.18 * math.sin(x * 0.9 + z * 0.4 + seed) + 0.12 * math.sin(x * 2.1 - z * 0.8 + seed * 2)
            # taper to ground at the front edge
            edge = min(1.0, (z - z0) / 2.6) * min(1.0, (z1 - z) / 2.0)
            h = max(0.0, h * max(0.0, edge))
            row.append((x, h, z))
        verts.append(row)
    bm = bmesh.new()
    bv = [[bm.verts.new((x, -z, h)) for (x, h, z) in row] for row in verts]
    rock, rock_hi, snow = mats
    faces = []
    for j in range(nz):
        for i in range(nx):
            a, b, c, d = bv[j][i], bv[j][i + 1], bv[j + 1][i + 1], bv[j + 1][i]
            for tri in ((a, b, c), (a, c, d)):
                f = bm.faces.new(tri)
                center_h = sum(v.co.z for v in tri) / 3.0
                fn = (tri[1].co - tri[0].co).cross(tri[2].co - tri[0].co)
                if fn.z < 0:
                    fn = -fn
                fn.normalize()
                if center_h > snow_line + 0.45 * math.sin(tri[0].co.x * 1.7 + tri[0].co.y * 0.8):
                    f.material_index = 2
                elif fn.x > 0.16:
                    f.material_index = 1
                else:
                    f.material_index = 0
                faces.append(f)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for m in mats:
        mesh.materials.append(m)
    for p in mesh.polygons:
        p.use_smooth = False
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def build():
    reset_scene()
    rock = mat("mountain_rock", "#68766c", 0.0, 0.96)
    rock_hi = mat("mountain_rock_hi", "#8b988b", 0.0, 0.94)
    snow = mat("mountain_snow", "#f3e7d2", 0.0, 0.72)
    rock_back = mat("mountain_rock_back", "#7a877c", 0.0, 0.98)
    rock_back_hi = mat("mountain_rock_back_hi", "#9aa695", 0.0, 0.96)
    snow_back = mat("mountain_snow_back", "#f6ecda", 0.0, 0.75)
    canvas = mat("tent_canvas", "#efe3cb", 0.0, 0.9)
    canvas_gold = mat("tent_gold", "#c9a24a", 0.1, 0.82)
    canvas_shadow = mat("tent_shadow", "#b8a98c", 0.0, 0.92)
    interior = mat("tent_interior", "#3d3a30", 0.0, 0.95)
    wood = mat("tent_wood", "#6b5138", 0.0, 0.9)
    rope = mat("tent_rope", "#d9c9a8", 0.0, 0.85)
    boulder = mat("boulder", "#b3a58e", 0.0, 0.98)
    boulder_hi = mat("boulder_hi", "#c8bba4", 0.0, 0.96)
    leaf = mat("meadow_bush", "#3d6345", 0.0, 0.95)

    objs = []

    def add(o):
        objs.append(o)
        return o

    # back range
    back_peaks = [(-16, -36, 7.0, 2.6, 3.0), (-9, -38.5, 9.2, 2.8, 3.2), (-1.5, -37, 7.8, 2.5, 2.9), (5.5, -39, 9.6, 2.9, 3.2), (12.5, -36.5, 7.4, 2.6, 3.0), (18.5, -37, 6.2, 2.4, 2.8)]
    add(make_ridge("ridge_back", back_peaks, -24, 24, -45, -31, 54, 12, 6.9, (rock_back, rock_back_hi, snow_back), seed=7))
    # front range
    front_peaks = [(-13.2, -27.8, 5.5, 2.0, 2.3), (-7.2, -29.2, 7.3, 2.1, 2.5), (-1.0, -28, 5.8, 1.9, 2.2), (5.2, -29.5, 7.7, 2.2, 2.5), (11.4, -27.8, 5.7, 2.0, 2.3)]
    add(make_ridge("ridge_front", front_peaks, -21, 21, -34, -23.2, 48, 12, 5.35, (rock, rock_hi, snow), seed=3))

    # ---------------- glamping tents ----------------
    def build_tent(tx, tz, roof_mat, scale=1.0, seed=1):
        r = 1.05 * scale
        # low platform
        add(cyl("tent_platform", r * 1.16, 0.14, tx, 0.07, tz, wood, seg=10, bevel=0.02))
        # canvas walls with slight bulge via lathe
        add(lathe("tent_wall", [(0.0, 0.12), (r, 0.12), (r * 1.03, 0.6), (r * 0.96, 1.15), (r * 0.8, 1.55), (0.0, 1.55)], tx, 0, tz, canvas, seg=12))
        # roof cone with overhang
        add(lathe("tent_roof", [(0.0, 1.45), (r * 1.12, 1.42), (r * 0.82, 1.76), (r * 0.42, 2.05), (r * 0.08, 2.2), (0.0, 2.22)], tx, 0, tz, roof_mat, seg=12))
        # scalloped valance
        for k in range(12):
            a = k * math.pi / 6
            add(sphere("valance", 0.19 * scale, 0.12 * scale, 0.05, tx + math.cos(a) * r * 1.04, 1.36, tz + math.sin(a) * r * 1.04, roof_mat, segs=10, rings=6, ry_rot=-a))
        # dark open doorway (front = +Z)
        add(box("tent_door", 0.48 * scale, 0.95 * scale, 0.08, tx, 0.62, tz + r * 0.97, interior, bevel=0.02))
        add(tube("tent_door_flap_l", [(tx - 0.24 * scale, 0.14, tz + r * 1.03), (tx - 0.36 * scale, 0.62, tz + r * 1.06), (tx - 0.16 * scale, 1.05, tz + r * 0.99)], 0.035 * scale, canvas_shadow, seg=6, samples=4))
        add(tube("tent_door_flap_r", [(tx + 0.24 * scale, 0.14, tz + r * 1.03), (tx + 0.36 * scale, 0.62, tz + r * 1.06), (tx + 0.16 * scale, 1.05, tz + r * 0.99)], 0.035 * scale, canvas_shadow, seg=6, samples=4))
        # centre pole tip
        add(cyl("tent_pole", 0.035 * scale, 0.45, tx, 2.36, tz, wood, seg=8))
        add(sphere("tent_knob", 0.065 * scale, 0.065 * scale, 0.065 * scale, tx, 2.6, tz, wood, segs=10, rings=6))
        # guy ropes and pegs
        for k in range(6):
            a = k * math.pi / 3 + 0.35
            top = (tx + math.cos(a) * r * 0.7, 1.86, tz + math.sin(a) * r * 0.7)
            peg = (tx + math.cos(a) * r * 2.0, 0.04, tz + math.sin(a) * r * 2.0)
            add(rod("guy_rope", top, peg, 0.012 * scale, rope, seg=6))
            add(sphere("tent_peg", 0.055, 0.03, 0.055, peg[0], 0.03, peg[2], wood, segs=8, rings=6))

    build_tent(-9.8, -8.2, canvas_gold, 1.08, 1)
    build_tent(8.9, -8.6, canvas, 1.0, 2)

    # ---------------- meadow boulders ----------------
    for i, (rx, rz, rs) in enumerate(((-9.3, -4.0, 0.55), (-8.4, -4.5, 0.32), (8.2, -4.2, 0.5), (9.0, -4.8, 0.3), (-6.4, 5.6, 0.28))):
        add(ico("boulder_main", 1.0, rx, rs * 0.42, rz, boulder, subdiv=2, scale=(rs * 1.3, rs * 0.72, rs), jitter=0.22, seed=10 + i))
        add(ico("boulder_top", 1.0, rx + rs * 0.15, rs * 0.68, rz - rs * 0.1, boulder_hi, subdiv=2, scale=(rs * 0.72, rs * 0.45, rs * 0.6), jitter=0.2, seed=30 + i))

    for o in objs:
        bake(o)
    join_objs(objs, "venue_festival")
    export_glb("venue_festival.glb")


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        render_preview("venue_festival.png", cam=(1.2, 3.4, 12.0), target=(0, 3.6, -20), lens=34, res=(1300, 820))
