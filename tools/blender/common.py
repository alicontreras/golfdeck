"""Shared helpers for the GolfDeck Blender model builders.

All builders author geometry in Three.js-style coordinates
(x right, y up, z toward the camera / front) and convert to Blender's
Blender coordinates (x, -z, y) so the exported glTF lands in the scene
with up = Y and the front facing +Z.
"""

import math
import os
import random

import bmesh
import bpy
from mathutils import Matrix, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MODELS_DIR = os.path.join(ROOT, "pilots", "shared", "models")
PREVIEW_DIR = os.environ.get("GD_PREVIEW_DIR", os.path.join(os.path.dirname(__file__), "previews"))


# ---------- colour & materials ----------

def _lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def col(value):
    """sRGB hex (#rrggbb) or linear-ish tuple -> linear RGBA tuple."""
    if isinstance(value, str):
        h = value.lstrip("#")
        r, g, b = (int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
        return (_lin(r), _lin(g), _lin(b), 1.0)
    if len(value) == 4:
        return tuple(value)
    r, g, b = value
    return (r, g, b, 1.0)


_MATS = {}


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _MATS.clear()


def mat(name, color, metallic=0.0, roughness=0.6, emission=None, emission_strength=0.0, alpha=1.0, transmission=0.0, ior=1.45):
    if name in _MATS:
        return _MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = col(color)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["IOR"].default_value = ior
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if hasattr(m, "blend_method"):
            m.blend_method = "BLEND"
        try:
            m.surface_render_method = "DITHERED"
        except Exception:
            pass
    if transmission > 0.0 and "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if emission is not None:
        for iname in ("Emission Color", "Emission"):
            if iname in bsdf.inputs:
                bsdf.inputs[iname].default_value = col(emission)
                break
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    _MATS[name] = m
    return m


# ---------- low-level mesh helpers ----------

def _loc(x, y, z):
    return (x, -z, y)


def _euler(rx, ry, rz):
    # Three Euler XYZ -> Blender XYZ equivalent for single/combined use via conjugation
    return (rx, -rz, ry)


def _finish_mesh(name, bm, m=None, x=0.0, y=0.0, z=0.0, rx=0.0, ry=0.0, rz=0.0, parent=None, smooth=True, sharp=None, flat=False):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if m is not None:
        mesh.materials.append(m)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = _loc(x, y, z)
    obj.rotation_mode = "XYZ"
    obj.rotation_euler = _euler(rx, ry, rz)
    if parent is not None:
        obj.parent = parent
    if flat:
        for p in mesh.polygons:
            p.use_smooth = False
    elif smooth:
        for p in mesh.polygons:
            p.use_smooth = True
        if sharp is not None:
            mesh.set_sharp_from_angle(angle=math.radians(sharp))
    return obj


def box(name, sx, sy, sz, x=0.0, y=0.0, z=0.0, m=None, bevel=0.0, seg=1, rx=0.0, ry=0.0, rz=0.0, parent=None, sharp=38.0):
    """Box with dimensions sx (X), sy (height Y), sz (depth Z) in Three axes."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=(sx, sz, sy), verts=bm.verts)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(bevel, min(sx, sy, sz) * 0.45), segments=seg, profile=0.5, affect="EDGES")
    return _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=bevel > 0, sharp=sharp if bevel > 0 else None)


def cyl(name, r, depth, x=0.0, y=0.0, z=0.0, m=None, r2=None, seg=20, axis="y", bevel=0.0, rx=0.0, ry=0.0, rz=0.0, parent=None, sharp=40.0, caps=True):
    """Cylinder/cone along Three Y by default; axis='x' or 'z' rotates it."""
    bm = bmesh.new()
    r_top = r if r2 is None else r2
    bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r, radius2=r_top, depth=depth)
    if bevel > 0.0:
        rim_edges = [e for e in bm.edges if any(len(f.verts) > 4 for f in e.link_faces) and len(e.link_faces) == 2]
        if rim_edges:
            bmesh.ops.bevel(bm, geom=rim_edges, offset=bevel, segments=2, profile=0.5, affect="EDGES")
    if axis == "x":
        rx = rx + 0.0
        rz = rz + math.pi / 2
    elif axis == "z":
        rx = rx + math.pi / 2
    return _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=True, sharp=sharp)


def sphere(name, rx, ry=None, rz=None, x=0.0, y=0.0, z=0.0, m=None, segs=20, rings=12, parent=None, sharp=None, rx_rot=0.0, ry_rot=0.0, rz_rot=0.0):
    if ry is None:
        ry = rx
    if rz is None:
        rz = rx
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    bmesh.ops.scale(bm, vec=(rx, rz, ry), verts=bm.verts)
    return _finish_mesh(name, bm, m, x, y, z, rx_rot, ry_rot, rz_rot, parent, smooth=True, sharp=sharp)


def ico(name, r=1.0, x=0.0, y=0.0, z=0.0, m=None, subdiv=2, scale=None, jitter=0.0, seed=1, parent=None, flat=False, rx=0.0, ry=0.0, rz=0.0):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0)
    rng = random.Random(seed)
    if jitter > 0.0:
        for v in bm.verts:
            v.co *= 1.0 + (rng.random() - 0.5) * 2.0 * jitter
    sx, sy, sz = scale if scale else (r, r, r)
    bmesh.ops.scale(bm, vec=(sx, sz, sy), verts=bm.verts)
    return _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=not flat, flat=flat)


def torus(name, R, r, x=0.0, y=0.0, z=0.0, m=None, seg_major=24, seg_minor=10, rx=0.0, ry=0.0, rz=0.0, parent=None, scale=None):
    """Torus in the horizontal XZ plane by default (axis = Three Y)."""
    bm = bmesh.new()
    rings = []
    for i in range(seg_major):
        a = 2 * math.pi * i / seg_major
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(seg_minor):
            b = 2 * math.pi * j / seg_minor
            rr = R + r * math.cos(b)
            # Three coords: x = rr*ca, y = r*sin(b), z = rr*sa -> Blender (x, -z, y)
            ring.append(bm.verts.new((rr * ca, -rr * sa, r * math.sin(b))))
        rings.append(ring)
    for i in range(seg_major):
        a = rings[i]
        b = rings[(i + 1) % seg_major]
        for j in range(seg_minor):
            j2 = (j + 1) % seg_minor
            bm.faces.new((a[j], a[j2], b[j2], b[j]))
    bm.normal_update()
    obj = _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=True)
    if scale:
        obj.scale = (scale[0], scale[2], scale[1])
    return obj


def lathe(name, profile, x=0.0, y=0.0, z=0.0, m=None, seg=24, parent=None, sharp=None, caps=True):
    """Surface of revolution around Three Y. profile = [(radius, y), ...] bottom to top."""
    bm = bmesh.new()
    rows = []
    for (rad, py) in profile:
        if rad <= 1e-5:
            rows.append([bm.verts.new((0.0, 0.0, py))])
        else:
            ring = []
            for i in range(seg):
                a = 2 * math.pi * i / seg
                ring.append(bm.verts.new((rad * math.cos(a), -rad * math.sin(a), py)))
            rows.append(ring)
    for k in range(len(rows) - 1):
        a, b = rows[k], rows[k + 1]
        if len(a) == 1 and len(b) == 1:
            continue
        if len(a) == 1:
            for i in range(seg):
                bm.faces.new((a[0], b[(i + 1) % seg], b[i]))
        elif len(b) == 1:
            for i in range(seg):
                bm.faces.new((a[i], a[(i + 1) % seg], b[0]))
        else:
            for i in range(seg):
                i2 = (i + 1) % seg
                bm.faces.new((a[i], a[i2], b[i2], b[i]))
    if caps:
        if len(rows[0]) > 1:
            bm.faces.new(list(reversed(rows[0])))
        if len(rows[-1]) > 1:
            bm.faces.new(rows[-1])
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    return _finish_mesh(name, bm, m, x, y, z, parent=parent, smooth=True, sharp=sharp)


def _sample_catmull(points, samples_per_seg=6):
    pts = [Vector(p) for p in points]
    if len(pts) < 3:
        out = []
        for i in range(len(pts) - 1):
            for s in range(samples_per_seg):
                t = s / samples_per_seg
                out.append(pts[i].lerp(pts[i + 1], t))
        out.append(pts[-1])
        return out
    ext = [pts[0] + (pts[0] - pts[1])] + pts + [pts[-1] + (pts[-1] - pts[-2])]
    out = []
    for i in range(1, len(ext) - 2):
        p0, p1, p2, p3 = ext[i - 1], ext[i], ext[i + 1], ext[i + 2]
        for s in range(samples_per_seg):
            t = s / samples_per_seg
            t2, t3 = t * t, t * t * t
            p = 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
            out.append(p)
    out.append(pts[-1])
    return out


def tube(name, points, radii, m=None, x=0.0, y=0.0, z=0.0, seg=10, samples=6, parent=None, caps=True, smooth=True, sharp=None, rx=0.0, ry=0.0, rz=0.0):
    """Smooth tapered tube along a Three-space polyline. radii = list or float."""
    pts = _sample_catmull(points, samples)
    if isinstance(radii, (int, float)):
        rr = [float(radii)] * len(pts)
    else:
        # resample radii linearly along original control points to sampled path
        n = len(radii)
        rr = []
        for i in range(len(pts)):
            u = i / max(1, len(pts) - 1) * (n - 1)
            k = min(n - 2, int(u))
            rr.append(radii[k] + (radii[k + 1] - radii[k]) * (u - k))
    bm = bmesh.new()
    rings = []
    tangents = []
    for i in range(len(pts)):
        if i == 0:
            t = pts[1] - pts[0]
        elif i == len(pts) - 1:
            t = pts[-1] - pts[-2]
        else:
            t = pts[i + 1] - pts[i - 1]
        if t.length < 1e-7:
            t = Vector((0, 0, 1))
        tangents.append(t.normalized())
    # initial normal
    t0 = tangents[0]
    ref = Vector((0, 0, 1)) if abs(t0.z) < 0.9 else Vector((1, 0, 0))
    n = t0.cross(ref).normalized()
    normals = [n]
    for i in range(1, len(pts)):
        t_prev, t_cur = tangents[i - 1], tangents[i]
        axis = t_prev.cross(t_cur)
        if axis.length > 1e-6:
            ang = t_prev.angle(t_cur)
            rot = Matrix.Rotation(ang, 3, axis.normalized())
            n = (rot @ normals[-1]).normalized()
        normals.append(n)
    for i, p in enumerate(pts):
        t = tangents[i]
        n = normals[i]
        b = t.cross(n).normalized()
        ring = []
        r = max(0.0005, rr[i])
        for k in range(seg):
            a = 2 * math.pi * k / seg
            off = n * (math.cos(a) * r) + b * (math.sin(a) * r)
            q = p + off
            ring.append(bm.verts.new((q.x, -q.z, q.y)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        a, b = rings[i], rings[i + 1]
        for k in range(seg):
            k2 = (k + 1) % seg
            bm.faces.new((a[k], a[k2], b[k2], b[k]))
    if caps:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    return _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=smooth, sharp=sharp)


def loft(name, points, widths, depths, m=None, x=0.0, y=0.0, z=0.0, seg=16, samples=5, parent=None, caps=True, smooth=True, sharp=None, rx=0.0, ry=0.0, rz=0.0):
    """Smooth elliptical loft along a Three-space centerline.
    widths = half-size along the local side axis, depths = half-size along the local front/back axis."""
    pts = _sample_catmull(points, samples)

    def _res(vals, n):
        if isinstance(vals, (int, float)):
            return [float(vals)] * n
        ln = len(vals)
        out = []
        for i in range(n):
            u = i / max(1, n - 1) * (ln - 1)
            k = min(ln - 2, int(u))
            out.append(vals[k] + (vals[k + 1] - vals[k]) * (u - k))
        return out

    ww = _res(widths, len(pts))
    dd = _res(depths, len(pts))
    bm = bmesh.new()
    rings = []
    ref = Vector((0.0, 0.0, 1.0))
    for i, p in enumerate(pts):
        if i == 0:
            t = pts[1] - pts[0]
        elif i == len(pts) - 1:
            t = pts[-1] - pts[-2]
        else:
            t = pts[i + 1] - pts[i - 1]
        if t.length < 1e-7:
            t = Vector((0, 1, 0))
        t.normalize()
        r = ref if abs(t.dot(ref)) < 0.92 else Vector((1.0, 0.0, 0.0))
        f = (r - t * t.dot(r)).normalized()
        s = t.cross(f).normalized()
        ring = []
        for k in range(seg):
            a = 2 * math.pi * k / seg
            q = p + s * (math.cos(a) * max(0.0006, ww[i])) + f * (math.sin(a) * max(0.0006, dd[i]))
            ring.append(bm.verts.new((q.x, -q.z, q.y)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        a, b = rings[i], rings[i + 1]
        for k in range(seg):
            k2 = (k + 1) % seg
            bm.faces.new((a[k], a[k2], b[k2], b[k]))
    if caps:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    return _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=smooth, sharp=sharp)


def plane(name, w, h, x=0.0, y=0.0, z=0.0, m=None, rx=0.0, ry=0.0, rz=0.0, parent=None, uv=True):
    """Quad in the local XZ plane facing +Z (Three), with UV 0..1."""
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap") if uv else None
    verts = [
        bm.verts.new((-w / 2, 0.0, -h / 2)),
        bm.verts.new((w / 2, 0.0, -h / 2)),
        bm.verts.new((w / 2, 0.0, h / 2)),
        bm.verts.new((-w / 2, 0.0, h / 2)),
    ]
    f = bm.faces.new(verts)
    if uv_layer:
        coords = [(0, 0), (1, 0), (1, 1), (0, 1)]
        for loop, c in zip(f.loops, coords):
            loop[uv_layer].uv = c
    bm.normal_update()
    obj = _finish_mesh(name, bm, m, x, y, z, rx, ry, rz, parent, smooth=False)
    return obj


def empty(name, x=0.0, y=0.0, z=0.0, rx=0.0, ry=0.0, rz=0.0, parent=None):
    obj = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(obj)
    obj.empty_display_size = 0.2
    obj.location = _loc(x, y, z)
    obj.rotation_mode = "XYZ"
    obj.rotation_euler = _euler(rx, ry, rz)
    if parent is not None:
        obj.parent = parent
    return obj


def text_mesh(name, text, size=0.3, depth=0.03, x=0.0, y=0.0, z=0.0, m=None, rx=0.0, ry=0.0, rz=0.0, parent=None, align="CENTER", font_path=None, extrude=0.02):
    curve = bpy.data.curves.new(name + "_curve", "FONT")
    curve.body = text
    curve.size = size
    curve.extrude = extrude
    curve.align_x = align
    curve.align_y = "CENTER"
    if font_path:
        curve.font = bpy.data.fonts.load(font_path)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    obj = bpy.context.object
    obj.name = name
    obj.location = _loc(x, y, z)
    obj.rotation_mode = "XYZ"
    obj.rotation_euler = _euler(rx, ry, rz)
    if parent is not None:
        obj.parent = parent
    if m is not None:
        obj.data.materials.append(m)
    obj.select_set(False)
    return obj


def rod(name, p1, p2, r, m=None, seg=12, parent=None, bevel=0.0):
    """Cylinder/rod between two Three-space points."""
    a = Vector(_loc(*p1))
    b = Vector(_loc(*p2))
    d = b - a
    length = d.length
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=r, depth=length)
    if bevel > 0:
        rim = [e for e in bm.edges if any(len(f.verts) > 4 for f in e.link_faces) and len(e.link_faces) == 2]
        if rim:
            bmesh.ops.bevel(bm, geom=rim, offset=min(bevel, r * 0.45), segments=2, profile=0.5, affect="EDGES")
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if m is not None:
        mesh.materials.append(m)
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = (a + b) * 0.5
    obj.rotation_mode = "XYZ"
    obj.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    if parent is not None:
        obj.parent = parent
    return obj


def bake(obj):
    """Bake object transform (and parent chain) into mesh data, reset to identity."""
    bpy.context.view_layer.update()
    mw = obj.matrix_world.copy()
    if obj.type == "MESH":
        obj.data.transform(mw)
        obj.data.update()
    obj.parent = None
    obj.matrix_world = Matrix.Identity(4)


def join_objs(objs, name):
    objs = [o for o in objs if o is not None]
    if not objs:
        return None
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    obj = bpy.context.object
    obj.name = name
    obj.select_set(False)
    return obj


def export_glb(filename, objs=None, apply=True):
    os.makedirs(MODELS_DIR, exist_ok=True)
    path = os.path.join(MODELS_DIR, filename)
    if objs is not None:
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        if objs:
            bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_apply=apply,
        export_yup=True,
        use_selection=objs is not None,
        export_animations=False,
        export_cameras=False,
        export_lights=False,
        export_materials="EXPORT",
        export_normals=True,
        export_texcoords=True,
    )
    print(f"[glb] {os.path.basename(path)}: {os.path.getsize(path) / 1024:.0f} KB, {len(bpy.data.objects)} objects in scene")
    return path


# ---------- preview rendering ----------

def render_preview(filename, cam=(10.0, 4.5, 12.0), target=(0.0, 2.0, 0.0), lens=42, res=(1200, 800), sun_energy=3.2, world_color="#8b7c66", world_strength=0.75, ground=True, samples=32):
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    scene = bpy.context.scene
    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = lens
    cam_obj = bpy.data.objects.new("PreviewCam", cam_data)
    scene.collection.objects.link(cam_obj)
    cam_obj.location = _loc(*cam)
    direction = Vector(_loc(*target)) - Vector(_loc(*cam))
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam_obj
    # lights
    sun_data = bpy.data.lights.new("PreviewSun", "SUN")
    sun_data.energy = sun_energy
    sun_data.angle = math.radians(6)
    sun = bpy.data.objects.new("PreviewSun", sun_data)
    scene.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(55), 0, math.radians(-35))
    fill_data = bpy.data.lights.new("PreviewFill", "AREA")
    fill_data.energy = 550
    fill_data.size = 8
    fill = bpy.data.objects.new("PreviewFill", fill_data)
    scene.collection.objects.link(fill)
    fill.location = _loc(-7, 6, 9)
    d = Vector(_loc(*target)) - Vector(fill.location)
    fill.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    # world
    world = bpy.data.worlds.new("PreviewWorld")
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = col(world_color)
    bg.inputs[1].default_value = world_strength
    scene.world = world
    # optional ground
    gobj = None
    if ground:
        gmat = mat("PreviewGround", "#5f6f52", 0, 1)
        gbm = bmesh.new()
        bmesh.ops.create_grid(gbm, x_segments=1, y_segments=1, size=40)
        gmesh = bpy.data.meshes.new("PreviewGroundMesh")
        gbm.to_mesh(gmesh)
        gbm.free()
        gmesh.materials.append(gmat)
        gobj = bpy.data.objects.new("PreviewGround", gmesh)
        scene.collection.objects.link(gobj)
        gobj.location = (0, 0, 0)
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = os.path.join(PREVIEW_DIR, filename)
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.name for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else scene.view_settings.view_transform
    try:
        scene.eevee.taa_render_samples = samples
    except Exception:
        pass
    bpy.ops.render.render(write_still=True)
    print(f"[preview] {scene.render.filepath}")
    # cleanup preview objects so a second preset can be rendered
    for o in (cam_obj, sun, fill, gobj):
        if o is not None:
            bpy.data.objects.remove(o, do_unlink=True)
