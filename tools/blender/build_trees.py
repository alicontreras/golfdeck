"""Builds pilots/shared/models/trees.glb — three Blender tree types (pine,
cypress, broadleaf) normalised to 1 m height, split into trunk / foliage /
foliage highlight meshes so the scene can instance them."""

import math
import os
import random
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(__file__))
from common import (bake, box, cyl, export_glb, ico, join_objs, mat, render_preview, reset_scene, rod, sphere, tube)

TREES_OBJS = []


def build():
    reset_scene()
    bark = mat("bark", "#5a4632", 0.0, 0.9)
    bark_dark = mat("bark_dark", "#3f3123", 0.0, 0.92)
    pine_m = mat("pine_foliage", "#2b5137", 0.0, 0.92)
    pine_hi = mat("pine_foliage_hi", "#3f6c49", 0.0, 0.9)
    cyp_m = mat("cypress_foliage", "#1f3d2a", 0.0, 0.92)
    cyp_hi = mat("cypress_foliage_hi", "#2f573c", 0.0, 0.9)
    leaf_m = mat("leaf_foliage", "#305c3c", 0.0, 0.9)
    leaf_hi = mat("leaf_foliage_hi", "#4a7a4d", 0.0, 0.88)

    # ---------------- pine ----------------
    trunk = []
    fol = []
    hi = []
    trunk.append(cyl("pine_trunk_main", 0.036, 0.62, 0, 0.31, 0, bark, r2=0.016, seg=12))
    for i in range(4):
        a = i * 1.8
        trunk.append(tube("pine_branch", [(0, 0.28 + i * 0.07, 0), (0.07 * math.cos(a), 0.36 + i * 0.08, 0.07 * math.sin(a)), (0.14 * math.cos(a), 0.38 + i * 0.085, 0.14 * math.sin(a))], [0.016, 0.011, 0.005], bark_dark, seg=6, samples=3))
    tiers = 5
    rng = random.Random(11)
    for k in range(tiers):
        f = k / (tiers - 1)
        y = 0.34 + f * 0.56
        r = 0.25 * (1 - f * 0.78)
        # central bough pad
        fol.append(ico("pine_tier_core", 1.0, 0, y, 0, pine_m, subdiv=2 if k < 3 else 1, scale=(r, r * 0.42, r), jitter=0.13, seed=40 + k))
        n = 3
        for j in range(n):
            a = (j / n) * math.pi * 2 + k * 0.9 + rng.random() * 0.3
            rr = r * (0.55 + rng.random() * 0.2)
            px = math.cos(a) * r * 0.58
            pz = math.sin(a) * r * 0.58
            py = y - 0.015 - rng.random() * 0.025
            target = hi if (k + j) % 3 == 0 else fol
            target.append(ico("pine_tier_pad", 1.0, px, py, pz, pine_m if target is fol else pine_hi, subdiv=1, scale=(rr, rr * 0.38, rr), jitter=0.16, seed=100 + k * 7 + j))
    # tip
    fol.append(ico("pine_tip", 1.0, 0, 0.97, 0, pine_m, subdiv=1, scale=(0.045, 0.065, 0.045), jitter=0.1, seed=9))
    for objs, name in ((trunk, "pine_trunk"), (fol, "pine_foliage"), (hi, "pine_foliage_hi")):
        for o in objs:
            bake(o)
        TREES_OBJS.append(join_objs(objs, name))

    # ---------------- cypress ----------------
    trunk = [cyl("cyp_trunk", 0.03, 0.26, 0, 0.13, 0, bark, r2=0.018, seg=10)]
    fol = []
    hi = []
    rng = random.Random(23)
    levels = [(0.15, 0.08), (0.3, 0.118), (0.48, 0.108), (0.66, 0.084), (0.82, 0.052), (0.955, 0.02)]
    for i, (y, r) in enumerate(levels):
        fol.append(ico("cyp_core", 1.0, 0, y, 0, cyp_m, subdiv=2 if i in (1, 2, 3) else 1, scale=(r, 0.095 + r * 0.3, r), jitter=0.12, seed=60 + i))
        for j in range(2):
            a = j * 2.6 + i * 0.9
            target = hi if (i + j) % 3 == 0 else fol
            target.append(ico("cyp_tuft", 1.0, math.cos(a) * r * 0.5, y + rng.random() * 0.04 - 0.02, math.sin(a) * r * 0.5, cyp_hi if target is hi else cyp_m, subdiv=1, scale=(r * 0.64, r * 0.72 + 0.03, r * 0.64), jitter=0.16, seed=200 + i * 5 + j))
    for objs, name in ((trunk, "cypress_trunk"), (fol, "cypress_foliage"), (hi, "cypress_foliage_hi")):
        for o in objs:
            bake(o)
        TREES_OBJS.append(join_objs(objs, name))

    # ---------------- broadleaf ----------------
    trunk = []
    trunk.append(cyl("broad_trunk_main", 0.045, 0.5, 0, 0.25, 0, bark, r2=0.03, seg=14))
    rng = random.Random(37)
    branches = [
        [(0, 0.42, 0), (0.12, 0.55, 0.05), (0.24, 0.64, 0.1)],
        [(0, 0.4, 0), (-0.14, 0.53, 0.06), (-0.27, 0.63, 0.08)],
        [(0, 0.44, 0), (0.03, 0.58, -0.12), (0.08, 0.68, -0.25)],
        [(0, 0.38, 0), (-0.02, 0.5, 0.14), (-0.03, 0.6, 0.28)],
    ]
    for i, pts in enumerate(branches):
        trunk.append(tube("broad_branch", pts, [0.032, 0.022, 0.011], bark, seg=8, samples=4))
        trunk.append(tube("broad_twig", [pts[1], (pts[2][0] + rng.uniform(-.06, .06), pts[2][1] + 0.08, pts[2][2] + rng.uniform(-.06, .06))], [0.015, 0.006], bark_dark, seg=6, samples=3))
    fol = []
    hi = []
    canopy = [
        (0, 0.78, 0, 0.37, fol),
        (-0.2, 0.72, 0.12, 0.27, hi),
        (0.22, 0.72, 0.08, 0.27, fol),
        (0.04, 0.75, -0.22, 0.28, fol),
        (-0.12, 0.68, -0.16, 0.23, hi),
        (0.14, 0.88, -0.02, 0.25, hi),
        (-0.13, 0.88, 0.1, 0.22, fol),
        (0.26, 0.62, -0.08, 0.2, fol),
        (0.0, 0.96, 0.08, 0.2, fol),
        (0.08, 0.64, 0.24, 0.2, hi),
    ]
    for i, (x, y, z, r, target) in enumerate(canopy):
        target.append(ico("broad_cluster", 1.0, x, y, z, leaf_hi if target is hi else leaf_m, subdiv=2, scale=(r * 1.1, r * 0.92, r * 1.05), jitter=0.17, seed=300 + i * 3))
    for objs, name in ((trunk, "broad_trunk"), (fol, "broad_foliage"), (hi, "broad_foliage_hi")):
        for o in objs:
            bake(o)
        TREES_OBJS.append(join_objs(objs, name))

    export_glb("trees.glb")


if __name__ == "__main__":
    build()
    if os.environ.get("GD_PREVIEW", "1") == "1":
        # lay copies out for a lineup preview
        for i, o in enumerate(TREES_OBJS):
            o.location.x += (i // 3) * 1.1
        render_preview("trees.png", cam=(2.2, 1.3, 5.2), target=(1.1, 0.5, 0), lens=45, res=(1200, 700))
