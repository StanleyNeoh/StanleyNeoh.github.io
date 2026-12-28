"use client";

import { useMemo, useState } from "react";
import { OffsetRange, ProductChoice, Range } from "./controls";
import { useDft } from "./lab";
import { complex, inputSeries, partialSums, round, type Point, type Spectrum } from "./transform";
import "./transform-steps.css";

function SumPlot({ points, step }: { points: Point[]; step: number }) {
  let extent = 0;
  for (const { x, y } of points) extent = Math.max(extent, Math.abs(x), Math.abs(y));
  const scale = 82 / (extent || 1);
  const coords = points.map(({ x, y }) => `${round(x * scale)},${round(-y * scale)}`);
  const end = points[step];
  return (
    <svg viewBox="-118 -110 236 220" className="sum-plot" aria-hidden="true">
      <g stroke="var(--edge)" fill="none">
        {[27, 55, 83].map((r) => <circle key={r} r={r} strokeDasharray="2 3" />)}
        <path d="M-99 0H99 M0 -97V97" stroke="var(--border)" />
      </g>
      <text x="99" y="-5">Re</text>
      <text x="5" y="-96">Im</text>
      <polyline points={coords.join(" ")} fill="none" stroke="var(--plus)" strokeWidth="1.3" strokeDasharray="3 4" />
      <polyline points={coords.slice(0, step + 1).join(" ")} fill="none" stroke="var(--accent)" strokeWidth="2" />
      <path d={`M0 0L${coords[step]}`} stroke="var(--correct)" strokeDasharray="3 2" strokeWidth="1.7" />
      <circle r="3" fill="var(--secondary)" />
      <circle r="5.5" cx={round(end.x * scale)} cy={round(-end.y * scale)} fill="var(--correct)" stroke="var(--panel)" strokeWidth="1.5" />
    </svg>
  );
}

function SumStep({ inverse }: { inverse: boolean }) {
  const { trace, product, bin, setBin, k } = useDft();
  const [left, setLeft] = useState(true);
  const [terms, setTerms] = useState<number | null>(null);
  const first = product === "first";
  const name = first ? "A" : "B";
  const series = left ? (first ? "P" : "P²") : (first ? "R²" : "R");
  const n = trace.size;
  const inputLength = inverse ? n : left ? trace.p.length : trace.letters.length;
  const step = Math.min(terms ?? n, n);
  const index = inverse ? k : bin;
  const points = useMemo(() => {
    const data = inverse ? trace[product].product : inputSeries(trace, first, left);
    return partialSums(data, index, inverse);
  }, [trace, product, first, left, index, inverse]);
  const { x, y } = points[step];
  const title = inverse ? "Inverse DFT" : "Forward DFT";
  const target = inverse ? `${name}[${index}]` : `DFT(${series})[${index}]`;
  const contribution = step ? complex(x - points[step - 1].x, y - points[step - 1].y) : "—";
  const angle = round((inverse ? -360 : 360) * (((step - 1) * index) % n) / n);

  return (
    <figure className="lab sum-step" aria-label={title}>
      <div className="lab-head">
        <h3>{title}</h3>
        {inverse ? <ProductChoice /> : (
          <div className="lab-controls" role="group" aria-label="Input coefficients">
            <button type="button" aria-pressed={left} onClick={() => setLeft(true)}>{first ? "P" : "P²"}</button>
            <button type="button" aria-pressed={!left} onClick={() => setLeft(false)}>{first ? "R²" : "R"}</button>
          </div>
        )}
      </div>
      <div className="sum-layout grid items-center">
        <SumPlot points={points} step={step} />
        <div className="sum-inspector">
          <dl>
            <div><dt>{step ? `Term ${step - 1} · ${angle}°` : "Last term"}</dt><dd>{contribution}</dd></div>
            <div><dt>Running sum</dt><dd>{complex(x, y)}</dd></div>
            <div><dt>{step === n ? target : inverse ? `Sum ÷ ${n}` : "Terms left"}</dt>
              <dd>{inverse ? complex(x / n, y / n) : step === n ? complex(x, y) : n - step}</dd>
            </div>
          </dl>
          {inverse
            ? <OffsetRange name="Inverse offset" />
            : <Range label="Root" name="Forward root" value={bin} max={n - 1} setValue={setBin} />}
          <Range label="Terms" name={`${title} terms`} value={step} max={n} playUntil={inputLength} setValue={setTerms} />
        </div>
      </div>
      <figcaption>
        {inverse
          ? `Each term rotates clockwise for coefficient ${k}. Divide the sum of all ${n} terms by ${n} to recover ${name}[${k}].`
          : `Press play or drag Terms. The green dot follows the running sum at root ${bin}.${n > inputLength ? ` The final ${n - inputLength} padded ${n - inputLength === 1 ? "zero adds" : "zeros add"} nothing.` : ""}`}
      </figcaption>
    </figure>
  );
}

export function Forward() {
  return <SumStep inverse={false} />;
}

export function Inverse() {
  return <SumStep inverse />;
}

function Factor({ label, data, index, polar }: { label: string; data: Spectrum; index: number; polar: boolean }) {
  const x = data.re[index];
  const y = data.im[index];
  const magnitude = Math.hypot(x, y);
  const phase = Math.atan2(y, x) * 180 / Math.PI;
  return (
    <div className="factor">
      <span>{label}</span>
      <svg aria-hidden="true" viewBox="-50 -50 100 100">
        <circle r="41" fill="var(--background)" stroke="var(--border)" />
        <path d="M-41 0H41 M0 -41V41" stroke="var(--edge)" fill="none" />
        {round(magnitude) === 0 ? <circle r="3.4" fill="currentColor" /> : (
          <g transform={`rotate(${round(-phase)})`} stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round">
            <path d="M0 0H41M34 -5L41 0L34 5" />
          </g>
        )}
      </svg>
      <span className="font-mono">
        {polar && round(magnitude) !== 0 ? <>{round(magnitude)}<br />∠ {round(phase)}°</> : complex(x, y)}
      </span>
    </div>
  );
}

export function Multiply() {
  const { trace, bin, setBin, product } = useDft();
  const [polar, showPolar] = useState(false);
  const data = trace[product];
  const first = product === "first";
  return (
    <figure className="lab multiplication" aria-label="Pointwise multiplication">
      <div className="lab-head">
        <h3>Pointwise multiplication</h3>
        <ProductChoice />
      </div>
      <div className="factor-row grid">
        <Factor label={first ? "DFT(P)" : "DFT(P²)"} data={data.left} index={bin} polar={polar} />
        <span>×</span>
        <Factor label={first ? "DFT(R²)" : "DFT(R)"} data={data.right} index={bin} polar={polar} />
        <span>=</span>
        <Factor label={first ? "DFT(A)" : "DFT(B)"} data={data.product} index={bin} polar={polar} />
      </div>
      <Range label="Root" name="Product root" playUntil={trace.size - 1} value={bin} max={trace.size - 1} setValue={setBin} />
      <label className="polar-choice inline-flex items-center">
        <input type="checkbox" checked={polar} onChange={(event) => showPolar(event.target.checked)} />
        Show magnitudes and angles
      </label>
      <figcaption>
        The arrows show direction. Multiply the magnitudes and add the angles at root {bin}.
        A dot represents zero. The displayed values are rounded to three decimal places.
      </figcaption>
    </figure>
  );
}
