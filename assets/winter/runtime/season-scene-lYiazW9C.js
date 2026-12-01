import { W as he, P as de, C as fe, a as ue, b as k, c as ae, N as ne, S as N, B as pe, d as H, e as q, D as ve, V as U, f as me, M as Z, T as we, I as ye, g as xe, h as ge } from "./three.module-Da8hKK40.js";
const M = 144, J = 170, se = 2 * Math.PI;
function ke(o) {
  const a = o * se / M;
  return 4.8 * Math.sin(a) + 2.3 * Math.sin(2 * a - 0.8);
}
function _(o, a) {
  const e = Math.sin(o * 127.1 + a * 311.7) * 43758.5453;
  return e - Math.floor(e);
}
function V(o, a, e) {
  const c = a * e / M, d = Math.floor(o), s = Math.floor(c), r = (s % e + e) % e, n = (r + 1) % e;
  let f = o - d, t = c - s;
  f *= f * (3 - 2 * f), t *= t * (3 - 2 * t);
  const i = _(d, r) * (1 - f) + _(d + 1, r) * f, h = _(d, n) * (1 - f) + _(d + 1, n) * f;
  return i * (1 - t) + h * t;
}
function j(o, a) {
  const e = se * a / M, c = 2.4 * (V(o * 0.053 + 7, a, 5) - 0.5), d = Math.cos(
    3 * e - o * 0.061 + 0.74 * Math.sin(e + o * 0.072) + c + 2.2
  ), s = Math.pow(0.5 + 0.5 * d, 2.3), r = V(o * 0.14 + 16, a, 17) + 0.38 * V(o * 0.33, a, 44);
  return -4.8 + s * (8 + 4.3 * Math.sin(o * 0.053 + e)) + 4.5 * V(o * 0.059, a, 7) + 4.2 * (r - 0.66) + 0.32 * V(o * 0.82, a, 96);
}
function Me(o) {
  const a = o ? 176 : 264, e = o ? 184 : 256, c = J / a, d = M / e, s = a + 1, r = new Float32Array(s * (e + 1) * 3), n = new Float32Array(s * (e + 1)), f = new Uint32Array(a * e * 6);
  for (let t = 0; t < e; t++)
    for (let i = 0; i <= a; i++) {
      const h = i * c - J / 2, v = t * d;
      r.set([h, j(h, v), -v], (t * s + i) * 3);
    }
  for (let t = 0; t <= a; t++)
    r.set(
      [t * c - J / 2, r[t * 3 + 1], -M],
      (e * s + t) * 3
    );
  for (let t = 0; t <= e; t++)
    for (let i = 0; i <= a; i++) {
      const h = t * s + i, v = Math.max(0, i - 1), A = Math.min(a, i + 1), P = (r[(t * s + A) * 3 + 1] - r[(t * s + v) * 3 + 1]) / ((A - v) * c), R = (t + e - 1) % e * s + i, z = (t + 1) % e * s + i, W = (r[z * 3 + 1] - r[R * 3 + 1]) / (2 * d);
      n[h] = (0.5 - 0.72 * P - 0.48 * W) / Math.hypot(1, P, W), t < e && i < a && f.set(
        [h, h + 1, h + s, h + 1, h + s + 1, h + s],
        (t * a + i) * 6
      );
    }
  return { vertices: r, light: n, indices: f };
}
const ze = [
  // High sky, horizon, cirrus, cloud shadow, half-light, sunlit crest.
  [992825, 10535369, 14377047, 6652830, 11255758, 16120314],
  [2312531, 11717053, 15444905, 6588810, 12111813, 16774373],
  [3161178, 16043164, 16413526, 9534608, 14726815, 16773078],
  [1187637, 8821671, 7830682, 4545396, 8953775, 14477801]
].map((o) => o.map((a) => new k(a))), K = "uniform vec3 zenith, horizon, cirrus, shadow, body, pearl;", be = `
  varying vec2 screen;
  void main() { screen = uv; gl_Position = vec4(position.xy, 0., 1.); }
`, Se = `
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
function Te(o) {
  const a = o.getContext("webgl2", {
    alpha: !1,
    antialias: !1,
    powerPreference: "low-power"
  });
  if (!a) return;
  const e = new he({ canvas: o, context: a });
  e.autoClear = !1;
  const c = new de(56, 1, 0.3, 145), d = new fe(), s = new ue(2, 2), r = (l) => ({ value: l }), n = {
    zenith: r(new k()),
    horizon: r(new k()),
    cirrus: r(new k()),
    shadow: r(new k()),
    body: r(new k()),
    pearl: r(new k()),
    clock: { value: 0 },
    aspect: { value: 1 },
    look: { value: new U() },
    wake: { value: new U() },
    reach: { value: 0 },
    travel: { value: 0 },
    weather: { value: new me() },
    drift: { value: new U() }
  }, f = [
    n.zenith,
    n.horizon,
    n.cirrus,
    n.shadow,
    n.body,
    n.pearl
  ];
  function t(l, G = {}) {
    const F = new N(), $ = new q({
      uniforms: { ...n, ...G },
      vertexShader: be,
      fragmentShader: l,
      depthTest: !1,
      depthWrite: !1
    }), u = new Z(s, $);
    return u.frustumCulled = !1, F.add(u), F;
  }
  const i = new ae(1, 1, { depthBuffer: !1 }), h = t(`
    ${K}
    ${Se}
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
  `), v = new ae(1, 1, {
    minFilter: ne,
    magFilter: ne
  }), A = new N(), P = o.clientWidth < 700, R = Me(P), z = new pe();
  z.setAttribute(
    "position",
    new H(R.vertices, 3)
  ), z.setAttribute("shade", new H(R.light, 1)), z.setIndex(new H(R.indices, 1));
  const W = new q({
    uniforms: n,
    side: ve,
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
      ${K}
      varying float lighting, height, distanceToEye;
      void main() {
        float crest = smoothstep(-4.,9.,height);
        float tone = .77 * smoothstep(-.68,.95,lighting) + .23 * crest;
        vec3 cloud = mix(shadow, body, smoothstep(.06,.68,tone));
        cloud = mix(cloud, pearl, smoothstep(.56,.97,tone));
        float haze = smoothstep(19.,135.,distanceToEye);
        cloud = mix(cloud, mix(body,horizon,.62), haze * .86);
        gl_FragColor = vec4(cloud,1.);
      }`
  }), O = Array.from({ length: 2 }, () => {
    const l = new Z(z, W);
    return A.add(l), l;
  }), re = new we().load(
    new URL("assets/winter/h1ccup-wordmark.svg", document.baseURI).href
  ), D = { value: new U() }, B = { value: new U() }, ie = t(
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
      skyMap: { value: i.texture },
      cloudMap: { value: v.texture },
      wordmark: { value: re },
      grid: D,
      mapSize: B
    }
  ), I = new ye();
  I.setIndex(s.index), I.setAttribute("position", s.getAttribute("position"));
  const L = new Float32Array((P ? 680 : 1600) * 4);
  for (let l = 0; l < L.length; l++) L[l] = Math.random();
  I.setAttribute("seed", new xe(L, 4));
  const Q = new N(), X = new Z(
    I,
    new q({
      uniforms: n,
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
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
      ${K}
      uniform vec4 weather;
      varying float opacity;
      void main() {
        gl_FragColor = vec4(mix(pearl,vec3(1.,.84,.61),weather.y*.55+weather.z), opacity * (1. - .55 * weather.z));
      }`
    })
  );
  X.frustumCulled = !1, Q.add(X);
  let p = 128, w = 0, b = 0, m = 0, Y = 0, ee = 0;
  return {
    draw(l, G, F, $, u) {
      const y = o.clientWidth, x = o.clientHeight;
      if (!y || !x) return;
      if (Y !== y || ee !== x) {
        Y = y, ee = x, e.setPixelRatio(
          Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(175e4 / (y * x)))
        ), e.setSize(y, x, !1), n.aspect.value = c.aspect = y / x, c.updateProjectionMatrix();
        const C = ge.clamp(y / 240, 4, 9), g = Math.max(
          3,
          Math.round(C * e.getPixelRatio())
        );
        D.value.set(
          o.width / g,
          o.height / Math.max(2, Math.round(g * 0.71))
        ), B.value.copy(D.value).ceil(), v.setSize(B.value.x, B.value.y), i.setSize(Math.ceil(y / 3), Math.ceil(x / 3));
      }
      const te = 1 - Math.exp(-l * 2.7);
      w += (F.x - w) * te, b += (F.y - b) * te, m += (Number($) - m) * (1 - Math.exp(-l * 1.35)), p = (p + (1 + 7.6 * m) * l) % M;
      const S = ke(p) + w * (2.1 + m), ce = j(S, p) + 2.6, le = Math.max(
        j(S, p + 7),
        j(S + 2, p + 12)
      ), oe = Math.max(ce, le + 0.6 - 4 * m, 7.4 - 4.8 * m) + 0.16 * Math.sin(G * 0.45);
      c.position.set(S, oe, 0), c.lookAt(S + 1.7 + w * 5.3, oe + 1.9 + b * 2.8, -32), c.rotateZ(
        -w * (0.018 + 0.04 * m) - 0.018 * m * Math.cos(p * 0.09)
      ), O[0].position.z = p, O[1].position.z = p - M, n.clock.value = G, n.travel.value = p, n.look.value.set(w, b), n.wake.value.set(S + w * 5, -13 + b * 4), n.reach.value = Math.min(
        1,
        Math.abs(w) + Math.abs(b) + m
      ), n.weather.value.fromArray(u), n.drift.value.x += l * (2e-3 + u[3] * 7e-3), n.drift.value.y += l * (0.035 * u[0] - 0.014 * u[1] - 8e-3 * u[2] + 0.21 * u[3]);
      for (let C = 0; C < f.length; C++) {
        const g = f[C].value.setRGB(0, 0, 0);
        for (let T = 0; T < u.length; T++) {
          const E = ze[T][C];
          g.r += E.r * u[T], g.g += E.g * u[T], g.b += E.b * u[T];
        }
        g.convertLinearToSRGB();
      }
      e.setRenderTarget(i), e.render(h, d), e.setRenderTarget(v), e.setClearColor(0, 0), e.clear(), e.render(A, c), e.setRenderTarget(null), e.render(ie, d), e.render(Q, c);
    }
  };
}
export {
  Te as makeSeasonScene
};
