const vertex = `
  attribute vec2 texCoord;
  uniform float strength;
  uniform float time;
  uniform vec2 pointer;
  varying vec2 uv;
  varying float crease;

  void main() {
    uv = texCoord;
    float side = smoothstep(0.12, 0.46, abs(uv.x - 0.5));
    float loose = smoothstep(0.14, 0.88, uv.y) * (0.64 + 0.36 * side);
    vec2 fromPointer = (uv - pointer) * vec2(1.0, 1.15);
    float distanceToPointer = length(fromPointer);
    float local = exp(-3.2 * distanceToPointer);
    float broad = 13.5 * uv.y + 6.0 * uv.x - 6.0 * time;
    float echo = 21.5 * uv.y - 8.0 * uv.x - 8.0 * time;
    float ripple = 23.0 * distanceToPointer - 9.0 * time;
    float fold = 0.68 * sin(broad) + 0.22 * sin(echo) + 0.32 * local * sin(ripple);
    float weight = loose * strength;
    vec2 offset = vec2(
      fold * 0.020 + 0.016 * sin(3.6 * time - uv.y * 4.2),
      0.014 * cos(broad) + 0.006 * sin(echo) + 0.005 * local * cos(ripple)
    ) * weight;
    crease = (0.66 * cos(broad) + 0.27 * cos(echo) + 0.31 * local * cos(ripple)) * weight;
    vec2 position = (uv + offset) * vec2(2.0, -2.0) + vec2(-1.0, 1.0);
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = `
  precision mediump float;
  uniform sampler2D image;
  varying vec2 uv;
  varying float crease;

  void main() {
    vec4 knit = texture2D(image, uv);
    vec3 lit = knit.rgb * (1.0 + 0.25 * crease);
    lit += vec3(0.12, 0.16, 0.24) * max(crease, 0.0) * 0.52;
    gl_FragColor = vec4(lit, knit.a);
  }
`;

function compile(gl: WebGLRenderingContext, source: string, type: number) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Cloth shader unavailable");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const reason = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(reason ?? "Cloth shader compilation failed");
  }
  return shader;
}

export function makeCloth(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  const mesh = gl.createBuffer();
  const cells = gl.createBuffer();
  const texture = gl.createTexture();
  const meshShader = compile(gl, vertex, gl.VERTEX_SHADER);
  const colorShader = compile(gl, fragment, gl.FRAGMENT_SHADER);
  gl.attachShader(program, meshShader);
  gl.attachShader(program, colorShader);
  gl.linkProgram(program);
  gl.deleteShader(meshShader);
  gl.deleteShader(colorShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const slices = 48;
  const columns = slices + 1;
  const coords = new Float32Array(columns * columns * 2);
  const faces = new Uint16Array(slices * slices * 6);
  let face = 0;
  for (let row = 0; row < columns; row++) {
    for (let col = 0; col < columns; col++) {
      const index = row * columns + col;
      coords[index * 2] = col / slices;
      coords[index * 2 + 1] = row / slices;
      if (row === slices || col === slices) continue;
      const down = index + columns;
      faces.set([index, down, index + 1, index + 1, down, down + 1], face);
      face += 6;
    }
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(gl.ARRAY_BUFFER, coords, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, cells);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, faces, gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(program, "texCoord");
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(uv);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.clearColor(0, 0, 0, 0);

  const clock = gl.getUniformLocation(program, "time");
  const wind = gl.getUniformLocation(program, "strength");
  const origin = gl.getUniformLocation(program, "pointer");
  return {
    resize(width: number, height: number) {
      const scale = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(time: number, strength: number, x: number, y: number) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(clock, time);
      gl.uniform1f(wind, strength);
      gl.uniform2f(origin, x, y);
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}
