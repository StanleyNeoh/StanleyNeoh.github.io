import { BufferAttribute, BufferGeometry, Vector3 } from "three";

const TAU = 2 * Math.PI;
const rings = 1340;
const pointsPerRing = 78;
const steps = 105000;
const rows = 190;
const columns = 490;

// A repeatable seed keeps the ink grain stable as the figure rotates.
function randomGenerator() {
  let seed = 417;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

type Plot = (x: number, y: number, z: number, weight: number) => void;
type Random = () => number;

function trefoil(plot: Plot, random: Random) {
  const point = new Vector3();
  const tangent = new Vector3();
  const normal = new Vector3();
  const binormal = new Vector3();
  const ring = new Vector3();

  // Sweep a circular cross-section around a (2,3) torus knot.
  for (let i = 0; i < rings; i++) {
    const u = (i / rings) * TAU;
    const c = Math.cos(2 * u);
    const s = Math.sin(2 * u);
    const r = 1 + 0.5 * Math.cos(3 * u);
    const slope = -1.5 * Math.sin(3 * u);
    point.set(r * c, r * s, 0.56 * Math.sin(3 * u));
    tangent.set(slope * c - 2 * r * s, slope * s + 2 * r * c, 1.68 * Math.cos(3 * u)).normalize();
    normal.set(c, s, 0);
    binormal.crossVectors(tangent, normal).normalize();
    normal.crossVectors(binormal, tangent);
    for (let j = 0; j < pointsPerRing; j++) {
      const v = (j / pointsPerRing) * TAU + u;
      const fleck = random() < 0.105;
      const radius = 0.39 + (fleck ? random() ** 3 * 0.27 : (random() - 0.5) * 0.005);
      ring
        .copy(point)
        .addScaledVector(normal, radius * Math.cos(v))
        .addScaledVector(binormal, radius * Math.sin(v));
      const weight = fleck ? 0.14 + random() * 0.6 : 0.58 + random() * 0.42;
      plot(ring.x, ring.y, ring.z, weight);
    }
  }
}

function lorenz(plot: Plot, random: Random) {
  const rate = (p: Vector3, out: Vector3) =>
    out.set(10 * (p.y - p.x), p.x * (28 - p.z) - p.y, p.x * p.y - (8 / 3) * p.z);
  const p = new Vector3(0.5, 1, 1.5);
  const tmp = new Vector3();
  const a = new Vector3();
  const b = new Vector3();
  const c = new Vector3();
  const d = new Vector3();
  const dt = 0.002;
  // Fourth-order Runge–Kutta. Discard the initial transient.
  for (let i = -6000; i < steps; i++) {
    rate(p, a);
    rate(tmp.copy(p).addScaledVector(a, dt / 2), b);
    rate(tmp.copy(p).addScaledVector(b, dt / 2), c);
    rate(tmp.copy(p).addScaledVector(c, dt), d);
    p.addScaledVector(a, dt / 6)
      .addScaledVector(b, dt / 3)
      .addScaledVector(c, dt / 3)
      .addScaledVector(d, dt / 6);
    if (i < 0) continue;
    const fuzz = random() < 0.08 ? random() ** 3 : 0;
    plot(
      p.x * 0.087 + (random() - 0.5) * 0.32 * fuzz,
      (p.z - 25) * 0.067 + (random() - 0.5) * 0.32 * fuzz,
      (p.y - p.x) * 0.072,
      (0.56 + random() * 0.44) * (1 - 0.75 * fuzz),
    );
  }
}

function gaussianMixture(plot: Plot, random: Random) {
  const gaussian = (x: number, z: number) => Math.exp(-(x * x + z * z));
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {
      const x = (i / (rows - 1) - 0.5) * 2.8;
      const z = (j / (columns - 1) - 0.5) * 2.8;
      const height =
        1.92 * gaussian((x + 0.52) / 0.5, (z + 0.31) / 0.57) +
        1.25 * gaussian((x - 0.57) / 0.45, (z - 0.02) / 0.5) +
        0.82 * gaussian((x + 0.25) / 0.51, (z - 0.69) / 0.36);
      const scatter = random() < 0.1 ? random() ** 3 : 0;
      plot(x, height - 0.63 + scatter * 0.3, z, (0.57 + random() * 0.43) * (1 - 0.7 * scatter));
    }
  }
}

const surfaces = [
  { paint: trefoil, count: rings * pointsPerRing },
  { paint: lorenz, count: steps },
  { paint: gaussianMixture, count: rows * columns },
];

export function createSurface(index: number) {
  const { paint, count } = surfaces[index];
  const positions = new Float32Array(3 * count);
  const weights = new Float32Array(count);
  let offset = 0;
  let i = 0;
  paint((x, y, z, weight) => {
    positions[offset++] = x;
    positions[offset++] = y;
    positions[offset++] = z;
    weights[i++] = weight;
  }, randomGenerator());
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("weight", new BufferAttribute(weights, 1));
  return geometry;
}
