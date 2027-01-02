// Names whatever is under the pointer: point with a mouse, or tap on a touch screen.
import { Vector3 } from 'three';
import { EARTH_KM, MOON_R, toScene } from './sky.js';
import { wiki } from './wiki.js';
import { CLUSTERS, PLANETS, STARS } from './names.js';

const RAD = Math.PI / 180;
const aim = (hours, degrees) => {
  const d = degrees * RAD;
  const a = hours * 15 * RAD;
  return toScene(Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d));
};
const count = (n) => Math.round(n).toLocaleString('en');
const stars = STARS.map(([name, ra, dec, kind, ly, note]) => ({ dir: aim(ra, dec), name, facts: `${kind}, about ${count(ly)} light-years away`, note, article: name === 'Regulus' ? name : `${name} (star)` }));
const clusters = CLUSTERS.map(([name, ra, dec, kind, ly, note, reach]) => ({ dir: aim(ra, dec), reach, name, facts: `${kind}, about ${count(ly)} light-years away`, note, article: name }));
const planets = PLANETS.map(([name, note]) => ({ dir: new Vector3(), name, facts: '', note, article: name === 'Mercury' ? 'Mercury (planet)' : name }));

const WORDS = 'p, h1, h2, dl, li, summary, a, button, #scope, #about'; // reading comes first
const WAIT_MS = 180;
const FADE_MS = 400; // as long as the card takes to fade away

/** `scene()` gives { camera, width, height, tall, f, moon, earth, sun, path, busy } for the picture on screen. */
export function makeHover(card, ring, scene) {
  const [name, facts, note, link] = card.children;
  const at = new Vector3();
  const edge = new Vector3();
  let pointer = null;
  let found = null;
  let since = 0;
  let timer = 0;
  let written = null; // what the card says now
  let ready = 0; // when it has faded out, and can say something else

  /** Where a point lands on screen in pixels, or null behind the camera. */
  function place(s, v, direction = false) {
    at.copy(v);
    if (direction) at.multiplyScalar(1000).add(s.camera.position);
    at.project(s.camera);
    return at.z > 1 ? null : { x: ((at.x + 1) / 2) * s.width, y: ((1 - at.y) / 2) * s.height };
  }
  const gap = (p) => (p ? Math.hypot(p.x - pointer.x, p.y - pointer.y) : Infinity);

  function body(s, mesh, radius) {
    const p = place(s, mesh.position);
    if (!p) return Infinity;
    edge.setFromMatrixColumn(s.camera.matrixWorld, 1).multiplyScalar(radius).add(mesh.position);
    const rim = place(s, edge);
    return gap(p) - Math.max(10, Math.hypot(rim.x - p.x, rim.y - p.y));
  }

  function search(s) {
    const { f } = s;
    const bodies = [
      [s.moon, MOON_R, () => ({
        name: 'The Moon',
        article: 'Moon',
        facts: `3,475 km wide, ${count(Math.round(f.sky.moonKm / 100) * 100)} km away`,
        note: 'Just over a quarter as wide as Earth. It turns once for each trip around us, so we always see the same face.',
      })],
      [s.earth, 1, () => ({
        name: 'Earth',
        article: 'Earth',
        facts: '12,756 km wide at the equator',
        note: 'The bright half is having day. City lights mark the half in night.',
      })],
      [s.sun, s.sun.scale.x, () => ({
        name: 'The Sun',
        article: 'Sun',
        facts: `Star, ${count(f.sky.sunKm / 1e6)} million km away`,
        note: '109 Earths would fit side by side across it. Its light takes about eight minutes to reach us.',
      })],
    ];
    bodies.sort((a, b) => a[0].position.distanceToSquared(s.camera.position) - b[0].position.distanceToSquared(s.camera.position));
    for (const [mesh, radius, say] of bodies) if (body(s, mesh, radius) < 0) return mesh === s.moon && s.mapped ? null : say(); // the map names its own places

    f.planets.forEach((p, i) => {
      planets[i].dir.copy(p.dir);
      planets[i].facts = `Planet, ${count(p.km / 1e6)} million km from Earth`;
    });
    let best = null;
    let near = pointer.touch ? 30 : 16;
    for (const o of [...planets, ...stars]) {
      const p = place(s, o.dir, true);
      const d = gap(p);
      if (d < near) {
        near = d;
        best = { ...o, x: p.x, y: p.y, r: 14 };
      }
    }
    if (best) return best;

    if (f.orbit > 0.1) {
      let last = null;
      for (const q of s.path) {
        const p = place(s, edge.copy(q).multiplyScalar(f.scale));
        if (p && last) {
          const [dx, dy] = [p.x - last.x, p.y - last.y];
          const u = Math.max(0, Math.min(1, ((pointer.x - last.x) * dx + (pointer.y - last.y) * dy) / (dx * dx + dy * dy || 1)));
          if (gap({ x: last.x + dx * u, y: last.y + dy * u }) < 7) {
            return { name: 'The Moon’s path', article: 'Orbit of the Moon', facts: 'Once around in 27.3 days', note: 'Tilted about five degrees from Earth’s own path, which is why most full Moons miss the shadow.' };
          }
        }
        last = p;
      }
    }

    const scale = s.tall / 2 / Math.tan((s.camera.fov * RAD) / 2);
    for (const o of clusters) {
      const p = place(s, o.dir, true);
      const r = Math.max(18, Math.tan(o.reach * RAD) * scale);
      if (gap(p) < r) return { ...o, x: p.x, y: p.y, r };
    }

    if (f.shade > 0.1) {
      for (let d = 1; d < 64; d += 0.5) {
        const p = place(s, edge.copy(f.sky.sunDir).multiplyScalar(-d * f.scale));
        if (!p) continue;
        const centre = edge.clone();
        edge.copy(f.sky.sunDir).multiplyScalar(-d * f.scale);
        const rim = place(s, edge.addScaledVector(centre.setFromMatrixColumn(s.camera.matrixWorld, 1), 1 - f.sky.umbraSlope * d));
        if (rim && gap(p) < Math.hypot(rim.x - p.x, rim.y - p.y)) {
          return { name: 'Earth’s shadow', facts: 'About 1.4 million km long', note: 'The dark centre is the umbra, where Earth hides the whole Sun. In space you would not see it until something passed through.' };
        }
      }
    }
    return null;
  }

  function show(o, s) {
    // Moving from one thing to another fades the card out before it changes and moves
    const now = performance.now();
    if (card.hasAttribute('data-on') && o?.name !== written) {
      ready = now + FADE_MS;
      card.removeAttribute('data-on');
      ring.removeAttribute('data-on');
    }
    if (o && o.name !== written && now < ready) {
      timer = setTimeout(update, ready - now);
      return;
    }
    if (o) written = o.name;
    card.toggleAttribute('data-on', Boolean(o));
    ring.toggleAttribute('data-on', Boolean(o?.r));
    if (!o) return;
    name.textContent = o.name;
    facts.textContent = o.facts;
    note.textContent = o.note;
    note.hidden = !o.note;
    link.hidden = !o.article;
    if (o.article) link.href = wiki(o.article);
    // With a mouse you click the thing itself. On touch screens the card has the link.
    link.textContent = pointer.touch ? 'Wikipedia' : 'Click for Wikipedia';
    for (const c of ['pointer-events-auto', 'underline']) link.classList.toggle(c, Boolean(pointer.touch));
    if (o.r) {
      ring.style.width = ring.style.height = `${o.r * 2}px`;
      ring.style.translate = `${o.x - o.r}px ${o.y - o.r}px`;
    }
    // Beside the thing itself, on whichever side has room
    const x = o.r ? o.x : pointer.x;
    const y = o.r ? o.y : pointer.y;
    const away = (o.r ?? 8) + 12;
    const left = x + away + card.offsetWidth + 16 < s.width ? x + away : x - away - card.offsetWidth;
    const top = y - card.offsetHeight / 2;
    const clamp = (v, max) => Math.max(16, Math.min(max - 16, v));
    // On narrow screens there is no room beside it, so the card sits above the play button instead
    const [cx, cy] = s.width < 1024 ? [(s.width - card.offsetWidth) / 2, innerHeight - card.offsetHeight - 96] : [left, top];
    card.style.translate = `${clamp(cx, s.width - card.offsetWidth)}px ${clamp(cy, s.height - card.offsetHeight)}px`;
  }

  // A click opens the article, except on the opening Moon, which is there to be turned
  const opens = (s) => found?.article && !pointer?.touch && !(s?.turnable && found.article === 'Moon');

  /** Called after every frame, and when the pointer moves. */
  function update() {
    const s = pointer && scene();
    const o = s && !s.busy ? search(s) : null;
    clearTimeout(timer);
    if (o?.name !== found?.name) since = performance.now();
    found = o;
    document.body.classList.toggle('cursor-pointer', Boolean(opens(s)));
    const wait = o && !card.hasAttribute('data-on') ? WAIT_MS - (performance.now() - since) : 0;
    if (wait > 0 && !pointer.touch) timer = setTimeout(update, wait);
    else show(o, s);
  }

  const read = (e, touch) => {
    if (e.target.closest?.('#about')) return;
    pointer = e.target.closest?.(WORDS) ? null : { x: e.clientX, y: e.clientY, touch };
    update();
  };
  addEventListener('pointermove', (e) => e.pointerType === 'mouse' && read(e, false));
  addEventListener('click', (e) => {
    if (e.pointerType === 'mouse' && pointer && !e.target.closest(WORDS) && opens(scene())) open(wiki(found.article), '_blank', 'noopener');
  });
  addEventListener('click', (e) => e.pointerType && e.pointerType !== 'mouse' && read(e, true));
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; update(); });
  addEventListener('scroll', () => { if (pointer?.touch) { pointer = null; update(); } }, { passive: true });
  return { update };
}
