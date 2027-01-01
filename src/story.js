// One entry per section of the page, in order.
//   t      the moment shown when the section is centred (UTC)
//   eye    camera position, look  camera target: [towards the Sun, ecliptic north, sideways]
//   on     what eye and look are measured from: a mix of Earth (0) and the Moon (1),
//          or the centre of Earth's shadow at the Moon's distance (axis)
//   scale  how far the Moon's distance is compressed: 1 is true to scale
//   shade  how visible Earth's shadow cone is, names  label opacity, orbit  path opacity
//   fit    keep the whole width in view on narrow screens, late  let time start slowly afterwards
//   scope  whether the view from Earth is shown
const NEAR = 1 / 11;
const base = { scale: NEAR, eyeOn: 0, lookOn: 0, axis: 0, shade: 0, names: 0, orbit: 0.8, scope: 1 };
const shot = (id, t, eye, look, extra) => ({ ...base, id, t: Date.parse(t), eye, look, ...extra });

export const SHOTS = [
  shot('hero', '2028-11-25T12:00Z', [0.12, 0.05, 1.12], [0, 0, 0], { eyeOn: 1, lookOn: 1, orbit: 0, scope: 0 }),
  shot('three', '2028-12-07T06:00Z', [9.2, 19, 47], [10.6, 0, 0], { names: 1, scope: 0 }),
  shot('light', '2028-12-10T00:00Z', [-3, 8, 19], [-1.2, 0, 0], { shade: 1, scope: 0 }),
  shot('new', '2028-12-16T02:07Z', [1.4, 3.4, 14], [2.4, 0, 0]),
  shot('waxing-crescent', '2028-12-20T00:00Z', [-1, 5, 12], [1.4, 0, -1]),
  shot('first-quarter', '2028-12-23T21:46Z', [-4.5, 5, 10], [0.2, 0, -1.5], { shade: 0.6 }),
  shot('waxing-gibbous', '2028-12-27T18:00Z', [1, 5, 12], [-1.3, 0, -1]),
  shot('full', '2028-12-31T09:00Z', [0.5, 3.6, 14], [-2.3, 0, 0]),
  shot('to-scale', '2028-12-31T14:00Z', [17, 3, 74], [-28, -6, 0], { scale: 1, fit: true, shade: 1, orbit: 0.5 }),
  shot('veil', '2028-12-31T15:50Z', [2.9, 0.65, 4.85], [0, 0, 0], { scale: 1, axis: 1, shade: 0.3, orbit: 0.4 }),
  shot('totality', '2028-12-31T16:52Z', [1.45, 0.3, 2.45], [0, 0, 0], { scale: 1, axis: 1, shade: 0.16, orbit: 0.25 }),
  shot('emerging', '2028-12-31T18:05Z', [2.1, 0.3, 3.6], [0, -0.2, 0], { scale: 1, eyeOn: 1, lookOn: 1, shade: 0.2, orbit: 0.3, late: true }),
  shot('waning-gibbous', '2029-01-04T00:00Z', [1.5, 5, 14], [-1.3, 0, 1]),
  shot('last-quarter', '2029-01-07T13:27Z', [-3.5, 5.5, 15], [0, 0, 1.4], { shade: 0.6 }),
  shot('waning-crescent', '2029-01-11T00:00Z', [0, 3, 16], [0.6, -1, 1]),
  shot('return', '2029-01-14T17:25Z', [1.4, 3.4, 14], [2.4, 0, 0]),
  shot('outro', '2029-01-15T12:00Z', [10, 21, 48], [11.5, 0, 0], { scope: 0 }),
];

const smooth = (x) => x * x * (3 - 2 * x);
const mix = (a, b, f) => a + (b - a) * f;

/** What is between two shots, a fraction u of the way from a to b. */
export function blend(a, b, u) {
  const f = smooth(u);
  // Time never stops while you scroll; it only lingers a little at each phase.
  // Leaving the eclipse it starts slowly, so the shadow slides off instead of vanishing.
  const g = a.late ? u ** 3 * (3 - 2 * u) : u - (0.5 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI);
  const out = { t: mix(a.t, b.t, g), scale: Math.exp(mix(Math.log(a.scale), Math.log(b.scale), f)) };
  for (const k of ['shade', 'names', 'orbit', 'scope']) out[k] = mix(a[k], b[k], f);
  return out;
}
