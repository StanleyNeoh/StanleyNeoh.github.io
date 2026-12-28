"use client";

import { useRef, useState, type PointerEvent } from "react";
import { RotateCcw } from "lucide-react";
import { OrthographicCamera, Vector3 } from "three";
import { useDft } from "./lab";
import { complex, round } from "./transform";
import "./spectrum.css";

const initialView = { yaw: -0.52, pitch: 0.55 };
const angle = (j: number, n: number) => (j * 2 * Math.PI) / n;

// Project the 3D plot onto SVG so the lines stay sharp, printable and tappable
// even on phones without WebGL. The camera moves only in response to input.
function projection({ yaw, pitch }: typeof initialView, count: number) {
  const camera = new OrthographicCamera(-2.12, 2.12, 1.32, -1.32, 0.1, 12);
  const target = new Vector3(0, 0.47, 0);
  camera.position.setFromSphericalCoords(5, Math.PI / 2 - pitch, yaw).add(target);
  camera.lookAt(target);
  camera.updateMatrixWorld();

  return (j: number, height = 0, radius = 1) => {
    const point = new Vector3(radius * Math.cos(angle(j, count)), height, -radius * Math.sin(angle(j, count))).project(camera);
    return { x: round((point.x + 1) * 265), y: round((1 - point.y) * 165), depth: point.z };
  };
}

export function Spectrum() {
  const { trace, bin: index, setBin: setIndex } = useDft();
  const count = trace.size;
  const [view, setView] = useState(initialView);
  const drag = useRef<{ id: number; x: number; y: number; view: typeof initialView; root?: string } | null>(null);
  const { re, im } = trace.first.left;
  const point = projection(view, count);
  // Every input coefficient is nonnegative, so the largest magnitude is the DC bin.
  const maximum = re[0] || 1;
  const stride = Math.max(1, count / 64);
  const indices = Array.from({ length: count / stride }, (_, j) => j * stride);
  if (index % stride !== 0) indices.push(index);
  const bars = indices.map((j) => ({
    j, base: point(j), top: point(j, Math.hypot(re[j], im[j]) / maximum),
  }));
  const centre = point(0, 0, 0);
  const ring = (radius: number) =>
    Array.from({ length: 96 }, (_, i) => {
      const p = point((i * count) / 96, 0, radius);
      return `${p.x},${p.y}`;
    }).join(" ");

  function move(event: PointerEvent<SVGSVGElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.hypot(dx, dy) < 4) return;
    start.root = undefined;
    const scale = Math.PI / event.currentTarget.clientWidth;
    setView({
      yaw: start.view.yaw - dx * scale,
      pitch: Math.max(0.14, Math.min(1.07, start.view.pitch + dy * scale)),
    });
  }

  return (
    <figure className="spectrum">
      <div className="spectrum-control flex items-center justify-between">
        <h3>Pattern spectrum</h3>
        <span className="font-mono">N = {count}</span>
        <button
          type="button" className="icon-button" aria-label="Reset spectrum"
          onClick={() => { setView(initialView); setIndex(Math.min(count - 1, 2)); }}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <svg
        className="spectrum-plot"
        viewBox="0 0 530 330" role="img" tabIndex={0}
        aria-label={`3D plot of polynomial magnitude at ${count} roots of unity. Drag or use arrow keys to rotate.`}
        onKeyDown={(event) => {
          const step = 0.14;
          const { yaw, pitch } = view;
          if (event.key === "ArrowLeft") setView({ pitch, yaw: yaw + step });
          else if (event.key === "ArrowRight") setView({ pitch, yaw: yaw - step });
          else if (event.key === "ArrowUp") setView({ yaw, pitch: Math.min(1.07, pitch + step) });
          else if (event.key === "ArrowDown") setView({ yaw, pitch: Math.max(0.14, pitch - step) });
          else return;
          event.preventDefault();
        }}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          const root = (event.target as Element).closest<SVGElement>("[data-root]")?.dataset.root;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, view, root };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={(event) => {
          const start = drag.current;
          if (start?.id === event.pointerId && start.root !== undefined) setIndex(Number(start.root));
        }}
        onLostPointerCapture={() => { drag.current = null; }}
      >
        <g stroke="#3c4d66" fill="none">
          {[0.33, 0.66, 1].map((r) => <polygon key={r} points={ring(r)} strokeDasharray={r === 1 ? "" : "3 4"} />)}
          {bars.map(({ j, base }) => (
            <line key={j} x1={centre.x} y1={centre.y} x2={base.x} y2={base.y}
              stroke={j === index ? "#79ead2" : undefined} />
          ))}
        </g>
        {["1", "i", "−1", "−i"].map((label, i) => {
          const p = point(i * count / 4, 0, 1.31);
          return <text key={i} x={p.x} y={p.y + 5} fill="#ced9ee" stroke="#111721" paintOrder="stroke" strokeWidth="6" textAnchor="middle">{label}</text>;
        })}
        {bars.sort((a, b) => b.base.depth - a.base.depth).map(({ j, base, top }) => (
          <g key={j} data-root={j} className={j === index ? "selected" : undefined}>
            <line x1={base.x} y1={base.y} x2={top.x} y2={top.y} stroke="currentColor" strokeWidth={j === index ? 4 : 2} />
            <circle cx={base.x} cy={base.y} r={3.5} stroke="currentColor" fill="#111721" strokeWidth="1.6" />
            <circle cx={top.x} cy={top.y} r={j === index ? 7 : 4.5} fill="currentColor" />
            {j === index && <circle cx={top.x} cy={top.y} r={13} stroke="currentColor" fill="none" />}
            <line x1={base.x} y1={base.y} x2={top.x} y2={top.y} stroke="transparent" strokeWidth="20" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <div className="spectrum-control flex items-center">
        <label htmlFor="root-index">Root {index}</label>
        <input id="root-index" aria-label="Root index" type="range" min={0} max={count - 1} value={index} disabled={count === 1}
          onChange={(e) => setIndex(e.target.valueAsNumber)} />
        <span className="font-mono">|P| = {round(Math.hypot(re[index], im[index]))}</span>
      </div>
      <output className="spectrum-values font-mono flex flex-wrap justify-between">
        <span>z = {complex(Math.cos(angle(index, count)), Math.sin(angle(index, count)))}</span>
        <span>P(z) = {complex(re[index], im[index])}</span>
      </output>
      <figcaption>Drag to rotate. Tap a column or move the slider to inspect a root. Height shows magnitude relative to the largest value.
        {stride > 1 && ` The plot samples every ${stride}th root. The slider visits all ${count}.`}</figcaption>
    </figure>
  );
}
