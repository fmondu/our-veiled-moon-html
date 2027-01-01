// Where everything really is. All positions come from astronomy-engine, in Earth radii,
// in a frame where +Y is ecliptic north.
import {
  AstroTime, Body, Constellation, EquatorFromVector, GeoVector, Illumination,
  KM_PER_AU, RotationAxis, Rotation_EQJ_ECL,
} from 'astronomy-engine';
import { Matrix4, Vector3 } from 'three';

export const EARTH_KM = 6378.14;
export const MOON_R = 1737.4 / EARTH_KM;
const SUN_R = 695700 / EARTH_KM;
const AU = KM_PER_AU / EARTH_KM;
const DAY = 86400000;

const ecl = Rotation_EQJ_ECL().rot;
/** Equatorial J2000 (x, y, z) to scene axes. */
export function toScene(x, y, z, out = new Vector3()) {
  const ex = ecl[0][0] * x + ecl[1][0] * y + ecl[2][0] * z;
  const ey = ecl[0][1] * x + ecl[1][1] * y + ecl[2][1] * z;
  const ez = ecl[0][2] * x + ecl[1][2] * y + ecl[2][2] * z;
  return out.set(ex, ez, -ey);
}
export const NORTH = toScene(0, 0, 1);

/** Rotation that carries a sphere (texture longitude 0 on +X, pole on +Y) to its real attitude. */
function attitude(north, raHours, spinDeg, out) {
  const ra = (raHours * Math.PI) / 12;
  const w = (spinDeg * Math.PI) / 180;
  const n = new Vector3(north.x, north.y, north.z);
  const node = new Vector3(-Math.sin(ra), Math.cos(ra), 0);
  const q = new Vector3().crossVectors(n, node);
  const pm = node.multiplyScalar(Math.cos(w)).addScaledVector(q, Math.sin(w));
  const X = toScene(pm.x, pm.y, pm.z);
  const Y = toScene(n.x, n.y, n.z);
  return out.makeBasis(X, Y, new Vector3().crossVectors(X, Y));
}

const ECLIPSE = Date.parse('2028-12-31T16:52:00Z');
const TRUE_SPIN = 5 * 3600000; // Earth turns at its real rate this close to the eclipse
const SLOW = 1 / 12; // and is slowed elsewhere, so that it does not whirl as you scroll
function spinTime(ms) {
  const d = ms - ECLIPSE;
  const a = Math.abs(d);
  return a <= TRUE_SPIN ? ms : ECLIPSE + Math.sign(d) * (TRUE_SPIN + (a - TRUE_SPIN) * SLOW);
}

const PLANETS = [Body.Mercury, Body.Venus, Body.Mars, Body.Jupiter, Body.Saturn];

export function moonAt(ms, out = new Vector3()) {
  const v = GeoVector(Body.Moon, new AstroTime(new Date(ms)), false);
  return toScene(v.x * AU, v.y * AU, v.z * AU, out);
}

export function skyAt(ms) {
  const time = new AstroTime(new Date(ms));
  const s = GeoVector(Body.Sun, time, true);
  const m = GeoVector(Body.Moon, time, true);
  const sun = toScene(s.x * AU, s.y * AU, s.z * AU);
  const moon = toScene(m.x * AU, m.y * AU, m.z * AU);
  const sunDist = sun.length();
  const ma = RotationAxis(Body.Moon, time);
  const ea = RotationAxis(Body.Earth, time);
  const spin = ea.spin + ((spinTime(ms) - ms) / DAY) * 360.9856;
  const eq = EquatorFromVector(m);
  return {
    sunDir: sun.normalize(),
    sunKm: sunDist * EARTH_KM,
    moon,
    moonKm: moon.length() * EARTH_KM,
    moonRot: attitude(ma.north, ma.ra, ma.spin, new Matrix4()),
    earthRot: attitude(ea.north, ea.ra, spin, new Matrix4()),
    lit: Illumination(Body.Moon, time).phase_fraction,
    constellation: Constellation(eq.ra, eq.dec).name,
    // How fast Earth's shadow narrows (umbra) and widens (penumbra) with distance
    umbraSlope: (SUN_R - 1) / sunDist,
    penumbraSlope: (SUN_R + 1) / sunDist,
  };
}

export function planetsAt(ms) {
  const time = new AstroTime(new Date(ms));
  return PLANETS.map((b) => {
    const v = GeoVector(b, time, true);
    return { dir: toScene(v.x, v.y, v.z).normalize(), km: v.Length() * KM_PER_AU, mag: Illumination(b, time).mag };
  });
}
