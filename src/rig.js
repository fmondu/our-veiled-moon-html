// Turns a story position into a camera, and paces the movement between sections.
import { Vector3 } from 'three';
import { SHOTS, blend } from './story.js';
import { MOON_R, skyAt } from './sky.js';

const UP = new Vector3(0, 1, 0);
const smooth = (x) => x * x * (3 - 2 * x);
const lerp = (a, b, f) => a + (b - a) * f;

function slerp(a, b, f) {
  const angle = a.angleTo(b);
  if (angle < 1e-4) return a.clone();
  const s = Math.sin(angle);
  return a.clone().multiplyScalar(Math.sin((1 - f) * angle) / s).addScaledVector(b, Math.sin(f * angle) / s);
}

/** A shot's camera for a given sky: where it stands and the way it faces. */
function stand(shot, frame) {
  const { moon, shadow, sunward, side, step } = frame;
  const at = (v, on) =>
    moon.clone().multiplyScalar(on).addScaledVector(shadow, shot.axis)
      .addScaledVector(sunward, v[0]).addScaledVector(UP, v[1]).addScaledVector(side, v[2]);
  const look = at(shot.look, shot.lookOn);
  return { eye: at(shot.eye, shot.eyeOn).sub(look).multiplyScalar(step).add(look), look };
}

function frameFor(sky, scale, back) {
  // Camera axes turn with the Sun, so daylight always comes from the right
  const sunward = new Vector3(sky.sunDir.x, 0, sky.sunDir.z).normalize();
  const moon = sky.moon.clone().multiplyScalar(scale);
  const far = Math.max(0, 1 + Math.log(scale) / Math.log(11));
  return {
    sunward,
    side: new Vector3().crossVectors(sunward, UP),
    moon,
    shadow: sky.sunDir.clone().multiplyScalar(-moon.length()),
    far,
    step: back(far),
  };
}

/** A shot at its own moment, measured from the Moon in Sun-facing axes. */
function fromMoon(shot, back) {
  const frame = frameFor(skyAt(shot.t), shot.scale, shot.fit ? () => back(0) : back);
  const { eye, look } = stand(shot, frame);
  const local = (v) => new Vector3(v.dot(frame.sunward), v.y, v.dot(frame.side));
  return { aim: local(look.sub(eye).normalize()), eye: local(eye.sub(frame.moon)) };
}

const wideBack = () => 1.08;

/**
 * Everything needed to draw section i, a fraction u of the way to the next one.
 * back(far) says how much further away a narrow screen has to stand.
 */
export function poseAt(i, u, back = wideBack) {
  const a = SHOTS[i];
  const b = SHOTS[i + 1];
  const f = blend(a, b, u);
  const sky = skyAt(f.t);
  const frame = frameFor(sky, f.scale, back);
  const k = smooth(u);
  let eye;
  let aim;
  if (a.scale === 1 || b.scale === 1) {
    // Across real distances, keep hold of the Moon, and close in by equal ratios rather
    // than equal steps, so it grows and shrinks at a steady rate
    const A = fromMoon(a, back);
    const B = fromMoon(b, back);
    const world = (v) =>
      new Vector3().addScaledVector(frame.sunward, v.x).addScaledVector(UP, v.y).addScaledVector(frame.side, v.z);
    const r = Math.exp(lerp(Math.log(A.eye.length()), Math.log(B.eye.length()), k));
    eye = world(slerp(A.eye.normalize(), B.eye.normalize(), k)).multiplyScalar(r).add(frame.moon);
    aim = world(slerp(A.aim, B.aim, k));
  } else {
    const A = stand(a, frame);
    const B = stand(b, frame);
    eye = A.eye.lerp(B.eye, k);
    aim = A.look.lerp(B.look, k).sub(eye).normalize();
  }
  return { ...f, sky, moon: frame.moon, far: frame.far, eye, aim };
}

// ---------- Pacing ----------

const STEPS = 96;

/** How much the picture changes between two poses: turning, and bodies moving or growing. */
function change(p, q) {
  const see = (o) => {
    const right = new Vector3().crossVectors(o.aim, UP).normalize();
    const up = new Vector3().crossVectors(right, o.aim);
    return [[o.moon, MOON_R], [new Vector3(), 1]].map(([c, radius]) => {
      const v = c.clone().sub(o.eye);
      const z = v.dot(o.aim);
      return { x: v.dot(right) / z, y: v.dot(up) / z, z, size: radius / v.length() };
    });
  };
  const P = see(p);
  const Q = see(q);
  let most = p.aim.angleTo(q.aim);
  P.forEach((m, i) => {
    const n = Q[i];
    if (m.z < 0.2 || n.z < 0.2 || Math.max(Math.abs(m.x), Math.abs(n.x)) > 0.8) return;
    // A body sweeping out past the edge of the view should not set the pace
    most = Math.max(most, Math.min(0.03, Math.hypot(n.x - m.x, n.y - m.y) + Math.abs(Math.log(n.size / m.size)) * (0.45 + Math.min(n.size, 0.5))));
  });
  return most;
}

/** For each gap, how much the picture changes along it. Smoothed, so that speed never steps. */
export const travel = [];
const curves = SHOTS.slice(0, -1).map((_, i) => {
  let rate = [];
  let before = poseAt(i, 0);
  for (let n = 1; n <= STEPS; n++) {
    const now = poseAt(i, n / STEPS);
    rate.push(change(before, now));
    before = now;
  }
  travel.push(rate.reduce((a, b) => a + b));
  const floor = (0.35 * travel[i]) / STEPS;
  rate = rate.map((r) => r + floor);
  for (let pass = 0; pass < 60; pass++) {
    rate = rate.map((r, n) => (rate[Math.max(0, n - 1)] + 2 * r + rate[Math.min(STEPS - 1, n + 1)]) / 4);
  }
  const sums = [0];
  rate.forEach((r) => sums.push(sums.at(-1) + r));
  const total = sums[STEPS];
  // Slope of position against distance travelled at each knot, for a curve with no corners
  const slope = sums.map((_, n) => 2 / ((rate[Math.max(0, n - 1)] + rate[Math.min(STEPS - 1, n)]) * STEPS));
  return { at: sums.map((v) => v / total), slope: slope.map((v) => v * total) };
});

/** Re-times a gap so the picture changes at an even rate, easing at both ends. */
export function even(i, u) {
  const { at, slope } = curves[i];
  const goal = lerp(u, smooth(u), 0.4);
  let n = 1;
  while (n < STEPS && at[n] < goal) n++;
  const h = at[n] - at[n - 1];
  const x = (goal - at[n - 1]) / h;
  const y = (n - 1) / STEPS;
  const rise = 1 / STEPS;
  const a = slope[n - 1] * h;
  const b = slope[n] * h;
  return y + x * (a + x * (3 * rise - 2 * a - b + x * (a + b - 2 * rise)));
}
