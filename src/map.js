// The map that appears when the opening Moon is turned by hand: names fixed to the surface.
import { Vector3 } from 'three';
import { MOON_R } from './sky.js';
import { ALWAYS, DOTTED, PLACES } from './places.js';
import { wiki } from './wiki.js';

const RAD = Math.PI / 180;
const FADE_MS = 500; // as long as a label takes to fade away
const places = PLACES.map(([name, lat, lon, facts, wide, article], i) => ({
  // Longitude 0 faces +X on the globe, east towards -Z
  at: new Vector3(Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.sin(lat * RAD), -Math.cos(lat * RAD) * Math.sin(lon * RAD)),
  name,
  facts,
  article,
  wide: Boolean(wide),
  always: i < ALWAYS,
  dotted: !wide && (i < ALWAYS || DOTTED.has(name)), // has a dot whenever its name is not showing
  dot: null,
  dotOn: false,
  dotGone: 0,
  el: null,
  on: false,
  gone: 0, // when it has finished fading away
}));

/** `layer` holds the labels, `template` has one label (a dot, a name and a line of facts) and one lone dot. */
export function makeMap(layer, template) {
  const normal = new Vector3();
  const spot = new Vector3();
  const eye = new Vector3();
  let last = null; // the place that was being pointed at

  const build = (p) => {
    p.el = template.content.firstElementChild.cloneNode(true);
    const [dot, name, facts] = p.el.children;
    dot.hidden = p.wide;
    name.textContent = p.name;
    facts.prepend(p.facts);
    p.el.href = wiki(p.article);
    return p.el;
  };
  const gauge = (p) => {
    const [, name, facts] = p.el.children;
    p.size = [name.offsetWidth, name.offsetHeight];
    p.factsWidth = facts.offsetWidth;
  };
  const buildDot = (p) => (p.dot = template.content.lastElementChild.cloneNode(true));
  function element(p) {
    if (p.el) return;
    layer.append(build(p));
    gauge(p);
  }
  /** Makes the main names and the dots ahead of time, measured in one go, so that the first turn has nothing to wait for. */
  function prepare() {
    const names = places.filter((p) => p.always && !p.el);
    layer.prepend(...places.filter((p) => p.dotted && !p.dot).map(buildDot));
    layer.append(...names.map(build));
    names.forEach(gauge);
  }
  const hide = (p) => {
    if (!p.on) return;
    p.on = false;
    p.gone = performance.now() + FADE_MS;
    p.el.removeAttribute('data-on');
    p.el.removeAttribute('data-near');
  };
  const fading = (p) => performance.now() < p.gone;
  const move = (p) => { p.el.style.translate = `${(p.x + p.dx).toFixed(1)}px ${(p.y + p.dy).toFixed(1)}px`; };

  function mark(p, on) {
    if (!p.dotted || (!on && !p.dotOn && performance.now() > p.dotGone)) return;
    if (!p.dot) {
      layer.prepend(buildDot(p));
      void p.dot.offsetWidth; // so that it fades in
    }
    if (on !== p.dotOn) {
      p.dotOn = on;
      p.dot.toggleAttribute('data-on', on);
      if (!on) p.dotGone = performance.now() + FADE_MS;
    }
    p.dot.style.translate = `${(p.x - 3).toFixed(1)}px ${(p.y - 3).toFixed(1)}px`;
  }

  /** Draws the labels for this frame, and says whether it needs another. `pointer` is the mouse or finger, or null. */
  function update(open, { moon, camera, width, height }, disc, pointer) {
    layer.toggleAttribute('data-open', open);
    if (!open) {
      places.forEach(hide);
      last = null;
    }
    const over = pointer && (pointer.label || Math.hypot(pointer.x - disc.x, pointer.y - disc.y) < disc.r);
    let near = null;
    const seen = [];
    for (const p of places) {
      normal.copy(p.at).applyQuaternion(moon.quaternion);
      spot.copy(normal).multiplyScalar(MOON_R).add(moon.position);
      const facing = normal.dot(eye.copy(camera.position).sub(spot).normalize());
      spot.project(camera);
      p.x = ((spot.x + 1) / 2) * width;
      p.y = ((1 - spot.y) / 2) * height;
      if (fading(p)) move(p); // a name keeps to its place on the Moon until it is gone
      p.facing = facing;
      if (!open) {
        mark(p, false);
        continue;
      }
      if (facing < (p.on ? 0.2 : 0.26)) { // names near the edge would be squeezed together
        hide(p);
        continue;
      }
      p.away = over ? Math.hypot(p.x - pointer.x, p.y - pointer.y) : Infinity;
      // Only the nearest place is named. The current one keeps its turn until another is clearly closer.
      if (p === last) p.away -= 6;
      if (p.el && p.on && p.el === pointer?.label) p.away = -1; // pointing at the words themselves
      if (p.away < (p.wide ? 60 : 32) && (!near || p.away < near.away)) near = p;
      seen.push(p);
    }
    if (!open) return places.some((p) => fading(p) || performance.now() < p.dotGone);
    last = near;

    /** Where a name goes: its box on screen and its position, or null if it would leave the Moon's outline. */
    const layout = (p, full) => {
      element(p);
      const w = full ? Math.max(p.size[0], p.factsWidth) : p.size[0];
      const h = p.size[1] * (full ? 2 : 1);
      const drop = Math.max(Math.abs(p.y - disc.y), Math.abs(p.y + h - p.size[1] / 2 - disc.y));
      const half = Math.sqrt(Math.max(0, disc.r ** 2 - drop ** 2)) - 4;
      const [from, to] = [disc.x - half, disc.x + half];
      const flip = !p.wide && p.x + 12 + w > to; // the dot's name goes on its other side
      const fits = p.wide ? w < half * 2 : !flip || p.x - 12 - w > from;
      if (!fits) return null;
      // Centred on an area, or beside its dot
      const left = p.wide ? Math.max(from, Math.min(to - w, p.x - p.size[0] / 2)) : flip ? p.x - 12 - w : p.x - 3;
      const top = p.y - p.size[1] / 2;
      return { p, flip, top, x: flip ? p.x + 3 - p.size[0] - 14 : left, box: [left - 6, top - 2, left + w + (p.wide ? 6 : 21), top + h + 2] };
    };
    const apart = ({ box: a }, { box: b }) => a[0] > b[2] || a[2] < b[0] || a[1] > b[3] || a[3] < b[1];

    // The main names are laid out as if nothing were pointed at, so that pointing never brings in others
    let shown = [];
    for (const p of seen) {
      const l = p.always && layout(p, false);
      if (l && shown.every((other) => apart(l, other))) shown.push(l);
    }
    const pointed = near && layout(near, true);
    if (pointed) shown = [...shown.filter((l) => l.p !== near && apart(l, pointed)), pointed];

    const kept = new Set(shown.map((l) => l.p));
    for (const p of seen) if (!kept.has(p)) hide(p);
    for (const { p, x, top, flip } of shown) {
      // A name that must change sides fades out first, then returns on the other side
      if (flip !== p.flip && (p.on || fading(p))) {
        hide(p);
        continue;
      }
      p.flip = flip;
      p.dx = x - p.x;
      p.dy = top - p.y;
      move(p);
      p.el.toggleAttribute('data-near', p === near);
      p.el.toggleAttribute('data-flip', flip);
      p.el.toggleAttribute('data-on', true);
      p.on = true;
    }
    const covered = (p) => shown.some(({ box }) => p.x > box[0] && p.x < box[2] && p.y > box[1] && p.y < box[3]);
    for (const p of places) if (p.dotted) mark(p, !p.on && p.facing > 0.22 && !covered(p));
    return places.some((p) => fading(p) || performance.now() < p.dotGone);
  }
  return { update, prepare };
}
