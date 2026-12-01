// Each bank spans a periodic strip. The camera crosses the join without a cut.
export const flightLength = 144;
const width = 170;
const tau = 2 * Math.PI;

export function channel(distance: number) {
  const t = (distance * tau) / flightLength;
  return 4.8 * Math.sin(t) + 2.3 * Math.sin(2 * t - 0.8);
}

function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function noise(x: number, distance: number, repeats: number) {
  const y = (distance * repeats) / flightLength;
  const ix = Math.floor(x),
    iy = Math.floor(y);
  const row = ((iy % repeats) + repeats) % repeats;
  const next = (row + 1) % repeats;
  let u = x - ix,
    v = y - iy;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  const a = hash(ix, row) * (1 - u) + hash(ix + 1, row) * u;
  const b = hash(ix, next) * (1 - u) + hash(ix + 1, next) * u;
  return a * (1 - v) + b * v;
}

export function cloudHeight(x: number, s: number) {
  const t = (tau * s) / flightLength;
  const fold = 2.4 * (noise(x * 0.053 + 7, s, 5) - 0.5);
  const wave = Math.cos(
    3 * t - x * 0.061 + 0.74 * Math.sin(t + x * 0.072) + fold + 2.2,
  );
  const ridge = Math.pow(0.5 + 0.5 * wave, 2.3);
  const billow = noise(x * 0.14 + 16, s, 17) + 0.38 * noise(x * 0.33, s, 44);
  return (
    -4.8 +
    ridge * (8 + 4.3 * Math.sin(x * 0.053 + t)) +
    4.5 * noise(x * 0.059, s, 7) +
    4.2 * (billow - 0.66) +
    0.32 * noise(x * 0.82, s, 96)
  );
}

export function makeField(compact: boolean) {
  const nx = compact ? 176 : 264;
  const nz = compact ? 184 : 256;
  const dx = width / nx,
    dz = flightLength / nz,
    stride = nx + 1;
  const vertices = new Float32Array(stride * (nz + 1) * 3);
  const light = new Float32Array(stride * (nz + 1));
  const indices = new Uint32Array(nx * nz * 6);

  for (let row = 0; row < nz; row++) {
    for (let col = 0; col <= nx; col++) {
      const x = col * dx - width / 2,
        s = row * dz;
      vertices.set([x, cloudHeight(x, s), -s], (row * stride + col) * 3);
    }
  }
  for (let col = 0; col <= nx; col++) {
    vertices.set(
      [col * dx - width / 2, vertices[col * 3 + 1], -flightLength],
      (nz * stride + col) * 3,
    );
  }
  for (let row = 0; row <= nz; row++) {
    for (let col = 0; col <= nx; col++) {
      const i = row * stride + col;
      const left = Math.max(0, col - 1),
        right = Math.min(nx, col + 1);
      const sx =
        (vertices[(row * stride + right) * 3 + 1] -
          vertices[(row * stride + left) * 3 + 1]) /
        ((right - left) * dx);
      const prev = ((row + nz - 1) % nz) * stride + col;
      const next = ((row + 1) % nz) * stride + col;
      const sz = (vertices[next * 3 + 1] - vertices[prev * 3 + 1]) / (2 * dz);
      light[i] = (0.5 - 0.72 * sx - 0.48 * sz) / Math.hypot(1, sx, sz);
      if (row < nz && col < nx) {
        indices.set(
          [i, i + 1, i + stride, i + 1, i + stride + 1, i + stride],
          (row * nx + col) * 6,
        );
      }
    }
  }
  return { vertices, light, indices };
}
