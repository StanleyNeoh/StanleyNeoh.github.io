import { useState } from "react";
import { Demo } from "./demo";

type Point = { x: number; y: number };

function makePoints(count: number, offset = 0) {
  let seed = 156 + offset;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => ({ x: random() * 484 + 8, y: random() * 214 + 8 }));
}

function partition(points: Point[], x = 0, y = 0, w = 500, h = 230, depth = 0): string {
  if (points.length <= 4 || depth >= 5) return "";
  const splitX = x + w / 2;
  const splitY = y + h / 2;
  const quadrants: Point[][] = [[], [], [], []];
  for (const p of points) quadrants[Number(p.x >= splitX) + 2 * Number(p.y >= splitY)].push(p);
  const lines = `M${splitX} ${y}v${h}M${x} ${splitY}h${w}`;
  return (
    lines +
    quadrants
      .map((group, i) =>
        partition(group, i % 2 ? splitX : x, i >= 2 ? splitY : y, w / 2, h / 2, depth + 1),
      )
      .join("")
  );
}

const start = makePoints(64);
const limit = 256;

export function ParticleBox() {
  const [points, setPoints] = useState(start);
  const [lines, setLines] = useState(true);
  function reset() {
    setPoints(start);
    setLines(true);
  }

  return (
    <Demo title="ParticleBox" badge="Quadtree illustration" reset={reset}>
      <svg
        className="demo-visual particle-box"
        viewBox="0 0 500 230"
        role="img"
        aria-label={`${points.length} particles${lines ? " in a quadtree" : ""}`}
        onPointerDown={(event) => {
          if (points.length >= limit || event.button !== 0) return;
          const inverse = event.currentTarget.getScreenCTM()?.inverse();
          if (!inverse) return;
          const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(inverse);
          if (x >= 0 && x <= 500 && y >= 0 && y <= 230) setPoints([...points, { x, y }]);
        }}
      >
        <rect
          x="0.6"
          y="0.6"
          width="498.8"
          height="228.8"
          stroke="#48546a"
          strokeWidth="1.2"
          fill="#101723"
        />
        {lines && <path d={partition(points)} stroke="#354969" strokeWidth="1.2" fill="none" />}
        {points.map((p, i) => (
          <g key={i} fill={i < start.length ? "#88acff" : "#74ecd4"}>
            <circle cx={p.x} cy={p.y} r="7" opacity="0.11" />
            <circle cx={p.x} cy={p.y} r="2.7" />
          </g>
        ))}
      </svg>
      <p role="status" className="demo-note">
        {points.length} particles.{" "}
        {points.length === limit ? "Reset to start over." : "Tap the plot to add one."}
      </p>
      <div className="demo-actions grid grid-cols-2 gap-3">
        <button type="button" onClick={() => setLines(!lines)}>
          {lines ? "Hide" : "Show"} quadtree
        </button>
        <button
          type="button"
          disabled={points.length === limit}
          onClick={() =>
            setPoints([...points, ...makePoints(Math.min(12, limit - points.length), points.length)])
          }
        >
          Add {Math.min(12, limit - points.length) || 12} particles
        </button>
      </div>
    </Demo>
  );
}
