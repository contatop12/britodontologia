"""
Gera o modelo 3D usado na landing do Invisalign: arcada superior (14 dentes,
cada um com o próprio pivô para animação) e o alinhador transparente como uma
casca fina que cobre as coroas.

Uso (Blender 4.2+ / 5.x, sem interface):
  blender -b --factory-startup -P scripts/3d/aligner.py -- <saida.glb>

Unidades em milímetros. O eixo Z do Blender vira Y no glTF; a face vestibular
(frente dos dentes) aponta para -Y no Blender, ou seja, +Z no three.js.
"""
import math
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "aligner.glb"

# Dentes por lado, do incisivo central ao segundo molar:
# (nome, largura mesiodistal, profundidade vestíbulo-lingual, altura da coroa)
TEETH = [
    ("incisor_central", 8.6, 7.0, 10.6),
    ("incisor_lateral", 6.6, 6.2, 9.0),
    ("canine", 7.6, 8.0, 10.2),
    ("premolar_1", 7.0, 9.0, 8.4),
    ("premolar_2", 6.6, 9.0, 7.8),
    ("molar_1", 10.2, 11.0, 7.4),
    ("molar_2", 9.2, 10.6, 7.0),
]
ARCH_W = 25.0  # meia largura na altura dos molares
ARCH_D = 29.0  # profundidade do arco (incisivos -> molares)
GAP = 0.15  # folga entre dentes vizinhos


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def arch(x: float) -> Vector:
    """Parábola do arco: incisivos em y=-ARCH_D, molares perto de y=0."""
    return Vector((x, -ARCH_D + ARCH_D * (x / ARCH_W) ** 2, 0.0))


def arch_samples(n=4000, x_max=ARCH_W * 1.25):
    pts, lens = [arch(0.0)], [0.0]
    for i in range(1, n + 1):
        p = arch(x_max * i / n)
        lens.append(lens[-1] + (p - pts[-1]).length)
        pts.append(p)
    return pts, lens


def at_length(pts, lens, s):
    for i in range(1, len(lens)):
        if lens[i] >= s:
            t = (s - lens[i - 1]) / (lens[i] - lens[i - 1])
            p = pts[i - 1].lerp(pts[i], t)
            tan = (pts[i] - pts[i - 1]).normalized()
            return p, tan
    return pts[-1], (pts[-1] - pts[-2]).normalized()


def tooth_mesh(name: str, kind: str, w: float, d: float, h: float):
    """Coroa estilizada: superelipsoide deformada conforme o tipo de dente."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=36, v_segments=26, radius=1.0)
    p = 3.6 if kind.startswith("incisor") else 3.0
    for v in bm.verts:
        x, y, z = v.co
        n = (abs(x) ** p + abs(y) ** p + abs(z) ** p) ** (1 / p)
        x, y, z = x / n, y / n, z / n
        s = (z + 1) / 2  # 0 = borda incisal/oclusal, 1 = colo (gengiva)
        x *= 1 - 0.20 * s * s
        y *= 1 - 0.10 * s * s
        bottom = max(0.0, min(1.0, (-z - 0.25) / 0.75))
        if kind.startswith("incisor"):
            y *= 0.36 + 0.64 * s ** 0.8
            y -= 0.10 * (1 - x * x)  # face vestibular levemente convexa
        elif kind == "canine":
            x *= 0.42 + 0.58 * s ** 0.55
            y *= 0.62 + 0.38 * s
            y -= 0.08 * (1 - x * x)
        elif kind.startswith("premolar"):
            bump = (0.5 - 0.5 * math.cos(2 * math.pi * y)) * (1 - 0.6 * x * x)
            z -= 0.16 * bump * bottom
        else:  # molares: quatro cúspides
            bump = (0.5 - 0.5 * math.cos(2 * math.pi * x)) * (0.5 - 0.5 * math.cos(2 * math.pi * y))
            z -= 0.20 * bump * bottom
        v.co = Vector((x * w / 2, y * d / 2, z * h / 2))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for poly in me.polygons:
        poly.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob


def build_teeth():
    pts, lens = arch_samples()
    teeth = []
    for side in (1, -1):
        s = 0.0
        for i, (kind, w, d, h) in enumerate(TEETH):
            s_mid = s + w / 2 + GAP / 2
            s += w + GAP
            p, tan = at_length(pts, lens, s_mid)
            if side < 0:
                p = Vector((-p.x, p.y, 0.0))
                tan = Vector((tan.x, -tan.y, 0.0))  # tangente apontando para a linha média
            ang = math.atan2(tan.y, tan.x)
            label = f"tooth_{'R' if side > 0 else 'L'}{i + 1}"
            ob = tooth_mesh(label, kind, w, d, h)
            ob.matrix_world = Matrix.Translation((p.x, p.y, -h / 2)) @ Matrix.Rotation(ang, 4, "Z")
            teeth.append(ob)
    return teeth


def apply_all(ob):
    bpy.context.view_layer.objects.active = ob
    for m in list(ob.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)


def build_aligner(teeth):
    bpy.ops.object.select_all(action="DESELECT")
    copies = []
    for t in teeth:
        c = t.copy()
        c.data = t.data.copy()
        bpy.context.collection.objects.link(c)
        copies.append(c)
    for c in copies:
        c.select_set(True)
    bpy.context.view_layer.objects.active = copies[0]
    bpy.ops.object.join()
    al = bpy.context.view_layer.objects.active
    al.name = "aligner"
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # 1. funde os dentes num só volume: infla para fechar as folgas entre vizinhos,
    #    refaz a malha em voxels e depois desinfla (fica uma casca contínua, como o alinhador real)
    fat = al.modifiers.new("fatten", "DISPLACE")
    fat.mid_level = 0.0
    fat.strength = 0.45
    r = al.modifiers.new("remesh", "REMESH")
    r.mode = "VOXEL"
    r.voxel_size = 0.24
    sm = al.modifiers.new("smooth", "SMOOTH")
    sm.factor = 0.6
    sm.iterations = 8
    # 2. folga entre dente e alinhador
    dp = al.modifiers.new("offset", "DISPLACE")
    dp.mid_level = 0.0
    dp.strength = 0.18 - 0.45
    # reduz ainda fechado: decimar depois do corte cria abas soltas na borda
    dc = al.modifiers.new("decimate", "DECIMATE")
    dc.ratio = 0.07
    apply_all(al)

    # 3. corta na linha da gengiva: o alinhador cobre só as coroas
    bm = bmesh.new()
    bm.from_mesh(al.data)
    geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
    bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, 0, -0.6), plane_no=(0, 0, 1), clear_outer=True)
    # mantém só a maior peça conectada (descarta fragmentos soltos do corte)
    bm.verts.ensure_lookup_table()
    seen, islands = set(), []
    for v in bm.verts:
        if v.index in seen:
            continue
        stack, isle = [v], []
        seen.add(v.index)
        while stack:
            cur = stack.pop()
            isle.append(cur)
            for e in cur.link_edges:
                o = e.other_vert(cur)
                if o.index not in seen:
                    seen.add(o.index)
                    stack.append(o)
        islands.append(isle)
    islands.sort(key=len, reverse=True)
    for isle in islands[1:]:
        bmesh.ops.delete(bm, geom=isle, context="VERTS")
    bm.to_mesh(al.data)
    bm.free()

    # 4. dá espessura (casca oca com borda)
    so = al.modifiers.new("solidify", "SOLIDIFY")
    so.thickness = 0.55
    so.offset = 1.0
    so.use_rim = True
    so.use_even_offset = False
    so.use_quality_normals = True
    apply_all(al)
    for poly in al.data.polygons:
        poly.use_smooth = True
    return al


def main():
    reset()
    teeth = build_teeth()
    aligner = build_aligner(teeth)
    bpy.ops.object.select_all(action="DESELECT")
    for ob in teeth + [aligner]:
        ob.select_set(True)
    tris = sum(len(o.data.loop_triangles) or (o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in teeth + [aligner])
    print(f"objects={len(teeth) + 1} tris~{tris}")
    bpy.ops.export_scene.gltf(
        filepath=OUT,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="NONE",
        export_texcoords=False,
        export_normals=True,
    )
    print("exported", OUT)


main()
