"""Build the original low-poly apple model. Uses only the Python standard library."""
import json
import math
import struct
from pathlib import Path

data = bytearray()
views, accessors, primitives = [], [], []


def accessor(rows, fmt, component, shape, target):
    while len(data) % 4:
        data.append(0)
    offset = len(data)
    for row in rows:
        data.extend(struct.pack('<' + fmt * len(row), *row))
    views.append(dict(buffer=0, byteOffset=offset, byteLength=len(data) - offset, target=target))
    index = dict(bufferView=len(views) - 1, componentType=component, count=len(rows), type=shape)
    if shape == 'VEC3' and target == 34962:
        index.update(min=list(map(min, zip(*rows))), max=list(map(max, zip(*rows))))
    accessors.append(index)
    return len(accessors) - 1


def surface(profile, color, segments=32):
    points, normals, faces = [], [], []
    for row, (y, radius, center) in enumerate(profile):
        previous = profile[max(0, row - 1)]
        following = profile[min(len(profile) - 1, row + 1)]
        dy, dr = following[0] - previous[0], following[1] - previous[1]
        length = math.hypot(dy, dr) or 1
        for column in range(segments):
            angle = math.tau * column / segments
            x, z = math.cos(angle), math.sin(angle)
            points.append((center + radius * x, y, radius * z))
            normals.append((dy * x / length, -dr / length, dy * z / length))
            if row:
                a = (row - 1) * segments + column
                b = (row - 1) * segments + (column + 1) % segments
                faces.extend([(a,), (a + segments,), (b,), (b,), (a + segments,), (b + segments,)])
    primitives.append(dict(attributes={
        'POSITION': accessor(points, 'f', 5126, 'VEC3', 34962),
        'NORMAL': accessor(normals, 'f', 5126, 'VEC3', 34962),
    }, indices=accessor(faces, 'H', 5123, 'SCALAR', 34963), material=color))


surface([
    (-.53, 0, 0), (-.58, .18, 0), (-.53, .36, 0), (-.39, .49, 0),
    (-.16, .58, 0), (.1, .63, 0), (.3, .60, 0), (.44, .49, 0),
    (.50, .36, 0), (.48, .21, 0), (.40, .11, 0), (.39, 0, 0),
], 0)
surface([(.37, .052, 0), (.56, .048, .03), (.69, .044, .085), (.73, 0, .09)], 1, 10)

gltf = dict(asset=dict(version='2.0', generator='INAMELO'), scene=0, scenes=[dict(nodes=[0])],
            nodes=[dict(mesh=0)], meshes=[dict(primitives=primitives)], buffers=[dict(byteLength=len(data))],
            bufferViews=views, accessors=accessors, materials=[
                dict(pbrMetallicRoughness=dict(baseColorFactor=[.72, .043, .023, 1], metallicFactor=0, roughnessFactor=.43)),
                dict(pbrMetallicRoughness=dict(baseColorFactor=[.21, .083, .024, 1], metallicFactor=0, roughnessFactor=.8)),
            ])
blob = json.dumps(gltf, separators=(',', ':')).encode()
blob += b' ' * (-len(blob) % 4)
data.extend(b'\0' * (-len(data) % 4))
model = (struct.pack('<4sII', b'glTF', 2, 28 + len(blob) + len(data))
         + struct.pack('<I4s', len(blob), b'JSON') + blob
         + struct.pack('<I4s', len(data), b'BIN\0') + data)
Path('public/models/apple.glb').write_bytes(model)
