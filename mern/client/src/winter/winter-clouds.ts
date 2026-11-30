const banks = [
  {
    x: 0.13,
    y: 0.22,
    width: 0.43,
    aspect: 0.29,
    opacity: 0.63,
    drift: 0.009,
    depth: 0.45,
  },
  {
    x: 0.84,
    y: 0.32,
    width: 0.53,
    aspect: 0.245,
    opacity: 0.66,
    drift: 0.0065,
    depth: 0.42,
  },
  {
    x: 0.29,
    y: 0.54,
    width: 0.62,
    aspect: 0.22,
    opacity: 0.61,
    drift: 0.011,
    depth: 0.7,
  },
  {
    x: 0.91,
    y: 0.64,
    width: 0.5,
    aspect: 0.18,
    opacity: 0.6,
    drift: 0.009,
    depth: 0.68,
  },
];

function cloudTexture(seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 300;
  canvas.height = 112;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const image = ctx.createImageData(canvas.width, canvas.height);

  function hash(x: number, y: number) {
    const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return value - Math.floor(value);
  }

  function noise(x: number, y: number) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const left = hash(xi, yi) * (1 - v) + hash(xi, yi + 1) * v;
    const right = hash(xi + 1, yi) * (1 - v) + hash(xi + 1, yi + 1) * v;
    return left * (1 - u) + right * u;
  }

  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const u = x / (canvas.width - 1);
      const v = y / (canvas.height - 1);
      const envelope = Math.sin(Math.PI * u) ** 1.15;
      const billow = noise(u * 6.7 + seed, 3.8);
      const ridge = 0.57 - 0.24 * (billow - 0.36) * envelope;
      const texture =
        0.5 * noise(u * 9 + seed, v * 6 + 5) +
        0.31 * noise(u * 21 + 2, v * 14 + seed) +
        0.19 * noise(u * 48 + seed, v * 28 + 10);
      const vertical = v - ridge + 0.14 * (texture - 0.5);
      const body = Math.exp(-(vertical ** 2) / (0.013 + 0.035 * envelope));
      const trail = Math.exp(-((v - 0.7 + u * 0.13) ** 2) / 0.014);
      const field =
        envelope * (body * (0.57 + texture * 0.91) + trail * texture * 0.2);
      const density = Math.max(0, Math.min(1, (field - 0.15) / 0.88));
      const alpha = density * density * (3 - 2 * density);
      const sun = Math.max(0, Math.min(1, 1.21 - 1.18 * v + 0.25 * texture));
      const i = (y * canvas.width + x) * 4;
      image.data[i] = 214 + sun * 40;
      image.data[i + 1] = 220 + sun * 30;
      image.data[i + 2] = 237 + sun * 17;
      image.data[i + 3] = alpha * 246 * Math.sin(Math.PI * v) ** 0.7;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export function makeClouds() {
  const textures = [cloudTexture(3.8), cloudTexture(14.6)];
  let offsetX = 0;
  let offsetY = 0;
  let gust = 0;
  let breeze = 0;

  return {
    nudge(direction: number) {
      gust = direction * 66;
    },
    draw(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      time: number,
      dt: number,
      x: number,
      y: number,
    ) {
      const ease = 1 - Math.exp(-1.7 * dt);
      offsetX += (x * 27 - offsetX) * ease;
      offsetY += (y * 9 - offsetY) * ease;
      breeze += (gust - breeze) * ease;
      gust *= Math.exp(-1.2 * dt);
      for (let i = 0; i < banks.length; i++) {
        const cloud = banks[i];
        const span = Math.max(width * cloud.width, 210);
        const track = width + span;
        const distance =
          width * cloud.x + span / 2 + time * cloud.drift * width;
        const left = (((distance % track) + track) % track) - span;
        const swell = Math.sin(time * 0.22 + i * 1.7);
        ctx.globalAlpha = cloud.opacity + swell * 0.025;
        ctx.drawImage(
          textures[i % textures.length],
          left + (offsetX + breeze) * cloud.depth,
          height * cloud.y + swell * 4 + offsetY * cloud.depth,
          span,
          span * cloud.aspect,
        );
      }
    },
  };
}
