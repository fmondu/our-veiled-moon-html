import * as THREE from 'three';
import { NORTH, MOON_R, moonAt, planetsAt, skyAt } from './sky.js';
import {
  LIGHT, loadAssets, makeEarth, makeEyepiece, makeLabel, makeMilkyWay, makeMoon, makeOrbit, makeShadow, makeStars, makeSun, sharpenMoon,
} from './bodies.js';
import { makeMap } from './map.js';
import { makeHover } from './hover.js';
import { SHOTS } from './story.js';
import { even, poseAt, travel } from './rig.js';

const V = THREE.Vector3;
const $ = (s) => document.querySelector(s);
const canvas = $('#sky');
const sections = SHOTS.map((s) => document.getElementById(s.id));
const links = [...document.querySelectorAll('#dial a')];
const scope = $('#scope');
const lens = $('#lens');
const out = { date: $('#out-date'), lit: $('#out-lit'), km: $('#out-km'), stars: $('#out-stars') };
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- Page ----------

const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
const SOUTHERN = /^(Australia|Antarctica)\/|Auckland|Chatham|Johannesburg|Sao_Paulo|Buenos_Aires|Santiago|Montevideo|Harare|Maputo|Windhoek|Lima|La_Paz|Jakarta|Fiji|Noumea|Mauritius|Antananarivo|Lusaka|Gaborone|Asuncion/;
let south = SOUTHERN.test(zone);
let roll = south ? Math.PI : 0; // how far the view from Earth is turned
let turn = null;
const TURN_MS = 1500;
const buttons = [...document.querySelectorAll('[data-hemisphere]')];
function setHemisphere(value) {
  south = value;
  buttons.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.hemisphere === 'south') === south)));
  document.body.toggleAttribute('data-south', south); // turns the phase icons
  turn = { from: roll, to: south ? Math.PI : 0, start: performance.now() };
  invalidate();
}
buttons.forEach((b) => b.addEventListener('click', () => setHemisphere(b.dataset.hemisphere === 'south')));

// Light mode: white space and black stars
const root = document.documentElement;
const themeButton = $('#theme');
let themeSweep = null;
function showTheme() {
  const light = root.hasAttribute('data-light');
  themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  $('meta[name=theme-color]').content = light ? '#ffffff' : '#000000';
}
function setTheme(light) {
  root.toggleAttribute('data-light', light);
  LIGHT.value = light ? 1 : 0;
  showTheme();
  if (draw) draw(shown);
  invalidate();
}
// The new mode spreads from the button as a soft-edged circle, over the page and the sky together
themeButton.addEventListener('click', async () => {
  const light = !root.hasAttribute('data-light');
  try {
    localStorage.setItem('veiled-moon-theme', light ? 'light' : 'dark');
  } catch {} // private windows may refuse; the choice then lasts for this visit
  if (!document.startViewTransition || calm.matches) {
    if (!calm.matches) jumpTo(shown, performance.now()); // older browsers dissolve the sky only
    setTheme(light);
    return;
  }
  const r = themeButton.getBoundingClientRect();
  root.style.setProperty('--sweep-x', `${r.left + r.width / 2}px`);
  root.style.setProperty('--sweep-y', `${r.top + r.height / 2}px`);
  root.toggleAttribute('data-sweep', true);
  const sweep = document.startViewTransition(() => setTheme(light));
  themeSweep = sweep;
  await sweep.finished.catch(() => {});
  if (themeSweep === sweep) root.removeAttribute('data-sweep');
});
LIGHT.value = root.hasAttribute('data-light') ? 1 : 0;
showTheme();

let centres = [];
function measure() {
  centres = sections.map((s) => {
    const r = s.getBoundingClientRect();
    return r.top + scrollY + r.height / 2;
  });
}
/** As tall as the screen with the phone's address bar showing. Unlike innerHeight it never changes while scrolling. */
const frame = $('#frame');
const middle = () => frame.clientHeight / 2;
/** Scroll position as a fractional section index. */
function progress(top = scrollY) {
  const y = top + middle();
  let i = 0;
  while (i < centres.length - 2 && y > centres[i + 1]) i++;
  return Math.max(0, Math.min(centres.length - 1, i + (y - centres[i]) / (centres[i + 1] - centres[i])));
}
let active = -1;
function markActive(p) {
  const now = Math.round(p);
  if (now === active) return;
  active = now;
  document.body.toggleAttribute('data-away', now > 0 && now < LAST); // shows "Go to start", except where the page already offers it
  sections.forEach((s, i) => s.toggleAttribute('data-active', i === now));
  let current = null;
  for (const a of links) if (sections.indexOf(document.querySelector(a.hash)) <= now) current = a;
  links.forEach((a) => (a === current ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
}

/**
 * On narrow screens the view from Earth sits at the top, so the story has to fade out below it. A strip of the same sky
 * is laid over the text there, with a soft lower edge. Nothing about it depends on the scroll position, which phones
 * report late, so the text slips behind it smoothly. While that view is away the strip is too, and the text runs on up
 * to a short one, the brim, at the very top.
 */
const hood = $('#hood');
const hoodInk = hood.getContext('2d');
const brim = $('#brim');
const brimInk = brim.getContext('2d');
let hoodTall = 0;
function sizeHood() {
  hoodTall = innerWidth < 1024 ? Math.ceil(scope.getBoundingClientRect().bottom + 28) : 0;
  hood.style.height = `${hoodTall}px`;
  hood.width = hoodTall ? canvas.width : 0;
  hood.height = Math.round((hoodTall * canvas.width) / canvas.clientWidth);
  brim.width = hood.width;
  brim.height = Math.round((brim.clientHeight * canvas.width) / canvas.clientWidth);
}
/** Copies the top of the scene, in the same breath as drawing it. */
function paintHood() {
  if (!hoodTall) return;
  for (const ink of [hoodInk, brimInk]) {
    const { width, height } = ink.canvas;
    ink.drawImage(canvas, 0, 0, width, height, 0, 0, width, height);
  }
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
function write(el, text) {
  if (el.textContent !== text) el.textContent = text;
}

// ---------- Loop: only draws when something has changed ----------

let draw = null;
let hover = null;
let shown = null;
let last = 0;
let queued = false;
const LAST = SHOTS.length - 1;

function invalidate() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(tick);
}

let speed = 0;
/** The top speed near p, in sections a second. Busy stretches get a lower one, blended so it never jumps. */
function limitAt(p) {
  const at = (i) => Math.min(1.1, 0.4 / travel[Math.max(0, Math.min(LAST - 1, i))]);
  const i = Math.floor(p - 0.5);
  const f = p - 0.5 - i;
  return at(i) + (at(i + 1) - at(i)) * f * f * (3 - 2 * f);
}
/** Follows the scroll like a damped spring: it gathers speed and settles, however uneven the scrolling is. */
function follow(target, dt) {
  const settle = 0.45;
  const far = Math.abs(target - shown);
  const top = limitAt(shown) * Math.max(1, far);
  const gap = Math.max(-top * settle, Math.min(top * settle, shown - target));
  const w = 2 / settle;
  const x = w * dt;
  const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const pull = (speed + w * gap) * dt;
  speed = (speed - w * pull) * decay;
  return shown - gap + (gap + pull) * decay;
}

// A fast scroll would leave the scene far behind. Instead, the picture on screen dissolves into the one
// at the destination, as soon as the scroll slows enough to show where that is.
let dissolve = null; // set once there is a scene
let melt = null;
let rate = 0; // how fast the page is scrolling, in sections a second
let aimed = 0;
let goal = null; // where a menu link is heading, known before the page arrives
const MELT_MS = 600;
const FAR = 1.75; // how many sections behind the scene must be. Raise it for fewer dissolves.
function jumpTo(p, now) {
  if (!dissolve) return;
  dissolve.hold(shown);
  melt = { start: now };
  shown = p;
  speed = 0;
  if (p > 0.06) globe.turned.identity();
}
/** Whether the scene would take too long to travel there, and the scroll is nearly done. */
function tooFar(target, now) {
  const far = Math.abs(target - shown);
  if (far < (goal ? 1 : FAR)) return false;
  return goal !== null || ((rate < 1.5 || far > 4) && (!melt || now - melt.start > MELT_MS));
}

function tick(now) {
  queued = false;
  const dt = Math.min(0.1, (now - last) / 1000 || 0.016);
  last = now;
  let moving = globe ? globe.step(dt) : false;
  if (play) {
    const before = shown;
    const next = advance(dt);
    if (Math.abs(next - before) > 0.1) jumpTo(next, now);
    shown = next;
    speed = dt > 0 && Math.abs(shown - before) < 0.1 ? (shown - before) / dt : 0;
    moving = true;
  } else {
    const here = progress();
    rate += (Math.abs(here - aimed) / Math.max(dt, 0.004) - rate) * (1 - Math.exp(-dt * 14));
    aimed = here;
    if (goal !== null && (Math.abs(here - goal.p) < 0.01 || now > goal.until)) goal = null;
    const target = goal ? goal.p : here;
    if (shown === null || calm.matches) {
      shown = target;
      speed = 0;
    }
    if (tooFar(target, now)) jumpTo(target, now);
    shown = follow(target, dt);
    const catching = Math.abs(target - shown) > 0.0002 || Math.abs(speed) > 0.001 || goal !== null;
    if (catching) moving = true;
    else {
      shown = target;
      speed = 0;
    }
  }
  markActive(play ? shown : progress());
  if (turn) {
    const u = calm.matches ? 1 : Math.min(1, (now - turn.start) / TURN_MS);
    roll = turn.from + (turn.to - turn.from) * Math.max(0, u * u * (3 - 2 * u));
    if (u === 1) turn = null;
    else moving = true;
  }
  if (draw) draw(shown);
  if (melt) {
    const u = Math.max(0, Math.min(1, (now - melt.start) / MELT_MS));
    dissolve.show(1 - u * u * (3 - 2 * u));
    if (u === 1) melt = null;
    else moving = true;
  }
  if (draw) paintHood();
  if (globe?.label()) moving = true;
  hover?.update();
  if (moving) invalidate();
}
addEventListener('scroll', () => {
  // Dragging the scrollbar takes over from the play button
  if (play && Math.abs(scrollY - play.y) > 60) stop();
  invalidate();
}, { passive: true });

// ---------- Play ----------

const playButton = $('#play');
const playLabel = $('#play-label');
let play = null;

const seconds = travel.map((t) => Math.max(8, Math.min(15, 7 + t * 6)));
// Slows at each section, where the words are, without ever stopping
const glide = (v) => v - (0.6 * Math.sin(2 * Math.PI * v)) / (2 * Math.PI);

function scrollFor(p) {
  const i = Math.min(LAST - 1, Math.floor(p));
  return centres[i] + (centres[i + 1] - centres[i]) * (p - i) - middle();
}
function start() {
  const from = progress() > LAST - 0.02 ? 0 : progress();
  const i = Math.min(LAST - 1, Math.floor(from));
  let low = 0;
  let high = 1;
  for (let n = 0; n < 24; n++) {
    const v = (low + high) / 2;
    if (glide(v) < from - i) low = v;
    else high = v;
  }
  play = { i, v: low, pace: 0, y: scrollY };
  playButton.toggleAttribute('data-playing', true);
  playLabel.textContent = 'Pause';
  invalidate();
}
function stop(label = 'Play') {
  if (!play) return;
  play = null;
  playButton.toggleAttribute('data-playing', false);
  playLabel.textContent = label;
  invalidate();
}
function advance(dt) {
  play.pace = Math.min(1, play.pace + dt); // takes a second to get up to speed
  play.v += (dt * play.pace) / seconds[play.i];
  if (play.v >= 1) {
    play.i++;
    play.v -= 1;
  }
  const done = play.i >= LAST;
  const p = done ? LAST : play.i + glide(play.v);
  scrollTo({ top: scrollFor(p), behavior: 'instant' });
  play.y = scrollY;
  if (done) stop('Play again');
  return p;
}
playButton.addEventListener('click', () => (play ? stop() : start()));
/** The reader has taken over: stop playing, and stop heading for a menu link. */
function takeOver() {
  goal = null;
  stop();
}
addEventListener('wheel', takeOver, { passive: true });
addEventListener('touchmove', takeOver, { passive: true });
addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) takeOver();
  else if (e.key === ' ' && !e.target.closest('button, summary')) takeOver();
});
document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', () => {
  stop();
  const section = document.querySelector(a.hash);
  if (!section) return;
  const top = Math.min(section.getBoundingClientRect().top + scrollY, root.scrollHeight - innerHeight);
  goal = { p: progress(Math.max(0, top)), until: performance.now() + 2500 };
  invalidate();
}));

// ---------- The opening Moon, turned by hand ----------

let globe = null;
function makeGlobe(camera, moon, size) {
  const hero = sections[0];
  const turned = new THREE.Quaternion();
  const rest = new THREE.Quaternion();
  const q = new THREE.Quaternion();
  const axis = new V();
  const c = new V();
  const spin = { x: 0, y: 0 }; // radians a second, about the screen's axes
  const owed = { x: 0, y: 0 }; // turned by the hand but not yet by the Moon, which follows a few hundredths of a second behind
  let held = null;
  let disc = { x: 0, y: 0, r: 0 };
  let open = false; // whether the map is showing: from the first turn until the page scrolls
  let pointer = null;
  let named = false; // whether any name is still fading
  const lamp = moon.material.uniforms.lamp;
  const map = makeMap($('#map'), $('#map-label'));

  const ready = () => shown !== null && shown < 0.06 && !play;
  const outline = () => {
    const [w, h, tall] = size();
    const distance = camera.position.distanceTo(moon.position);
    c.copy(moon.position).project(camera);
    disc = {
      x: ((c.x + 1) / 2) * w,
      y: ((1 - c.y) / 2) * h,
      r: (Math.tan(Math.asin(MOON_R / distance)) / Math.tan((camera.fov * Math.PI) / 360)) * (tall / 2),
    };
  };
  const over = (e) => {
    outline();
    return Math.hypot(e.clientX - disc.x, e.clientY - disc.y) < disc.r;
  };
  const rotate = (x, y) => {
    open = true;
    for (const [column, angle] of [[1, x], [0, y]]) {
      axis.setFromMatrixColumn(camera.matrixWorld, column);
      turned.premultiply(q.setFromAxisAngle(axis, angle));
    }
    turned.normalize();
  };
  let start = { x: 0, y: 0 };
  const at = (e) => ({ x: e.clientX, y: e.clientY, label: e.target.closest?.('#map a') });
  // Letting go after a drag must not open the name underneath
  $('#map').addEventListener('click', (e) => {
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 5) e.preventDefault();
  });
  const cursor = (e) => {
    const on = ready() && (held || (over(e) && !e.target.closest('a, button')));
    document.body.classList.toggle('cursor-grab', Boolean(on && !held));
    document.body.classList.toggle('cursor-grabbing', Boolean(held));
    document.body.classList.toggle('select-none', Boolean(held));
  };

  addEventListener('pointerdown', (e) => {
    if (e.isPrimary) pointer = at(e);
    const blocked = e.target.closest('a, button') && !pointer?.label; // a drag may start on a name
    if (e.button || !e.isPrimary || !ready() || blocked || !over(e)) return;
    start = { x: e.clientX, y: e.clientY };
    held = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp };
    spin.x = spin.y = 0;
    cursor(e);
  });
  addEventListener('pointermove', (e) => {
    if (e.isPrimary) pointer = at(e);
    if (open) invalidate();
    if (held && e.pointerId === held.id) {
      const x = (e.clientX - held.x) / disc.r;
      const y = (e.clientY - held.y) / disc.r;
      const dt = Math.max(0.008, (e.timeStamp - held.at) / 1000);
      open = true;
      owed.x += x;
      owed.y += y;
      spin.x += (x / dt - spin.x) * 0.35;
      spin.y += (y / dt - spin.y) * 0.35;
      held = { id: held.id, x: e.clientX, y: e.clientY, at: e.timeStamp };
      invalidate();
    } else if (e.pointerType === 'mouse') cursor(e);
  });
  const release = (e) => {
    if (!held || e.pointerId !== held.id) return;
    if (e.type === 'pointercancel' || e.timeStamp - held.at > 80 || calm.matches) spin.x = spin.y = 0;
    held = null;
    cursor(e);
    invalidate();
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  addEventListener('keydown', (e) => {
    if (!ready() || !['ArrowLeft', 'ArrowRight'].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return;
    const way = e.key === 'ArrowRight' ? 1 : -1;
    if (calm.matches) rotate(way * 0.2, 0);
    else spin.x = way * 0.9;
    invalidate();
  });
  hero.classList.add('touch-pan-y'); // sideways drags turn the Moon, upward swipes still scroll

  return {
    turned,
    held: () => Boolean(held),
    mapped: () => open,
    ready,
    /** Places the names once the frame is drawn. */
    label() {
      if (!open && lamp.value === 0 && !named) return false;
      outline();
      const [width, height] = size();
      // The names wait until there is light to read them by
      named = map.update(open && lamp.value > 0.45, { moon, camera, width, height }, disc, pointer);
      return named;
    },
    prepare: map.prepare,
    /** Lets a thrown Moon coast, and eases it back to its true face once the story moves on. */
    step(dt) {
      if (held && !ready()) held = null;
      if (open && (shown > 0.015 || play)) open = false;
      const goal = open ? 1 : 0;
      const lighting = lamp.value !== goal;
      // A steady count; the shader shapes it into a dawn. A slow frame may not skip part of it.
      const pace = calm.matches ? 1 : Math.min(dt, 0.04) / (open ? 1.8 : 0.9);
      lamp.value = open ? Math.min(1, lamp.value + pace) : Math.max(0, lamp.value - pace);
      return follows(dt) || turnStep(dt) || lighting;
    },
  };

  /** Hands over what is owed, most of it at once, so that the first touch and uneven fingers do not jolt the Moon. */
  function follows(dt) {
    if (shown > 0.015) owed.x = owed.y = 0;
    if (!owed.x && !owed.y) return false;
    const part = calm.matches || Math.hypot(owed.x, owed.y) < 0.0005 ? 1 : 1 - Math.exp(-dt * 28);
    rotate(owed.x * part, owed.y * part);
    owed.x *= 1 - part;
    owed.y *= 1 - part;
    return true;
  }

  function turnStep(dt) {
      if (shown > 0.015) {
        spin.x = spin.y = 0;
        if (turned.angleTo(rest) < 0.001) {
          turned.identity();
          return false;
        }
        turned.slerp(rest, calm.matches ? 1 : 1 - Math.exp(-dt * 2.6));
        return true;
      }
      if (held || Math.hypot(spin.x, spin.y) < 0.01) return false;
      rotate(spin.x * dt, spin.y * dt);
      const drag = Math.exp(-dt * 1.8);
      spin.x *= drag;
      spin.y *= drag;
      return true;
  }
}

// ---------- Scene ----------

function createScene(assets) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.autoClear = false;

  const shared = { sunDir: { value: new V(1, 0, 0) } };
  const space = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 4000);
  const moon = makeMoon(assets, shared);
  const earth = makeEarth(assets, shared);
  const sun = makeSun();
  const stars = makeStars(assets);
  const umbra = makeShadow(0.085, true);
  const penumbra = makeShadow(0.03, false);

  const DAY = 86400000;
  const from = SHOTS[0].t - 15 * DAY;
  const until = SHOTS[SHOTS.length - 1].t + 14 * DAY;
  const path = [];
  const days = [];
  for (let t = from; t <= until; t += DAY / 10) {
    path.push(moonAt(t));
    days.push((t - from) / DAY);
  }
  const orbit = makeOrbit(path, days);
  const labels = ['Sun', 'Earth', 'Moon'].map(makeLabel);
  for (const l of labels) l.renderOrder = 10; // always over the Sun's glow, which would otherwise hide them on some frames
  space.add(makeMilkyWay(assets), stars, moon, earth, sun, umbra, penumbra, orbit, ...labels);

  // The same Moon at its true distance, seen from Earth
  const view = new THREE.Scene();
  const seen = new THREE.Mesh(moon.geometry, moon.material);
  view.add(makeEyepiece(), seen);
  const telescope = new THREE.PerspectiveCamera(0.66, 1, 20, 100);

  let width = 0;
  let height = 0; // of the canvas, which reaches behind the phone's address bar
  let tall = 0; // of the part above that bar, which the picture is composed for
  let wide = true;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    tall = frame.clientHeight;
    wide = width >= 1024;
    // At least 1.5 samples per pixel on large screens, to keep crater shadows smooth
    const dpr = Math.min(Math.max(devicePixelRatio || 1, wide ? 1.5 : 1), 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    stars.material.uniforms.px.value = dpr;
    camera.aspect = width / tall;
    measure();
    sizeHood();
    // Resizing wipes the canvas, so repaint before the browser can show it empty
    if (draw && shown !== null) {
      draw(shown);
      paintHood();
    }
    invalidate();
  }
  new ResizeObserver(resize).observe(canvas);
  new ResizeObserver(() => { measure(); invalidate(); }).observe(document.body);

  const DARK_LABEL = new THREE.Color('#332c43');
  const UP = new V(0, 1, 0);
  const tmp = new V();
  /** How much squarer than 16:10 a wide screen is, which leaves less room beside the words. */
  const squat = () => THREE.MathUtils.clamp(1.6 - camera.aspect, 0, 0.35);
  // Step back so the orbit fits a narrow screen
  const back = (far) => (wide ? 1.08 * (1 + 1.33 * squat()) : THREE.MathUtils.lerp(THREE.MathUtils.clamp(1.05 / camera.aspect, 1, 2.4), 1.5, far));
  /** Centres a label under a body as it is drawn: perspective pushes a sphere's outline off its true centre. */
  function label(sprite, centre, radius) {
    tmp.copy(centre).applyMatrix4(camera.matrixWorldInverse);
    const z = -tmp.z;
    sprite.visible = z > radius * 1.5 && sprite.material.opacity > 0.005; // never for something behind the camera
    if (!sprite.visible) return;
    const edge = (v, way) => Math.tan(Math.atan2(v, z) + way * Math.asin(Math.min(1, radius / Math.hypot(v, z))));
    const gap = (22 * 2 * Math.tan((camera.fov * Math.PI) / 360)) / tall; // 22 pixels below the outline
    sprite.position
      .set(((edge(tmp.x, -1) + edge(tmp.x, 1)) / 2) * z, (edge(tmp.y, -1) - gap) * z, -z)
      .applyMatrix4(camera.matrixWorld);
  }

  // The last picture, kept to dissolve out of
  let held = null;
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: { map: { value: null }, opacity: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: 'uniform sampler2D map; uniform float opacity; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, opacity); }',
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  sheet.frustumCulled = false;
  const lightbox = new THREE.Scene().add(sheet);
  for (const scene of [space, lightbox]) renderer.compile(scene, camera); // ready before they are first needed
  const size = new THREE.Vector2();
  const cover = (opacity) => {
    sheet.material.uniforms.opacity.value = opacity;
    renderer.setViewport(0, 0, width, height);
    renderer.render(lightbox, camera);
  };
  dissolve = {
    hold(p) {
      draw(p);
      // If one dissolve interrupts another, start from the blend on screen
      if (melt) cover(sheet.material.uniforms.opacity.value);
      renderer.getDrawingBufferSize(size);
      if (!held || held.image.width !== size.x || held.image.height !== size.y) {
        held?.dispose();
        held = new THREE.FramebufferTexture(size.x, size.y);
        sheet.material.uniforms.map.value = held;
      }
      renderer.copyFramebufferToTexture(held);
    },
    show: cover,
  };

  globe = makeGlobe(camera, moon, () => [width, height, tall]);

  if (canvas.clientWidth >= 1024 && renderer.capabilities.maxTextureSize >= 8192 && !navigator.connection?.saveData) {
    const quiet = async () => {
      while (queued || globe.held() || performance.now() - last < 500) await new Promise((r) => setTimeout(r, 150));
    };
    sharpenMoon(moon, renderer, quiet).then(invalidate, () => {}); // the standard maps stay if this fails
  }

  let planetsFor = 0;
  let planets = [];

  let now = null;
  hover = makeHover($('#about'), $('#about-ring'), () => now && { ...now, mapped: globe.mapped(), turnable: globe.ready(), busy: globe.held() || Boolean(melt) });

  return (p) => {
    const i = Math.min(LAST - 1, Math.floor(p));
    const f = poseAt(i, even(i, p - i), back);
    const { sky: s, far } = f;
    shared.sunDir.value.copy(s.sunDir);
    moon.position.copy(f.moon);
    moon.setRotationFromMatrix(s.moonRot);
    moon.quaternion.premultiply(globe.turned);
    const u = moon.material.uniforms;
    u.moonPos.value.copy(s.moon);
    u.slopes.value.set(s.umbraSlope, s.penumbraSlope);
    u.earthGlow.value = 1 - s.lit;
    earth.userData.globe.setRotationFromMatrix(s.earthRot);

    const sunDistance = 26 * Math.pow(25, far);
    sun.position.copy(s.sunDir).multiplyScalar(sunDistance);
    sun.scale.setScalar(THREE.MathUtils.lerp(3.2, sunDistance * 0.00465, far));

    for (const [cone, slope] of [[umbra, -s.umbraSlope], [penumbra, s.penumbraSlope]]) {
      cone.quaternion.setFromUnitVectors(UP, tmp.copy(s.sunDir).negate());
      cone.material.uniforms.slope.value = slope;
      cone.material.uniforms.scale.value = f.scale;
      cone.material.uniforms.opacity.value = f.shade;
      cone.visible = f.shade > 0.01;
    }
    orbit.scale.setScalar(f.scale);
    orbit.material.uniforms.now.value = (f.t - from) / DAY;
    orbit.material.uniforms.opacity.value = f.orbit;

    // On narrow screens the scene sits below the eyepiece
    if (!wide) camera.setViewOffset(width, tall, width * (0.05 * f.names - 0.18 * f.scope * (1 - far)), tall * (0.2 - 0.03 * f.scope - 0.1 * far), width, height);
    // On wide ones it sits to the right, a little further for the large opening Moon
    else camera.setViewOffset(width, tall, -width * (0.17 + (0.07 + 0.25 * squat() + (width < 1280 ? 0.04 : 0)) * (1 - THREE.MathUtils.smoothstep(p, 0, 1))), tall * 0.09, width, height);
    camera.position.copy(f.eye);
    camera.up.copy(UP);
    camera.lookAt(tmp.copy(f.eye).add(f.aim));

    camera.updateMatrixWorld();
    for (const l of labels) l.material.opacity = f.names * 0.75;
    label(labels[0], sun.position, sun.scale.x);
    label(labels[1], earth.position, 1);
    label(labels[2], f.moon, MOON_R);
    sun.userData.setLight(LIGHT.value > 0.5);
    for (const l of labels) {
      l.material.color.set('#dcd6e9').lerp(DARK_LABEL, LIGHT.value);
      l.scale.set((128 / tall) * 0.69, (32 / tall) * 0.69, 1);
    }

    if (Math.abs(f.t - planetsFor) > 21600000) {
      planetsFor = f.t;
      planets = planetsAt(f.t);
      stars.userData.setPlanets(planets);
    }

    now = { camera, width, height, tall, f: { ...f, planets }, moon, earth, sun, path };

    write(out.date, `${dateFormat.format(Math.round(f.t / 60000) * 60000).replace(' at ', ', ')} UTC`);
    const along = -s.moon.dot(s.sunDir);
    const off = tmp.copy(s.moon).addScaledVector(s.sunDir, along).length();
    const eclipsed = along > 0 && off < 1.01 - along * s.umbraSlope + MOON_R;
    write(out.lit, eclipsed ? 'In shadow' : `${Math.round(s.lit * 100)}% sunlit`);
    write(out.km, `${(Math.round(s.moonKm / 100) * 100).toLocaleString('en')} km away`);
    write(out.stars, `In ${s.constellation}`);

    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, width, height);
    renderer.clear();
    renderer.render(space, camera);

    const open = f.scope;
    scope.toggleAttribute('data-open', open > 0.6);
    scope.inert = open <= 0.6;
    hood.toggleAttribute('data-open', open > 0.52); // just before, to clear the last words from its place
    if (open > 0.3) {
      const r = lens.getBoundingClientRect();
      const size = r.width * THREE.MathUtils.smoothstep(open, 0.3, 0.9);
      seen.position.copy(s.moon);
      seen.setRotationFromMatrix(s.moonRot);
      telescope.up.copy(NORTH).applyAxisAngle(tmp.copy(s.moon).normalize(), roll);
      telescope.lookAt(s.moon);
      renderer.clearDepth();
      renderer.setViewport(r.left + (r.width - size) / 2, height - r.bottom + (r.height - size) / 2, size, size);
      renderer.render(view, telescope);
    }
  };
}

measure();
setHemisphere(south);
invalidate();

(async () => {
  try {
    const [assets] = await Promise.all([
      loadAssets(),
      Promise.race([document.fonts.load('500 30px Onest'), new Promise((r) => setTimeout(r, 1500))]).catch(() => {}),
    ]);
    draw = createScene(assets);
    // Draw every scene once, unseen, so that the first scroll does not wait for the graphics chip to get ready
    for (let p = 0; p <= LAST; p++) draw(p);
    draw(progress());
    paintHood();
    canvas.toggleAttribute('data-ready', true);
    hood.toggleAttribute('data-ready', true);
    brim.toggleAttribute('data-ready', true);
    document.fonts.ready.then(() => setTimeout(globe.prepare, 200));
  } catch (error) {
    console.error(error);
    $('#no-sky').hidden = false;
    scope.hidden = true;
    playButton.hidden = true;
  }
})();
