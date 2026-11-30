import * as THREE from "three";

const TAU = Math.PI * 2;
const fabricProfiles = {
  navy: { body: 0x263857, rib: 0x243550, seam: 0x293b57, tape: 0x141e32 },
  pink: { body: 0xe9a9c1, rib: 0xd897b2, seam: 0xc583a1, tape: 0xa96786 },
};
export type SweaterColor = keyof typeof fabricProfiles;

type Section = (t: number, angle: number) => THREE.Vector3;

function knitTextures() {
  const size = 256;
  const tone = new Uint8Array(size * size * 4);
  const relief = new Uint8Array(tone.length);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * TAU;
      const v = (y / size) * TAU;
      const thread = Math.cos(8 * u + 1.1 * Math.cos(8 * v));
      const loop = Math.cos(8 * v + Math.sin(8 * u) * 0.65);
      const fine = Math.sin(60 * u + 25 * v) * Math.cos(56 * v - 13 * u);
      const index = (y * size + x) * 4;
      const lift = 128 + 31 * thread + 20 * loop + 11 * fine;
      const tint = 226 + 12 * thread + 9 * loop + 6 * fine;
      tone.set([tint, tint, tint, 255], index);
      relief.set([lift, lift, lift, 255], index);
    }
  }
  const repeat = (data: Uint8Array) => {
    const texture = new THREE.DataTexture(data, size, size);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
  };
  const map = repeat(tone);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap: repeat(relief) };
}

function fabricTube(
  section: Section,
  material: THREE.Material,
  repeats: [number, number],
  rings = 42,
  segments = 88,
) {
  const vertices = [];
  const uv = [];
  const indices = [];
  for (let row = 0; row <= rings; row++) {
    const t = row / rings;
    for (let segment = 0; segment <= segments; segment++) {
      const u = segment / segments;
      const point = section(t, u * TAU);
      vertices.push(point.x, point.y, point.z);
      uv.push(u * repeats[0], t * repeats[1]);
      if (row === rings || segment === segments) continue;
      const a = row * (segments + 1) + segment;
      const b = a + segments + 1;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3),
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const normals = geometry.getAttribute("normal");
  // Smooth the texture seam while keeping the two distinct UV coordinates.
  for (let row = 0; row <= rings; row++) {
    const a = row * (segments + 1);
    const b = a + segments;
    const normal = new THREE.Vector3()
      .fromBufferAttribute(normals, a)
      .add(new THREE.Vector3().fromBufferAttribute(normals, b))
      .normalize();
    normals.setXYZ(a, normal.x, normal.y, normal.z);
    normals.setXYZ(b, normal.x, normal.y, normal.z);
  }
  return new THREE.Mesh(geometry, material);
}

function seam(
  points: THREE.Vector3[],
  thickness: number,
  material: THREE.Material,
) {
  const path = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(
    new THREE.TubeGeometry(path, Math.max(16, points.length * 2), thickness, 7),
    material,
  );
}

// Each spot on the body is sampled from a tailored silhouette with cloth folds at the waist.
const silhouette = new THREE.SplineCurve(
  [
    [0.72, 0.27],
    [0.82, 0.35],
    [0.8, 0.34],
    [0.8, 0.35],
    [0.85, 0.39],
    [0.88, 0.37],
    [0.84, 0.33],
    [0.74, 0.28],
    [0.51, 0.22],
    [0.295, 0.205],
  ].map(([width, depth]) => new THREE.Vector2(width, depth)),
);
const bodyBottom = -1.22;
const neckBase = 0.98;
const power = (n: number, exponent: number) =>
  Math.sign(n) * Math.abs(n) ** exponent;

const torso: Section = (t, angle) => {
  // Compress the shoulder profile into the top quarter of the torso.
  const profile = silhouette.getPoint(
    t < 0.75 ? t * 0.8 : 0.6 + (t - 0.75) * 1.6,
  );
  const x = Math.sin(angle);
  const z = Math.cos(angle);
  const waist = Math.exp(-((t - 0.15) ** 2) / 0.024);
  const fold =
    (Math.sin(angle * 7 + t * 23) * 0.017 +
      Math.cos(angle * 13 - t * 31) * 0.01) *
    waist;
  const neckline = t ** 9 * Math.max(0, z) * 0.035;
  return new THREE.Vector3(
    power(x, 0.86) * (profile.x + fold),
    THREE.MathUtils.lerp(bodyBottom, neckBase, t) - neckline,
    power(z, 0.81) * (profile.y + fold) +
      Math.sin(t * 16 + angle * 3) * 0.009 * Math.sin(Math.PI * t),
  );
};

const neck: Section = (t, a) => {
  const front = Math.cos(a);
  const ripple = Math.cos(a * 52) * 0.0022;
  return new THREE.Vector3(
    Math.sin(a) * (0.295 - 0.019 * t + ripple),
    0.92 + 0.33 * t - Math.max(0, front) * (0.021 + t ** 5 * 0.055),
    front * (0.21 - 0.023 * t + ripple) + 0.004 * t,
  );
};

export function makeSweater() {
  const sweater = new THREE.Group();
  const knit = knitTextures();
  const body = new THREE.MeshPhysicalMaterial({
    ...knit,
    bumpScale: 0.022,
    roughness: 0.93,
    sheen: 0.65,
    sheenRoughness: 0.86,
    sheenColor: new THREE.Color(0x7389a7),
    side: THREE.DoubleSide,
  });
  const rib = body.clone();
  rib.bumpScale = 0.028;
  const thread = new THREE.MeshStandardMaterial({ roughness: 1 });
  const tape = new THREE.MeshStandardMaterial({ roughness: 0.88 });
  const metal = new THREE.MeshStandardMaterial({
    color: 0xb3bcc8,
    metalness: 0.58,
    roughness: 0.28,
  });
  const inner = new THREE.MeshStandardMaterial({
    color: 0x201a24,
    roughness: 1,
    side: THREE.DoubleSide,
  });
  sweater.add(fabricTube(torso, body, [19, 12]));

  const hem: Section = (t, a) => {
    const point = torso(0, a);
    const ripple = Math.cos(a * 104) * 0.008 * (1 - t);
    const taper = 0.92 + 0.08 * t + Math.sin(Math.PI * t) * 0.035 + ripple;
    point.x *= taper;
    point.y -= (1 - t) * (0.145 - 0.013 * Math.cos(a * 2 - 0.4));
    point.z *= taper;
    return point;
  };
  sweater.add(fabricTube(hem, rib, [17, 1], 12, 256));
  sweater.add(
    seam(
      Array.from({ length: 62 }, (_, i) => hem(1, (i / 61) * TAU)),
      0.007,
      thread,
    ),
  );

  for (const side of [-1, 1]) {
    const center = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.39, 0.7, -0.018),
      new THREE.Vector3(side * 0.77, 0.5, -0.018),
      new THREE.Vector3(side * 1.02, 0.05, -0.007),
      new THREE.Vector3(side * 1.13, -0.41, 0.045),
      new THREE.Vector3(side * 1.22, -0.85, 0.075),
      new THREE.Vector3(side * 1.27, -1.245, 0.07),
    ]);
    const sleeve: Section = (t, a) => {
      const origin = center.getPoint(t);
      const tangent = center.getTangent(t);
      const lateral = new THREE.Vector3(-tangent.y, tangent.x, 0).normalize();
      const crease =
        (0.017 * Math.sin(t * 35 + a * 4) + 0.01 * Math.sin(t * 48 - a * 3)) *
        Math.sin(Math.PI * t);
      const cuffRib = t > 0.91 ? Math.cos(a * 44) * 0.0025 : 0;
      const radius =
        0.137 +
        0.15 * (1 - t) +
        0.021 * Math.sin(Math.PI * t) -
        0.13 * Math.exp(-20 * t);
      origin.addScaledVector(
        lateral,
        Math.sin(a) * (radius + crease + cuffRib),
      );
      origin.z += Math.cos(a) * (radius * 0.87 + crease + cuffRib);
      return origin;
    };
    sweater.add(fabricTube((t, a) => sleeve(t * 0.914, a), body, [10, 10], 36));
    sweater.add(
      fabricTube((t, a) => sleeve(0.914 + t * 0.086, a), rib, [8, 1], 16, 132),
    );
    sweater.add(
      seam(
        Array.from({ length: 52 }, (_, i) => sleeve(0.914, (i / 51) * TAU)),
        0.007,
        thread,
      ),
    );
    // Dark fabric inside the folded cuff keeps the opening from looking like an uncapped tube.
    sweater.add(
      fabricTube(
        (t, a) => {
          const end = sleeve(1, a);
          const base = center.getPoint(1);
          end.lerp(base, 0.1 + t * 0.83);
          end.y += t * 0.041;
          return end;
        },
        inner,
        [1, 1],
        4,
        60,
      ),
    );
  }

  sweater.add(fabricTube(neck, rib, [8, 2], 16, 144));
  sweater.add(
    fabricTube(
      (t, a) => {
        const point = neck(1 - t * 0.72, a);
        point.x *= 0.91;
        point.z *= 0.92;
        return point;
      },
      inner,
      [2, 1],
      8,
      72,
    ),
  );
  sweater.add(
    seam(
      Array.from({ length: 52 }, (_, i) => neck(1, (i / 51) * TAU)),
      0.013,
      thread,
    ),
  );

  const zip = Array.from({ length: 36 }, (_, i) => {
    const y = 0.24 + i * 0.0261;
    const bodyPoint = torso(THREE.MathUtils.clamp((y + 1.24) / 2.2, 0, 1), 0);
    const collarPoint = neck(THREE.MathUtils.clamp((y - 0.9) / 0.3, 0, 1), 0);
    return new THREE.Vector3(
      0,
      y,
      (y < 0.937 ? bodyPoint.z : collarPoint.z) + 0.032,
    );
  });
  for (const x of [-0.025, 0.025]) {
    sweater.add(
      seam(
        zip.map((p) => new THREE.Vector3(x, p.y, p.z - 0.007)),
        0.021,
        tape,
      ),
    );
    sweater.add(
      seam(
        zip.map((p) => new THREE.Vector3(x * 1.62, p.y, p.z - 0.022)),
        0.005,
        thread,
      ),
    );
  }
  const teeth = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.036, 0.011, 0.014),
    metal,
    zip.length,
  );
  const matrix = new THREE.Matrix4();
  zip.forEach((point, index) => {
    matrix.makeTranslation(
      index % 2 === 0 ? -0.004 : 0.004,
      point.y,
      point.z + 0.014,
    );
    teeth.setMatrixAt(index, matrix);
  });
  sweater.add(teeth);
  const slider = new THREE.Mesh(
    new THREE.BoxGeometry(0.054, 0.048, 0.043),
    metal,
  );
  slider.position.copy(zip[33]);
  slider.position.z += 0.027;
  sweater.add(slider);
  const pull = new THREE.Mesh(
    new THREE.TorusGeometry(0.027, 0.008, 10, 28),
    metal,
  );
  pull.position.copy(slider.position);
  pull.position.y -= 0.041;
  pull.position.z += 0.025;
  pull.scale.set(0.68, 1.55, 1);
  pull.rotation.x = 0.24;
  sweater.add(pull);

  function setColor(color: SweaterColor) {
    const profile = fabricProfiles[color];
    body.color.setHex(profile.body);
    body.sheenColor.setHex(color === "navy" ? 0x617ea2 : 0xeed7e0);
    rib.color.setHex(profile.rib);
    rib.sheenColor.copy(body.sheenColor);
    thread.color.setHex(profile.seam);
    tape.color.setHex(profile.tape);
  }
  setColor("navy");
  return { sweater, setColor };
}
