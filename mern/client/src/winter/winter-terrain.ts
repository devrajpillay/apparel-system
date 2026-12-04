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
  [0, .393], [.048, .35], [.10, .372], [.141, .327], [.19, .39],
  [.27, .335], [.329, .306], [.355, .283], [.41, .335], [.477, .266],
  [.52, .288], [.548, .267], [.58, .218], [.612, .25], [.649, .233],
  [.711, .322], [.775, .302], [.838, .366], [.90, .35], [.957, .28], [1, .253],
];
const forest: Ridge = [
  [0, .466], [.12, .48], [.22, .485], [.35, .471], [.52, .472],
  [.65, .439], [.79, .459], [.90, .398], [1, .411],
];
const riverbank: Ridge = [
  [0, .534], [.16, .57], [.25, .69], [.38, .83], [.48, .859],
  [.61, .877], [.74, .89], [.87, .894], [1, .96],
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
  const middle = ridgeHeight(forest, x);
  const near = ridgeHeight(riverbank, x);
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
    const viewportRatio = w / h;
    const coverWidth = Math.max(1, ratio / viewportRatio);
    const coverHeight = Math.max(1, viewportRatio / ratio);
    const left = (1 - coverWidth) * 0.5;
    // Match the still image's 32% vertical crop and leave room for the camera drift.
    const verticalOffset = (0.32 - 0.5) * (coverHeight - 1);
    const overscan = 1.10;

    for (let i = 0; i < coordinates.count; i++) {
      const u = coordinates.getX(i);
      const v = coordinates.getY(i);
      const depth = depthAt(u, 1 - v);
      const scale = 2 * halfHeight * depth * overscan;
      // Project each point back onto the photograph in the neutral camera pose.
      positions.setXYZ(
        i,
        (left + u * coverWidth - 0.5) * scale * viewportRatio,
        ((v - 0.5) * coverHeight + verticalOffset) * scale,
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

      const slide = 0.21 * Math.sin(time * 0.27) + 0.16 * aimX;
      const lift = 0.075 * Math.sin(time * 0.22) - 0.07 * aimY;
      const dolly = -0.14 * (1 - Math.cos(time * 0.24));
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
