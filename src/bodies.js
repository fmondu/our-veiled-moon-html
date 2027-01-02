// Materials and meshes. Lighting is computed from the true geometry in the shaders,
// so the phases and the eclipse are never drawn by hand.
import * as THREE from 'three';
import { MOON_R, NORTH, toScene } from './sky.js';

const V = THREE.Vector3;

/** 0 in dark mode, 1 in light mode. Every material reads it. */
export const LIGHT = { value: 0 };

// In the dark, glowing things add light to black. In light mode the same things are ink on white.
// Premultiplied blending covers both, so one setting switches between them.
const glow = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
};
const ink = (colour, strength = 1) => /* glsl */ `
  #include <colorspace_fragment>
  float amount = clamp(max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)) * ${strength.toFixed(2)}, 0., 1.);
  gl_FragColor = mix(vec4(gl_FragColor.rgb, 0.), vec4(vec3(${colour}) * amount, amount), light);`;

async function texture(url, srgb) {
  const t = await new THREE.TextureLoader().loadAsync(url);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 16;
  return t;
}

export async function loadAssets() {
  const src = window.VEILED_ASSETS;
  const tex = (key, srgb) => texture(src[key], srgb);
  const [moonColor, moonNormal, earthDay, earthMasks, milkyWay] = await Promise.all([
    tex('moonColor', true), tex('moonNormal'), tex('earthDay', true), tex('earthMasks'), tex('milkyWay'),
  ]);
  milkyWay.generateMipmaps = false;
  milkyWay.minFilter = THREE.LinearFilter;
  const bytes = Uint8Array.from(atob(src.stars.split(',')[1]), (c) => c.charCodeAt(0));
  return { moonColor, moonNormal, earthDay, earthMasks, milkyWay, stars: new DataView(bytes.buffer) };
}

const surfaceVertex = /* glsl */ `
  varying vec2 vUv; varying vec3 vN; varying vec3 vWorld; varying vec3 vNorth;
  void main() {
    vUv = uv;
    vN = normalize(mat3(modelMatrix) * normal);
    vNorth = normalize(mat3(modelMatrix) * vec3(0., 1., 0.));
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

/**
 * Brings in a large picture without stopping the page: unpacked in the background, then handed to the graphics chip a
 * strip at a time. `quiet()` resolves when nobody is moving anything.
 */
async function bigTexture(url, srgb, renderer, quiet) {
  const blob = await (await fetch(url)).blob();
  const whole = await createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const t = new THREE.DataTexture(null, whole.width, whole.height);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 16;
  t.source.dataReady = false; // only sets the room aside
  t.needsUpdate = true;
  await quiet();
  renderer.initTexture(t);
  const ROWS = 256;
  const place = new THREE.Vector2();
  for (let y = 0; y < whole.height; y += ROWS) {
    const rows = Math.min(ROWS, whole.height - y);
    const strip = await createImageBitmap(whole, 0, y, whole.width, rows);
    await quiet();
    t.generateMipmaps = y + rows >= whole.height; // the smaller copies are made once, at the end
    renderer.copyTextureToTexture(new THREE.Texture(strip), t, null, place.set(0, y));
    strip.close();
    await new Promise(requestAnimationFrame);
  }
  whole.close();
  return t;
}

/** Swaps in the sharper Moon maps once they have arrived. */
export async function sharpenMoon(moon, renderer, quiet) {
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'js/moon-hd.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  const src = window.VEILED_MOON_HD;
  delete window.VEILED_MOON_HD;
  const u = moon.material.uniforms;
  for (const [slot, url, srgb] of [[u.map, src.moonColor, true], [u.bump, src.moonNormal, false]]) {
    const next = await bigTexture(url, srgb, renderer, quiet);
    slot.value.dispose();
    slot.value = next;
  }
}

export function makeMoon(assets, shared) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      ...shared,
      map: { value: assets.moonColor },
      bump: { value: assets.moonNormal },
      moonPos: { value: new V() }, // true position, in Earth radii
      slopes: { value: new THREE.Vector2() },
      earthGlow: { value: 0 },
      lamp: { value: 0 }, // 1 lights the whole face, for reading the map
    },
    vertexShader: surfaceVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D map, bump; uniform vec3 sunDir, moonPos; uniform vec2 slopes; uniform float earthGlow, lamp;
      varying vec2 vUv; varying vec3 vN, vWorld, vNorth;
      void main() {
        vec3 N = normalize(vN);
        vec3 east = normalize(cross(vNorth, N));
        vec3 north = cross(N, east);
        vec3 b = texture2D(bump, vUv).xyz * 2. - 1.;
        vec3 R = normalize(east * b.x * .75 + north * b.y * .75 + N * b.z);
        vec3 eye = normalize(cameraPosition - vWorld);
        vec3 albedo = texture2D(map, vUv).rgb;
        albedo = mix(albedo, vec3(dot(albedo, vec3(.3, .6, .1))), .45);

        // Lunar soil scatters light back the way it came, so a full Moon is not dimmer at its edge
        float facing = dot(R, sunDir);
        float mu0 = .5 * (facing + sqrt(facing * facing + .0012)) * smoothstep(.0, .05, dot(N, sunDir));
        float mu = max(dot(N, eye), .05);
        float lit = mix(mu0, 2. * mu0 / (mu0 + mu), .6);
        lit *= 1. - smoothstep(.985, .998, -dot(sunDir, eye)); // lost in the Sun's glare at new Moon

        // Earth's shadow, from this point's real distance to the shadow's axis
        vec3 p = moonPos + N * ${MOON_R.toFixed(5)};
        float along = -dot(p, sunDir);
        float off = length(p + sunDir * along);
        float umbra = 1.01 - along * slopes.x;
        float penumbra = 1.01 + along * slopes.y;
        float sun = 1.;
        vec3 veil = vec3(0.);
        if (along > 0.) {
          sun = smoothstep(umbra - .015, penumbra, off);
          sun = mix(sun, pow(sun, .6), .7);
          // Totality is exposed longer, as the eye and a camera both do
          float deep = 1. - smoothstep(.0, 1., length(moonPos + sunDir * -dot(moonPos, sunDir)) / (umbra + .1));
          float edge = clamp(off / umbra, 0., 1.);
          vec3 red = mix(vec3(.30, .035, .012), vec3(.95, .26, .09), edge * edge);
          veil = red * (.10 + .75 * smoothstep(0., .45, deep)) * (1. - smoothstep(umbra - .03, umbra + .05, off));
        }

        // Earthshine: sunlight returned by Earth, onto the side that faces us
        float shine = max(dot(R, -normalize(moonPos)), 0.) * earthGlow;
        vec3 c = albedo * (lit * sun * 1.15 + lit * veil + shine * vec3(.030, .036, .050));

        // A lamp over the viewer's shoulder, so that no side is in the dark
        vec3 side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float face = max(dot(R, normalize(eye + up * .5 - side * .5)), 0.);
        // It comes up like a dawn, at once along the shadow's edge and from there across to the far side
        float day = dot(N, sunDir);
        float dawn = smoothstep(0., 1., lamp * 2.02 - .5 * (sqrt(day * day + .04) - day));
        c = mix(c, albedo * (.2 + .75 * face), dawn);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(MOON_R, 256, 128), material);
}

export function makeEarth(assets, shared) {
  const group = new THREE.Group();
  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(1, 128, 64),
    new THREE.ShaderMaterial({
      uniforms: { ...shared, map: { value: assets.earthDay }, masks: { value: assets.earthMasks } },
      vertexShader: surfaceVertex,
      fragmentShader: /* glsl */ `
        uniform sampler2D map, masks; uniform vec3 sunDir;
        varying vec2 vUv; varying vec3 vN, vWorld;
        void main() {
          vec3 N = normalize(vN), eye = normalize(cameraPosition - vWorld);
          float s = dot(N, sunDir), day = smoothstep(-.08, .18, s);
          vec3 k = texture2D(masks, vUv).rgb; // city lights, ocean, cloud
          vec3 ground = texture2D(map, vUv).rgb * 1.25;
          float glint = pow(max(dot(reflect(-sunDir, N), eye), 0.), 40.) * k.g * .35;
          vec3 c = mix(ground, vec3(.85), k.b * .8) * max(s, 0.) + glint * max(s, 0.);
          c += vec3(1., .72, .42) * smoothstep(.22, .9, k.r) * .8 * (1. - day) * (1. - k.b * .7);
          float rim = pow(1. - max(dot(N, eye), 0.), 3.);
          c += vec3(.22, .42, .95) * rim * day * .8;
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`,
    }),
  );
  const air = new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 96, 48),
    new THREE.ShaderMaterial({
      uniforms: { ...shared, light: LIGHT },
      vertexShader: surfaceVertex,
      fragmentShader: /* glsl */ `
        uniform vec3 sunDir; uniform float light; varying vec3 vN, vWorld;
        void main() {
          float graze = abs(dot(normalize(vN), normalize(cameraPosition - vWorld)));
          float a = pow(smoothstep(0., .34, graze), 2.) * smoothstep(-.25, .5, dot(vN, sunDir));
          gl_FragColor = vec4(vec3(.25, .45, 1.) * a * .55, 1.);
          ${ink('.35, .55, 1.', 0.9)}
        }`,
      side: THREE.BackSide, ...glow,
    }),
  );
  group.add(globe, air);
  group.userData.globe = globe;
  return group;
}

export function makeSun() {
  const group = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.SphereGeometry(1, 64, 32),
    new THREE.ShaderMaterial({
      uniforms: { light: LIGHT },
      vertexShader: surfaceVertex,
      fragmentShader: /* glsl */ `
        uniform float light; varying vec3 vN, vWorld;
        void main() {
          float mu = max(dot(normalize(vN), normalize(cameraPosition - vWorld)), 0.);
          gl_FragColor = vec4(vec3(1., .97, .92) * mix(vec3(1., .84, .62), vec3(1.), pow(mu, .55)), 1.);
          #include <colorspace_fragment>
          // In the negative sky of light mode, the Sun is black like every other star
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.), light);
        }`,
    }),
  );
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let i = 0; i <= 20; i++) {
    const r = i / 20;
    grad.addColorStop(r, `rgba(255,${Math.round(244 - 30 * r)},${Math.round(226 - 50 * r)},${(0.62 * (1 - r) ** 2.6).toFixed(4)})`);
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
  );
  halo.scale.setScalar(7);
  group.add(disc, halo);
  group.userData.setLight = (on) => {
    halo.material.blending = on ? THREE.NormalBlending : THREE.AdditiveBlending;
    halo.material.color.set(on ? '#000000' : '#ffffff');
  };
  return group;
}

/** Colour of a star from its temperature (Tanner Helland's blackbody fit, softened towards white). */
function starColour(k) {
  const t = Math.min(Math.max(k, 2000), 30000) / 100;
  const r = t <= 66 ? 255 : 329.7 * (t - 60) ** -0.1332;
  const g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * (t - 60) ** -0.0755;
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305;
  return [r, g, b].map((v) => 0.25 + (0.75 * Math.min(Math.max(v, 0), 255)) / 255);
}

const PLANET_COLOURS = [[1, 0.9, 0.8], [1, 0.98, 0.9], [1, 0.68, 0.48], [1, 0.93, 0.82], [1, 0.9, 0.7]];

export function makeStars(assets) {
  const data = assets.stars;
  const count = data.byteLength / 8;
  const n = count + PLANET_COLOURS.length;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const mag = new Float32Array(n).fill(9);
  const v = new V();
  for (let i = 0; i < count; i++) {
    const ra = (data.getUint16(i * 8, true) / 65535) * Math.PI * 2;
    const dec = (data.getInt16(i * 8 + 2, true) / 32767) * (Math.PI / 2);
    toScene(Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec), v).toArray(pos, i * 3);
    mag[i] = data.getInt16(i * 8 + 4, true) / 100;
    col.set(starColour(data.getInt16(i * 8 + 6, true)), i * 3);
  }
  PLANET_COLOURS.forEach((c, i) => col.set(c, (count + i) * 3));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute('tint', new THREE.BufferAttribute(col, 3));
  geometry.setAttribute('mag', new THREE.BufferAttribute(mag, 1));
  geometry.setAttribute('planet', new THREE.BufferAttribute(new Float32Array(n).fill(1, count), 1));
  const points = new THREE.Points(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: { px: { value: 1 }, light: LIGHT },
      vertexShader: /* glsl */ `
        attribute vec3 tint; attribute float mag, planet; uniform float px;
        varying vec3 vC; varying float vCore, vRays, vSize, vPower, vPlanet;
        void main() {
          vPlanet = planet;
          vCore = 1.7 + 7. * pow(10., -.15 * (mag + 1.5)); // width of the bright centre, in pixels
          vRays = (1. - smoothstep(.8, 4.4, mag)) * (1. - planet);
          vPower = clamp(pow(10., -.16 * (mag - 3.2)), .16, 1.);
          vSize = vCore * (1.6 + 8. * max(vRays, .25 * planet));
          vC = tint;
          gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
          gl_PointSize = vSize * px;
        }`,
      fragmentShader: /* glsl */ `
        uniform float light; varying vec3 vC; varying float vCore, vRays, vSize, vPower, vPlanet;
        void main() {
          vec2 p = gl_PointCoord - .5;
          float d = length(p) * 2.; // 1 at the rim
          vec2 q = abs(p) * vSize;  // pixels from the centre
          float r = length(q);
          float rim = pow(max(1. - d, 0.), 1.5);

          // A hot centre, a halo in the star's own colour, and the rays a lens draws around bright points.
          // Planets are small discs, so they get a flat face and no rays.
          float core = mix(exp(-pow(r / (vCore * .30), 2.)), 1. - smoothstep(vCore * .36, vCore * .36 + 1., r), vPlanet);
          float halo = rim * .34 / (1. + pow(r / (vCore * .5), 2.));
          float thin = .45 + vCore * .05;
          float reach = vSize * .18;
          float rays = exp(-q.y / thin) * exp(-q.x / reach) + exp(-q.x / thin) * exp(-q.y / reach);
          vec2 s = abs(vec2(q.x + q.y, q.x - q.y)) * .707;
          rays += .35 * exp(-s.y / thin) * exp(-s.x / (reach * .5));
          vec3 deep = vC * vC; // stronger colour away from the centre
          vec3 c = mix(vC, vec3(1.), .45 * (1. - vPlanet)) * core + deep * (halo * max(vRays, .5) + rays * vRays * rim * .9);
          gl_FragColor = vec4(c * vPower, 1.);
          ${ink('0.', 1.25)}
        }`,
      ...glow,
    }),
  );
  points.frustumCulled = false;
  points.userData.setPlanets = (list) => {
    list.forEach((p, i) => {
      p.dir.toArray(pos, (count + i) * 3);
      mag[count + i] = p.mag;
    });
    geometry.attributes.position.needsUpdate = geometry.attributes.mag.needsUpdate = true;
  };
  return points;
}

export function makeMilkyWay(assets) {
  const X = toScene(1, 0, 0);
  const Y = toScene(0, 1, 0);
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 48, 24),
    new THREE.ShaderMaterial({
      uniforms: { light: LIGHT, map: { value: assets.milkyWay }, X: { value: X }, Y: { value: Y }, Z: { value: NORTH } },
      vertexShader: /* glsl */ `
        varying vec3 vD;
        void main() { vD = position; gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww; }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D map; uniform float light; uniform vec3 X, Y, Z; varying vec3 vD;
        void main() {
          vec3 d = normalize(vD);
          float ra = atan(dot(d, Y), dot(d, X)) / 6.2831853;
          float dec = asin(clamp(dot(d, Z), -1., 1.)) / 3.14159265 + .5;
          float m = texture2D(map, vec2(ra, dec)).r;
          float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 255. * .12;
          gl_FragColor = vec4(vec3(.0011, .0009, .0017) + vec3(.042, .037, .056) * m + dither, 1.);
          #include <colorspace_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.) - vec3(.20, .21, .13) * m, light);
        }`,
      side: THREE.BackSide, depthWrite: false,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = -2;
  return mesh;
}

/** The umbra or penumbra as a translucent cone, running from Earth along +Y. */
export function makeShadow(strength, umbra) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 1, 96, 48, true).translate(0, 0.5, 0),
    new THREE.ShaderMaterial({
      uniforms: { slope: { value: 0 }, scale: { value: 1 }, opacity: { value: 0 }, light: LIGHT },
      vertexShader: /* glsl */ `
        uniform float slope, scale; varying float vAlong; varying vec3 vN, vWorld;
        void main() {
          vAlong = position.y;
          float r = 1. + slope * position.y * 92.;
          vec4 w = modelMatrix * vec4(position.x * r * .995, position.y * 92. * scale, position.z * r * .995, 1.);
          vWorld = w.xyz;
          vN = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z));
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform float opacity, light; varying float vAlong; varying vec3 vN, vWorld;
        void main() {
          float face = abs(dot(normalize(vN), normalize(cameraPosition - vWorld)));
          float a = mix(.45, 1., pow(1. - face, 2.)) * (1. - smoothstep(.55, 1., vAlong)) * opacity * ${strength.toFixed(3)};
          gl_FragColor = vec4(${umbra ? 'vec3(.40, .34, .60)' : 'vec3(.34, .31, .46)'} * a, 1.);
          ${umbra ? ink('.51, .45, .68', 1.05) : ink('.56, .53, .68', 0.85)}
        }`,
      side: THREE.DoubleSide, ...glow,
    }),
  );
  mesh.frustumCulled = false;
  return mesh;
}

/** The Moon's real path, fading away from where it is now. */
export function makeOrbit(points, times) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  geometry.setAttribute('day', new THREE.Float32BufferAttribute(times, 1));
  const line = new THREE.Line(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: { now: { value: 0 }, opacity: { value: 0 }, light: LIGHT },
      vertexShader: /* glsl */ `
        attribute float day; uniform float now; varying float vA;
        void main() {
          float d = day - now;
          vA = d < 0. ? .9 * smoothstep(-15., -1., d) : .28 * (1. - smoothstep(9., 13., d));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: /* glsl */ `
        uniform float opacity, light; varying float vA;
        void main() { gl_FragColor = vec4(vec3(.46, .40, .66) * vA * opacity, 1.);
          ${ink('.46, .39, .63', 1.3)}
        }`,
      ...glow,
    }),
  );
  line.frustumCulled = false;
  return line;
}

export function makeLabel(text) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d');
  g.font = '400 26px Onest, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#ffffff'; // tinted to suit the mode
  g.fillText(text, 128, 32);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false, sizeAttenuation: false }));
}

/** The dark field of the eyepiece, behind the view from Earth. */
export function makeEyepiece() {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: { light: LIGHT },
      vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, .9999, 1.); }',
      fragmentShader: /* glsl */ `
        uniform float light; varying vec2 vP;
        void main() { float r = length(vP); gl_FragColor = vec4(.0015, .0012, .0024, 1. - smoothstep(.985, 1., r));
          #include <colorspace_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), light);
        }`,
      blending: THREE.CustomBlending, depthTest: false, depthWrite: false, // blended, yet drawn before the Moon
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  return mesh;
}
