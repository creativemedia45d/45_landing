/**
 * The home hero's 3D scene, in plain WebGL.
 *
 * The logo is cut into shards along 45° lines, and each shard is pushed towards
 * or away from one viewpoint along that viewpoint's own sight lines. From there
 * the pieces line up into a perfect 45°; from anywhere else they are a cloud.
 *
 * Shapes use the coordinates of the logo artwork (public/images/45 Logo.png).
 */

type Point = [number, number];
type Vec3 = [number, number, number];

const EYE = 6;
const SCALE = 300;
const LOGO_HALF_WIDTH = 1.55;
const FLOATS = 16;
/** The logo's height in scene units, and how much of that lies above its centre. */
const LOGO_HEIGHT = 590 / SCALE;
const LOGO_ABOVE = 1;

const KIND = { metal: 0, sun: 1, photo: 2 } as const;

/** Repeatable randomness, so the cloud is art-directed rather than different each visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function arc(cx: number, cy: number, inner: number, outer: number, from: number, to: number, step: number) {
  const pieces: Point[][] = [];
  const at = (deg: number, r: number): Point => {
    const a = (deg * Math.PI) / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  for (let d = from; d < to; d += step) {
    pieces.push([at(d, outer), at(d + step, outer), at(d + step, inner), at(d, inner)]);
  }
  return pieces;
}

/** The numerals as convex pieces. */
const NUMERALS: Point[][] = [
  [[667, 36], [667, 129], [439, 407], [314, 469]],
  [[439, 407], [567, 407], [567, 469], [314, 469]],
  [[866, 27], [1058, 27], [1058, 90], [887, 90]],
  [[866, 27], [887, 90], [840, 137], [755, 158]],
  [[755, 158], [840, 137], [841, 197], [755, 221]],
  [[677, 220], [677, 363], [616, 363], [616, 288]],
  ...arc(841, 363, 164.5, 225.5, -90, 180, 3),
];
const DEGREE = arc(1181, 59, 41, 58.5, 0, 360, 10);

/** Keeps the part of a convex polygon where a*x + b*y >= c. */
function clip(poly: Point[], a: number, b: number, c: number): Point[] {
  const out: Point[] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length];
    const dp = a * p[0] + b * p[1] - c;
    const dq = a * q[0] + b * q[1] - c;
    if (dp >= 0) out.push(p);
    if (dp >= 0 !== dq >= 0) {
      const t = dp / (dp - dq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return out;
}

function cuts(from: number, to: number, step: number, random: () => number) {
  const lines = [from];
  while (lines[lines.length - 1] < to) lines.push(lines[lines.length - 1] + step * (0.55 + random() * 0.9));
  return lines;
}

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec3): Vec3 => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** Slides a point of the logo along the sight line from the viewpoint. */
const along = ([x, y]: Point, depth: number): Vec3 => [
  ((x - 777) / SCALE) * depth,
  ((300 - y) / SCALE) * depth,
  EYE * (1 - depth),
];

function buildGeometry(photoCount: number) {
  const random = seeded(45);
  const data: number[] = [];

  const vertex = (p: Vec3, n: Vec3, centre: Vec3, axis: Vec3, spin: number, kind: number, u: number, v: number) =>
    data.push(...p, ...n, ...centre, ...axis, spin, kind, u, v);

  const addShards = (pieces: Point[][], kind: number, step: number) => {
    const rising = cuts(200, 1700, step, random);
    const falling = cuts(-300, 1300, step, random);
    for (let i = 0; i < rising.length - 1; i++) {
      for (let j = 0; j < falling.length - 1; j++) {
        const cell = pieces
          .map((piece) => {
            let p = clip(piece, 1, 1, rising[i]);
            p = clip(p, -1, -1, -rising[i + 1]);
            p = clip(p, 1, -1, falling[j]);
            return clip(p, -1, 1, -falling[j + 1]);
          })
          .filter((p) => p.length > 2);
        if (!cell.length) continue;

        const points = cell.flat();
        const middle: Point = [
          points.reduce((s, p) => s + p[0], 0) / points.length,
          points.reduce((s, p) => s + p[1], 0) / points.length,
        ];
        const depth = 0.6 + random() * 0.95;
        const back = depth + 0.035 + random() * 0.05;
        const centre = along(middle, (depth + back) / 2);
        const axis = unit([random() - 0.5, random() - 0.5, random() - 0.5]);
        const spin = (random() - 0.5) * 5;
        const tone = random();
        const facet = unit([(random() - 0.5) * 0.5, (random() - 0.5) * 0.5, 1]);
        const put = (p: Point, d: number, n: Vec3) =>
          vertex(along(p, d), n, centre, axis, spin, kind, tone, (p[0] + p[1]) / 1700);

        for (const poly of cell) {
          for (let k = 1; k < poly.length - 1; k++) {
            for (const p of [poly[0], poly[k], poly[k + 1]]) put(p, depth, facet);
            for (const p of [poly[0], poly[k], poly[k + 1]]) put(p, back, [-facet[0], -facet[1], -1]);
          }
          const inside = along(
            [poly.reduce((s, p) => s + p[0], 0) / poly.length, poly.reduce((s, p) => s + p[1], 0) / poly.length],
            depth
          );
          poly.forEach((p, k) => {
            const q = poly[(k + 1) % poly.length];
            const a = along(p, depth);
            let n = unit(cross(sub(along(q, depth), a), sub(along(p, back), a)));
            if (dot(n, sub(a, inside)) < 0) n = [-n[0], -n[1], -n[2]];
            put(p, depth, n);
            put(q, depth, n);
            put(p, back, n);
            put(p, back, n);
            put(q, depth, n);
            put(q, back, n);
          });
        }
      }
    }
  };

  addShards(NUMERALS, KIND.metal, 74);
  addShards(DEGREE, KIND.sun, 48);

  // Photographs lie edge-on to the viewpoint, so they vanish as the logo resolves.
  for (let i = 0; i < 20; i++) {
    const bearing = (i / 20) * Math.PI * 2 + random() * 0.4;
    const reach = 0.8 + random() * 2.2;
    const depth = 0.5 + random() * 1.2;
    const centre: Vec3 = [
      Math.cos(bearing) * reach * depth * 1.3,
      Math.sin(bearing) * reach * depth * 0.75,
      EYE * (1 - depth),
    ];
    const ray = unit(sub(centre, [0, 0, EYE]));
    const up = unit(cross(ray, unit([random() - 0.5, 1, random() * 0.4])));
    const n = unit(cross(ray, up));
    const w = 0.55 + random() * 0.45;
    const h = w * 0.66;
    const corner = (a: number, b: number): Vec3 => [
      centre[0] + ray[0] * a * w + up[0] * b * h,
      centre[1] + ray[1] * a * w + up[1] * b * h,
      centre[2] + ray[2] * a * w + up[2] * b * h,
    ];
    const slot = i % photoCount;
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [-1, 1], [1, -1], [1, 1]]) {
      vertex(
        corner(a, b), n, centre, ray, (random() > 0.5 ? 1 : -1) * 1.1, KIND.photo,
        ((slot % 3) + 0.5 + a * 0.495) / 3,
        (Math.floor(slot / 3) + 0.5 - b * 0.495) / 2
      );
    }
  }

  const dust: number[] = [];
  for (let i = 0; i < 420; i++) {
    dust.push((random() - 0.5) * 13, (random() - 0.5) * 8, (random() - 0.5) * 12, random());
  }
  return { solid: new Float32Array(data), dust: new Float32Array(dust) };
}

const CAMERA = `
uniform vec4 uView; // yaw, pitch, distance, unused
uniform vec4 uLens; // focal x, focal y, offset x, offset y
vec3 toCamera(vec3 p) {
  float cy = cos(uView.x), sy = sin(uView.x), cx = cos(uView.y), sx = sin(uView.y);
  p = vec3(cy * p.x - sy * p.z, p.y, sy * p.x + cy * p.z);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  p.z -= uView.z;
  return p;
}
vec4 project(vec3 c) {
  float w = -c.z;
  return vec4(c.x * uLens.x + uLens.z * w, c.y * uLens.y + uLens.w * w, w * 1.004 - 0.2, w);
}`;

const SOLID_VS = `
attribute vec3 aPos, aNormal, aCentre, aAxis;
attribute vec4 aInfo; // spin, kind, u, v
uniform float uChaos, uTime;
varying vec3 vNormal, vCamera;
varying vec3 vInfo;
${CAMERA}
vec3 turn(vec3 v, vec3 k, float a) {
  return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a));
}
void main() {
  bool photo = aInfo.y > 1.5;
  float a = aInfo.x * uChaos * (photo ? 1.0 : 1.0 + 0.12 * sin(uTime * 0.7 + aInfo.x * 9.0));
  vec3 local = aPos - aCentre;
  if (photo) local *= smoothstep(0.02, 0.5, uChaos);
  vec3 centre = aCentre * (1.0 + (photo ? 0.0 : 0.16 * uChaos));
  vCamera = toCamera(centre + turn(local, aAxis, a));
  vec3 n = turn(aNormal, aAxis, a);
  vNormal = toCamera(n) - toCamera(vec3(0.0));
  vInfo = aInfo.yzw;
  gl_Position = project(vCamera);
}`;

const SOLID_FS = `
precision highp float;
varying vec3 vNormal, vCamera;
varying vec3 vInfo;
uniform sampler2D uPhotos;
uniform float uTime, uSweep, uChaos;
vec3 studio(vec3 r) {
  // A dark room with a warm softbox above, a cool one at the side and a low gold bounce.
  float top = smoothstep(0.15, 0.95, r.y);
  float side = smoothstep(0.55, 0.95, -r.x) * 0.55;
  float strip = smoothstep(0.06, 0.0, abs(r.x * 0.8 + r.y * 0.6 - 0.35));
  return vec3(0.10, 0.085, 0.07) + vec3(1.0, 0.9, 0.76) * top + vec3(0.42, 0.52, 0.68) * side
    + vec3(1.0, 0.86, 0.62) * strip * 0.7 + vec3(0.5, 0.33, 0.12) * smoothstep(0.1, 0.9, -r.y);
}
void main() {
  vec3 v = normalize(-vCamera);
  vec3 n = normalize(vNormal);
  if (dot(n, v) < 0.0) n = -n;
  float facing = dot(n, v);
  vec3 room = studio(reflect(-v, n));
  vec3 c;
  if (vInfo.x > 1.5) {
    c = texture2D(uPhotos, vInfo.yz).rgb * (0.8 + 0.8 * facing) + room * 0.08;
  } else if (vInfo.x > 0.5) {
    c = vec3(0.92, 0.45, 0.13) * (0.85 + 0.35 * facing) + room * 0.18;
  } else {
    vec3 ivory = vec3(0.95, 0.88, 0.79);
    vec3 gold = vec3(0.80, 0.62, 0.32);
    vec3 metal = mix(ivory, gold, smoothstep(0.45, 1.0, vInfo.y));
    float cap = smoothstep(0.75, 0.96, facing);
    c = metal * mix(room * 1.05 + 0.07, room * 0.5 + 0.84, cap);
    float sheen = smoothstep(0.10, 0.0, abs(vInfo.z - uSweep));
    c += vec3(1.0, 0.85, 0.55) * sheen * 0.5 * (1.0 - uChaos);
  }
  float depth = -vCamera.z;
  c = mix(c, vec3(0.055, 0.063, 0.078), smoothstep(5.5, 14.0, depth) * 0.9);
  gl_FragColor = vec4(c, 1.0);
}`;

const DUST_VS = `
attribute vec4 aDust;
uniform float uTime, uPixels;
varying float vGlow;
${CAMERA}
void main() {
  vec3 p = aDust.xyz + 0.18 * vec3(sin(uTime * 0.3 + aDust.w * 40.0), cos(uTime * 0.24 + aDust.w * 70.0), 0.0);
  vec3 c = toCamera(p);
  float w = max(0.3, -c.z);
  vGlow = (0.12 + 0.5 * aDust.w * aDust.w) * step(0.3, -c.z);
  gl_Position = project(c);
  gl_PointSize = min(26.0, (4.0 + 16.0 * aDust.w * aDust.w * aDust.w) / w * 2.4) * uPixels;
}`;

const DUST_FS = `
precision mediump float;
varying float vGlow;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.1, d) * vGlow;
  gl_FragColor = vec4(vec3(0.96, 0.76, 0.42) * a, a * 0.6);
}`;

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const shader = gl.createShader(type);
    if (!p || !shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.error("Hero shader failed", gl.getProgramInfoLog(p), gl.getError());
    return null;
  }
  return p;
}

/** Seconds into the arrival at which the logo reads as settled. */
const SETTLED_AT = 3.4;

export interface AngleScene {
  /** Knocks the view off its angle; it always finds its way back. */
  nudge: (dx: number, dy: number) => void;
  /** 0 at the top of the page, 1 once the hero has scrolled away. */
  setScroll: (progress: number) => void;
  destroy: () => void;
}

/** Returns null when WebGL is unavailable, so the page can show the plain logo. */
export function createAngleScene(
  canvas: HTMLCanvasElement,
  /** Box within the canvas that the resolved logo should fill. */
  frame: HTMLElement,
  photos: string[],
  options: {
    still: boolean;
    delay: number;
    /** Called once, when the shards have settled into the logo. */
    onSettled: () => void;
  }
): AngleScene | null {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const solid = program(gl, SOLID_VS, SOLID_FS);
  const dusty = program(gl, DUST_VS, DUST_FS);
  if (!solid || !dusty) return null;

  const geometry = buildGeometry(photos.length);
  const solidBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, solidBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, geometry.solid, gl.STATIC_DRAW);
  const dustBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dustBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, geometry.dust, gl.STATIC_DRAW);

  // All photographs share one 3 x 2 sheet, filled in as each one loads.
  const sheet = document.createElement("canvas");
  sheet.width = 1536;
  sheet.height = 1024;
  const ink = sheet.getContext("2d");
  const texture = gl.createTexture();
  let destroyed = false;
  const upload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, sheet);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  if (ink) {
    ink.fillStyle = "#2A2C31";
    ink.fillRect(0, 0, sheet.width, sheet.height);
  }
  upload();
  photos.forEach((src, i) => {
    const img = new window.Image();
    img.onload = () => {
      if (destroyed || !ink) return;
      // Cover-crop to 3:2, then store it squeezed into a square cell.
      const w = Math.min(img.width, img.height * 1.5);
      const h = w / 1.5;
      ink.drawImage(img, (img.width - w) / 2, (img.height - h) / 2, w, h, (i % 3) * 512, Math.floor(i / 3) * 512, 512, 512);
      upload();
    };
    img.src = src;
  });

  const uniforms = (p: WebGLProgram) => (name: string) => gl.getUniformLocation(p, name);
  const su = uniforms(solid);
  const du = uniforms(dusty);
  const solidAt = {
    view: su("uView"), lens: su("uLens"), chaos: su("uChaos"), time: su("uTime"), sweep: su("uSweep"),
  };
  const dustAt = { view: du("uView"), lens: du("uLens"), time: du("uTime"), pixels: du("uPixels") };
  const solidAttributes = (["aPos", "aNormal", "aCentre", "aAxis", "aInfo"] as const).map(
    (name, i) => [gl.getAttribLocation(solid, name), i === 4 ? 4 : 3, i * 12] as const
  );
  const dustAttribute = gl.getAttribLocation(dusty, "aDust");

  let pixels = 1;
  let frameTop = 0;
  let frameHeight = 0;
  const resize = () => {
    pixels = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 1024 ? 2 : 1.75);
    canvas.width = Math.round(canvas.clientWidth * pixels);
    canvas.height = Math.round(canvas.clientHeight * pixels);
    const box = frame.getBoundingClientRect();
    frameTop = box.top - canvas.getBoundingClientRect().top;
    frameHeight = box.height;
  };

  let yaw = 0;
  let pitch = 0;
  let yawSpeed = 0;
  let pitchSpeed = 0;
  let scroll = 0;
  let age = options.still ? 100 : -options.delay;
  let announced = false;

  const draw = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    // Arrival: swing in from behind the cloud and settle on the angle.
    const t = Math.min(1, Math.max(0, age / 4));
    const arriving = Math.pow(1 - t, 3.2);
    const viewYaw = yaw - arriving * 3.6 + scroll * 1.5;
    const viewPitch = pitch + arriving * 0.55 - scroll * 0.25;
    const distance = EYE * (1 - 0.35 * arriving - 0.55 * scroll);
    const off = Math.hypot(viewYaw, viewPitch);
    const chaos = Math.min(1, off / 0.75);
    const settled = chaos * chaos * (3 - 2 * chaos);

    const scale = Math.min(frameHeight / LOGO_HEIGHT, (w * 0.4) / LOGO_HALF_WIDTH);
    const middle = frameTop + scale * LOGO_ABOVE;
    const focal = scale * EYE;
    const lens = [(2 * focal) / w, (2 * focal) / h, 0, 1 - (2 * middle) / h] as const;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);

    gl.useProgram(solid);
    gl.bindBuffer(gl.ARRAY_BUFFER, solidBuffer);
    for (const [at, size, offset] of solidAttributes) {
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, FLOATS * 4, offset);
    }
    gl.uniform4f(solidAt.view, viewYaw, viewPitch, distance, 0);
    gl.uniform4f(solidAt.lens, ...lens);
    gl.uniform1f(solidAt.chaos, settled);
    gl.uniform1f(solidAt.time, age);
    gl.uniform1f(solidAt.sweep, options.still ? -1 : ((age - 3.6) % 6) / 2.4);
    gl.drawArrays(gl.TRIANGLES, 0, geometry.solid.length / FLOATS);
    for (const [at] of solidAttributes) gl.disableVertexAttribArray(at);

    gl.depthMask(false);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(dusty);
    gl.bindBuffer(gl.ARRAY_BUFFER, dustBuffer);
    gl.enableVertexAttribArray(dustAttribute);
    gl.vertexAttribPointer(dustAttribute, 4, gl.FLOAT, false, 16, 0);
    gl.uniform4f(dustAt.view, viewYaw, viewPitch, distance, 0);
    gl.uniform4f(dustAt.lens, ...lens);
    gl.uniform1f(dustAt.time, age);
    gl.uniform1f(dustAt.pixels, pixels);
    gl.drawArrays(gl.POINTS, 0, geometry.dust.length / 4);
    gl.disableVertexAttribArray(dustAttribute);
  };

  let request = 0;
  let last = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    age += dt;
    // A soft spring back to the angle.
    yawSpeed += (-yaw * 9 - yawSpeed * 3.4) * dt;
    pitchSpeed += (-pitch * 9 - pitchSpeed * 3.4) * dt;
    yaw += yawSpeed * dt;
    pitch += pitchSpeed * dt;
    draw();
    if (!announced && age >= SETTLED_AT) {
      announced = true;
      options.onSettled();
    }
    request = window.requestAnimationFrame(tick);
  };
  const stop = () => {
    window.cancelAnimationFrame(request);
    request = 0;
    last = 0;
  };

  const sizes = new ResizeObserver(() => {
    resize();
    draw();
  });
  sizes.observe(canvas);
  sizes.observe(frame);
  // Only animate while the hero is on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    if (options.still) return;
    if (entry.isIntersecting && !request) request = window.requestAnimationFrame(tick);
    else if (!entry.isIntersecting) stop();
  });
  visibility.observe(canvas);

  return {
    nudge: (dx, dy) => {
      if (options.still || age < 3) return;
      const limit = (v: number) => Math.min(4.5, Math.max(-4.5, v));
      yawSpeed = limit(yawSpeed + dx * 5.5);
      pitchSpeed = Math.min(1.6, Math.max(-1.6, pitchSpeed + dy * 2.4));
    },
    setScroll: (progress) => {
      if (!options.still) scroll = progress;
    },
    destroy: () => {
      destroyed = true;
      stop();
      sizes.disconnect();
      visibility.disconnect();
      gl.deleteBuffer(solidBuffer);
      gl.deleteBuffer(dustBuffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(solid);
      gl.deleteProgram(dusty);
    },
  };
}
