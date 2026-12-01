import {
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from "three";

type Ridge = ReadonlyArray<readonly [x: number, y: number]>;

// Trace the crest lines in the full-width photograph, with (0, 0) at its top left.
const skyline: Ridge = [
  [0, 0.75], [0.12, 0.69], [0.2, 0.57], [0.27, 0.55], [0.33, 0.61],
  [0.41, 0.58], [0.46, 0.64], [0.55, 0.54], [0.61, 0.57], [0.646, 0.5],
  [0.678, 0.47], [0.742, 0.385], [0.776, 0.416], [0.829, 0.487],
  [0.863, 0.513], [0.89, 0.472], [0.922, 0.526], [0.96, 0.54], [1, 0.512],
];
const middleRidge: Ridge = [
  [0, 0.9], [0.18, 0.94], [0.27, 0.83], [0.34, 0.81], [0.396, 0.69],
  [0.437, 0.64], [0.478, 0.735], [0.522, 0.65], [0.549, 0.678],
  [0.585, 0.605], [0.615, 0.628], [0.693, 0.773], [0.746, 0.683],
  [0.808, 0.741], [0.862, 0.654], [0.913, 0.686], [0.966, 0.59], [1, 0.65],
];
const snowfield: Ridge = [
  [0, 1.04], [0.21, 1.01], [0.37, 0.96], [0.52, 0.89], [0.618, 0.852],
  [0.69, 0.748], [0.727, 0.765], [0.773, 0.781], [0.826, 0.729],
  [0.852, 0.686], [0.883, 0.653], [0.929, 0.751], [1, 0.647],
];

function ridgeHeight(ridge: Ridge, x: number) {
  for (let i = 1; i < ridge.length; i++) {
    const [right, end] = ridge[i];
    if (x <= right) {
      const [left, start] = ridge[i - 1];
      return MathUtils.lerp(start, end, (x - left) / (right - left));
    }
  }
  return ridge[ridge.length - 1][1];
}

function depthAt(x: number, y: number) {
  const far = ridgeHeight(skyline, x);
  const middle = ridgeHeight(middleRidge, x);
  const near = ridgeHeight(snowfield, x);
  return (
    13 -
    3.7 * MathUtils.smoothstep(y, far - 0.025, far + 0.086) -
    2.65 * MathUtils.smoothstep(y, middle - 0.04, middle + 0.085) -
    2.35 * MathUtils.smoothstep(y, near - 0.028, near + 0.102)
  );
}

export function makeWinterTerrain(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: true,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setClearAlpha(0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 30);
  const halfHeight = Math.tan(MathUtils.degToRad(camera.fov / 2));
  const texture = new Texture(image);
  texture.colorSpace = SRGBColorSpace;
  const geometry = new PlaneGeometry(1, 1, 112, 64);
  const positions = geometry.getAttribute("position");
  const coordinates = geometry.getAttribute("uv");
  const mesh = new Mesh(
    geometry,
    new MeshBasicMaterial({ map: texture, toneMapped: false }),
  );
  mesh.frustumCulled = false;
  scene.add(mesh);

  let source = "";
  let width = 0;
  let height = 0;
  let aimX = 0;
  let aimY = 0;
  let contextLost = false;
  let rendered = false;

  canvas.addEventListener("webglcontextlost", () => {
    contextLost = true;
    rendered = false;
    canvas.classList.remove("is-rendered");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    contextLost = false;
    source = "";
    width = 0;
  });

  function fit(w: number, h: number) {
    width = w;
    height = h;
    const ratio = image.naturalWidth / image.naturalHeight;
    const mobileCrop = ratio < 2;
    const viewportRatio = w / h;
    const coverWidth = Math.max(1, ratio / viewportRatio);
    const coverHeight = Math.max(1, viewportRatio / ratio);
    const left = (1 - coverWidth) * (mobileCrop ? 0.61 : 0.62);
    const overscan = 1.13 + 0.11 * MathUtils.smoothstep(viewportRatio, 1.85, 2.4);

    for (let i = 0; i < coordinates.count; i++) {
      const u = coordinates.getX(i);
      const v = coordinates.getY(i);
      // The mobile WebP crops the same scene horizontally, so both use one relief.
      const photoX = mobileCrop ? 0.3044 + u * (ratio / 2.4) : u;
      const depth = depthAt(photoX, 1 - v);
      const scale = 2 * halfHeight * depth * overscan;
      // Project each point back onto the photograph in the neutral camera pose.
      positions.setXYZ(
        i,
        (left + u * coverWidth - 0.5) * scale * viewportRatio,
        (v - 0.5) * coverHeight * scale,
        -depth,
      );
    }
    positions.needsUpdate = true;

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      1.5,
      Math.sqrt(1_450_000 / (w * h)),
    );
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
  }

  return {
    draw(w: number, h: number, time: number, dt: number, x: number, y: number) {
      if (contextLost || !w || !h || !image.complete || !image.naturalWidth) return;
      const sourceChanged = source !== image.currentSrc;
      if (sourceChanged) {
        source = image.currentSrc;
        texture.needsUpdate = true;
      }
      if (sourceChanged || w !== width || h !== height) fit(w, h);

      const ease = 1 - Math.exp(-2.3 * dt);
      aimX += (MathUtils.clamp(x, -1, 1) - aimX) * ease;
      aimY += (MathUtils.clamp(y, -1, 1) - aimY) * ease;

      const slide = 0.36 * Math.sin(time * 0.42) + 0.26 * aimX;
      const lift = 0.13 * Math.sin(time * 0.31) - 0.11 * aimY;
      const dolly = -0.21 * (1 - Math.cos(time * 0.24));
      camera.position.set(slide * (w / h), lift, dolly);
      // Shift the lens with the camera to hold the distant ridge near its framing.
      const focus = 2 * halfHeight * (9.5 + dolly);
      camera.setViewOffset(w, h, (-slide * w) / focus, (lift * h) / focus, w, h);
      renderer.render(scene, camera);
      if (!rendered) {
        canvas.classList.add("is-rendered");
        rendered = true;
      }
    },
  };
}
