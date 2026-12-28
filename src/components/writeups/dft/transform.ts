import type { SearchTrace } from "./search";

export type Point = { x: number; y: number };
export type Spectrum = SearchTrace["first"]["left"];

export const round = (value: number) => Number(value.toFixed(3));

export function complex(real: number, imaginary: number) {
  const x = round(real);
  const y = round(imaginary);
  if (!y) return String(x);
  const term = Math.abs(y) === 1 ? "i" : `${Math.abs(y)}i`;
  if (!x) return y < 0 ? `−${term}` : term;
  return `${x} ${y < 0 ? "−" : "+"} ${term}`;
}

export function inputSeries(trace: SearchTrace, first: boolean, left: boolean) {
  const coefficients = left ? trace.p : trace.reversed;
  const re = new Float64Array(trace.size);
  re.set(first === left ? coefficients : coefficients.map((v) => v * v));
  return { re, im: new Float64Array(trace.size) };
}

// Expose the running sum for ONE selected frequency or coefficient. The matcher
// still uses the FFT for the complete set. The two paths cross-check each other.
export function partialSums({ re, im }: Spectrum, index: number, inverse: boolean) {
  const n = re.length;
  const points: Point[] = [{ x: 0, y: 0 }];
  let x = 0;
  let y = 0;
  for (let i = 0; i < n; i++) {
    const angle = (inverse ? -2 : 2) * Math.PI * ((i * index) % n) / n;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    x += re[i] * cos - im[i] * sin;
    y += re[i] * sin + im[i] * cos;
    points.push({ x, y });
  }
  return points;
}
