import * as THREE from "three";
import { channel, cloudHeight, flightLength, makeField } from "./cloud-field";

const palettes = [
  // High sky, horizon, cirrus, cloud shadow, half-light, sunlit crest.
  [0x0f2639, 0xa0c1c9, 0xdb6057, 0x65839e, 0xabbfce, 0xf5f9fa],
  [0x234953, 0xb2c9bd, 0xebaba9, 0x64898a, 0xb8cfc5, 0xfff4e5],
  [0x303c5a, 0xf4cc9c, 0xfa7356, 0x917c90, 0xe0b69f, 0xffefd6],
  [0x121f35, 0x869ba7, 0x777c9a, 0x455b74, 0x889faf, 0xdce9e9],
].map((row) => row.map((hex) => new THREE.Color(hex)));

const paletteUniforms =
  "uniform vec3 zenith, horizon, cirrus, shadow, body, pearl;";
const screenVertex = `
  varying vec2 screen;
  void main() { screen = uv; gl_Position = vec4(position.xy, 0., 1.); }
`;
const noise = `
  float hash(vec2 p) {
    vec3 a = fract(p.xyx * .1031);
    a += dot(a, a.yzx + 33.33);
    return fract((a.x + a.y) * a.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1.,0.)), f.x),
               mix(hash(i + vec2(0.,1.)), hash(i + 1.), f.x), f.y);
  }
`;

export function makeSeasonScene(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  renderer.autoClear = false;
  const camera = new THREE.PerspectiveCamera(56, 1, 0.3, 145);
  const flatCamera = new THREE.Camera();
  const plane = new THREE.PlaneGeometry(2, 2);
  const uniform = (value: THREE.Color) => ({ value });
  const uniforms = {
    zenith: uniform(new THREE.Color()),
    horizon: uniform(new THREE.Color()),
    cirrus: uniform(new THREE.Color()),
    shadow: uniform(new THREE.Color()),
    body: uniform(new THREE.Color()),
    pearl: uniform(new THREE.Color()),
    clock: { value: 0 },
    aspect: { value: 1 },
    look: { value: new THREE.Vector2() },
    wake: { value: new THREE.Vector2() },
    reach: { value: 0 },
    travel: { value: 0 },
    weather: { value: new THREE.Vector4() },
    drift: { value: new THREE.Vector2() },
  };
  const colours = [
    uniforms.zenith,
    uniforms.horizon,
    uniforms.cirrus,
    uniforms.shadow,
    uniforms.body,
    uniforms.pearl,
  ];
  function screenPass(fragmentShader: string, extra = {}) {
    const scene = new THREE.Scene();
    const material = new THREE.ShaderMaterial({
      uniforms: { ...uniforms, ...extra },
      vertexShader: screenVertex,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(plane, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return scene;
  }

  // The sky is filtered separately so only the cloud banks acquire tile edges.
  const skyTarget = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const skyScene = screenPass(`
    ${paletteUniforms}
    ${noise}
    varying vec2 screen;
    uniform vec2 look;
    uniform float aspect, clock;
    void main() {
      vec2 p = vec2((screen.x - .5) * aspect, screen.y) + look * vec2(.033,.018);
      float air = clamp(.94 - p.y * .94 + p.x * .30, 0., 1.);
      vec3 sky = mix(zenith, horizon, air);
      sky = mix(sky, horizon, .17 * smoothstep(-.3, .8, p.x) * (1. - p.y));
      vec2 flow = vec2(p.x * 2.1 + clock * .016 + 9., p.y * 14.);
      float warp = noise(flow * vec2(.61,.19)) - .5;
      flow.y += warp * 2.8 + .42 * sin(p.x * 4. - clock * .047);
      float plume = .68 * noise(flow) + .23 * noise(flow * vec2(2.1,2.8)) + .09 * noise(flow * 5.1);
      float band = smoothstep(.58,.91,p.y + warp * .15);
      float cloud = smoothstep(.40,.69,plume) * band;
      vec3 sunset = mix(cirrus * .51, cirrus, smoothstep(.51,.74,plume));
      sky = mix(sky, sunset, cloud * .96);
      gl_FragColor = vec4(sky,1.);
    }
  `);

  const cloudTarget = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
  });
  const cloudScene = new THREE.Scene();
  const compact = canvas.clientWidth < 700;
  const field = makeField(compact);
  const surface = new THREE.BufferGeometry();
  surface.setAttribute(
    "position",
    new THREE.BufferAttribute(field.vertices, 3),
  );
  surface.setAttribute("shade", new THREE.BufferAttribute(field.light, 1));
  surface.setIndex(new THREE.BufferAttribute(field.indices, 1));
  const banksMaterial = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: `
      uniform float clock, reach;
      uniform vec2 wake;
      attribute float shade;
      varying float lighting, height, distanceToEye;
      void main() {
        vec3 p = (modelMatrix * vec4(position,1.)).xyz;
        vec2 delta = p.xz - wake;
        float swell = .42 * sin(p.x * .15 + p.z * .18 + clock * .48)
                    + .21 * sin(p.x * .27 - p.z * .09 + clock * .67);
        p.y += swell + reach * exp(-dot(delta, delta) * .010) * sin(length(delta) * .65 - clock * 2.8) * .84;
        vec4 eye = viewMatrix * vec4(p, 1.);
        lighting = shade + swell * .065; height = p.y; distanceToEye = -eye.z;
        gl_Position = projectionMatrix * eye;
      }`,
    fragmentShader: `
      ${paletteUniforms}
      varying float lighting, height, distanceToEye;
      void main() {
        float crest = smoothstep(-4.,9.,height);
        float tone = .77 * smoothstep(-.68,.95,lighting) + .23 * crest;
        vec3 cloud = mix(shadow, body, smoothstep(.06,.68,tone));
        cloud = mix(cloud, pearl, smoothstep(.56,.97,tone));
        float haze = smoothstep(19.,135.,distanceToEye);
        cloud = mix(cloud, mix(body,horizon,.62), haze * .86);
        gl_FragColor = vec4(cloud,1.);
      }`,
  });
  const banks = Array.from({ length: 2 }, () => {
    const mesh = new THREE.Mesh(surface, banksMaterial);
    cloudScene.add(mesh);
    return mesh;
  });

  const logo = new THREE.TextureLoader().load(
    new URL("assets/winter/h1ccup-wordmark.svg", document.baseURI).href,
  );
  const grid = { value: new THREE.Vector2() };
  const mapSize = { value: new THREE.Vector2() };
  const display = screenPass(
    `
    varying vec2 screen;
    uniform sampler2D skyMap, cloudMap, wordmark;
    uniform vec2 grid, mapSize;
    uniform float aspect;
    void main() {
      vec3 sky = texture2D(skyMap,screen).rgb;
      float logoWidth = mix(.90,.64,smoothstep(.65,1.25,aspect));
      vec2 logoSize = vec2(logoWidth, logoWidth * aspect * 146. / 660.);
      float base = mix(.55,.435,smoothstep(.65,1.25,aspect));
      vec2 inkUV = (screen - vec2(.05,base)) / logoSize;
      float ink = texture2D(wordmark,clamp(inkUV,0.,1.)).a;
      ink *= step(0.,inkUV.x) * step(0.,inkUV.y) * step(inkUV.x,1.) * step(inkUV.y,1.);
      sky = mix(sky, vec3(.93,.97,.98), ink * .69);

      vec2 pixel = screen * grid;
      vec4 bank = texture2D(cloudMap,(floor(pixel) + .5) / mapSize);
      vec2 edge = .5 - abs(fract(pixel) - .5);
      // Integrate the seam across a screen pixel to keep both axes visible on small tiles.
      vec2 footprint = fwidth(pixel);
      vec2 seam = clamp((.040 + .5 * footprint - edge) / footprint, 0., 1.);
      float joint = 1. - smoothstep(.08,.23, length(edge * vec2(1.35,1.)));
      vec3 tile = bank.rgb * (1. - .15 * max(seam.x,seam.y) - .034 * joint);
      gl_FragColor = vec4(mix(sky,tile,bank.a),1.);
    }
  `,
    {
      skyMap: { value: skyTarget.texture },
      cloudMap: { value: cloudTarget.texture },
      wordmark: { value: logo },
      grid,
      mapSize,
    },
  );

  const motes = new THREE.InstancedBufferGeometry();
  motes.setIndex(plane.index);
  motes.setAttribute("position", plane.getAttribute("position"));
  const seeds = new Float32Array((compact ? 680 : 1600) * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  motes.setAttribute("seed", new THREE.InstancedBufferAttribute(seeds, 4));
  const airScene = new THREE.Scene();
  const particles = new THREE.Mesh(
    motes,
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      vertexShader: `
      attribute vec4 seed;
      uniform float clock, travel;
      uniform vec2 drift;
      uniform vec4 weather;
      varying float opacity;
      void main() {
        float y = fract(seed.y - drift.y * (.7 + .6 * seed.w)) * 23. - 2.;
        float x = fract(seed.x + drift.x) * 72. - 36. + sin(clock + seed.z * 21.) * .22 * (1. - weather.w);
        float z = 1. - mod(seed.z * 48. - travel,48.);
        vec4 eye = viewMatrix * vec4(x,y,z,1.);
        float size = .009 + seed.w * .020;
        eye.xy += vec2(position.x * size * (1. + weather.y) + position.y * weather.w * .038,
                       position.y * size * (1. + weather.w * 9.));
        opacity = (.22 + .38 * seed.w) * (1. - smoothstep(12.,47.,-eye.z)) * smoothstep(1.,4.,-eye.z);
        gl_Position = projectionMatrix * eye;
      }`,
      fragmentShader: `
      ${paletteUniforms}
      uniform vec4 weather;
      varying float opacity;
      void main() {
        gl_FragColor = vec4(mix(pearl,vec3(1.,.84,.61),weather.y*.55+weather.z), opacity * (1. - .55 * weather.z));
      }`,
    }),
  );
  particles.frustumCulled = false;
  airScene.add(particles);

  let travel = 128,
    lateral = 0,
    pitch = 0,
    riding = 0;
  let width = 0,
    height = 0;
  return {
    draw(
      dt: number,
      time: number,
      aim: THREE.Vector2Like,
      ride: boolean,
      weights: number[],
    ) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      if (width !== w || height !== h) {
        width = w;
        height = h;
        renderer.setPixelRatio(
          Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1_750_000 / (w * h))),
        );
        renderer.setSize(w, h, false);
        uniforms.aspect.value = camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const cell = THREE.MathUtils.clamp(w / 240, 4, 9);
        const physicalCell = Math.max(
          3,
          Math.round(cell * renderer.getPixelRatio()),
        );
        grid.value.set(
          canvas.width / physicalCell,
          canvas.height / Math.max(2, Math.round(physicalCell * 0.71)),
        );
        mapSize.value.copy(grid.value).ceil();
        cloudTarget.setSize(mapSize.value.x, mapSize.value.y);
        skyTarget.setSize(Math.ceil(w / 3), Math.ceil(h / 3));
      }
      const ease = 1 - Math.exp(-dt * 2.7);
      lateral += (aim.x - lateral) * ease;
      pitch += (aim.y - pitch) * ease;
      riding += (Number(ride) - riding) * (1 - Math.exp(-dt * 1.35));
      travel = (travel + (1.0 + 7.6 * riding) * dt) % flightLength;
      const x = channel(travel) + lateral * (2.1 + riding);
      const clearance = cloudHeight(x, travel) + 2.6;
      const nextCrest = Math.max(
        cloudHeight(x, travel + 7),
        cloudHeight(x + 2, travel + 12),
      );
      const altitude =
        Math.max(clearance, nextCrest + 0.6 - 4 * riding, 7.4 - 4.8 * riding) +
        0.16 * Math.sin(time * 0.45);
      camera.position.set(x, altitude, 0);
      camera.lookAt(x + 1.7 + lateral * 5.3, altitude + 1.9 + pitch * 2.8, -32);
      camera.rotateZ(
        -lateral * (0.018 + 0.04 * riding) -
          0.018 * riding * Math.cos(travel * 0.09),
      );
      banks[0].position.z = travel;
      banks[1].position.z = travel - flightLength;
      uniforms.clock.value = time;
      uniforms.travel.value = travel;
      uniforms.look.value.set(lateral, pitch);
      uniforms.wake.value.set(x + lateral * 5, -13 + pitch * 4);
      uniforms.reach.value = Math.min(
        1,
        Math.abs(lateral) + Math.abs(pitch) + riding,
      );
      uniforms.weather.value.fromArray(weights);
      uniforms.drift.value.x += dt * (0.002 + weights[3] * 0.007);
      uniforms.drift.value.y +=
        dt *
        (0.035 * weights[0] -
          0.014 * weights[1] -
          0.008 * weights[2] +
          0.21 * weights[3]);
      for (let i = 0; i < colours.length; i++) {
        const colour = colours[i].value.setRGB(0, 0, 0);
        for (let j = 0; j < weights.length; j++) {
          const swatch = palettes[j][i];
          colour.r += swatch.r * weights[j];
          colour.g += swatch.g * weights[j];
          colour.b += swatch.b * weights[j];
        }
        colour.convertLinearToSRGB();
      }
      renderer.setRenderTarget(skyTarget);
      renderer.render(skyScene, flatCamera);
      renderer.setRenderTarget(cloudTarget);
      renderer.setClearColor(0, 0);
      renderer.clear();
      renderer.render(cloudScene, camera);
      renderer.setRenderTarget(null);
      renderer.render(display, flatCamera);
      renderer.render(airScene, camera);
    },
  };
}
