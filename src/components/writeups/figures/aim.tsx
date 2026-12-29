"use client";

import { useState } from "react";

const step = 27;
const start = { x: 56, y: 64 };
const target = { x: 380, y: 64 };

export function AimDiagram() {
  const [angle, setAngle] = useState(5);
  const radians = angle * Math.PI / 180;
  const out = { x: start.x + 5 * step * Math.cos(radians), y: start.y + 5 * step * Math.sin(radians) };
  const facing = Math.atan2(target.y - out.y, target.x - out.x);
  const back = { x: out.x - 5 * step * Math.cos(facing), y: out.y - 5 * step * Math.sin(facing) };
  const distance = Math.hypot(back.x - start.x, back.y - start.y) / step;

  return (
    <figure className="story-figure aim" aria-label="Five steps out and back">
      <svg viewBox="0 0 438 184" role="img" aria-label="Top view of the five-step aim check. The shaded circle is the tolerance around the player.">
        <defs>
          <marker id="aim-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 10 5 0 10Z" fill="var(--accent)" />
          </marker>
        </defs>
        <circle cx={start.x} cy={start.y} r={step} fill="var(--marker)" stroke="var(--subtle)" strokeDasharray="3 4" />
        <path d={`M${out.x} ${out.y} L${target.x} ${target.y}`} stroke="var(--subtle)" strokeDasharray="5 5" strokeWidth="1.5" />
        <path d={`M${start.x} ${start.y} L${out.x} ${out.y}`} stroke="var(--accent)" strokeWidth="3" markerEnd="url(#aim-arrow)" />
        <path d={`M${out.x} ${out.y} L${back.x} ${back.y}`} stroke="var(--foreground)" strokeWidth="2.5" strokeDasharray="6 4" />
        <circle cx={start.x} cy={start.y} r="4.5" fill="var(--foreground)" />
        <circle cx={back.x} cy={back.y} r="8" fill="none" stroke="var(--accent)" strokeWidth="3" />
        <circle cx={target.x} cy={target.y} r="7" fill="var(--foreground)" />
        <g fill="var(--foreground)" textAnchor="middle" fontSize="17">
          <text x={start.x} y="22">You</text>
          <text x={target.x} y="41">Target</text>
          <text x={out.x} y={out.y - 14} fill="var(--accent)">5 steps</text>
          <text x={back.x + 16} y={back.y + 23} textAnchor="start">Return</text>
        </g>
      </svg>
      <label>
        <span>Aim off target</span>
        <input type="range" min="0" max="24" value={angle} aria-valuetext={`${angle} degrees`}
          onChange={(event) => setAngle(Number(event.target.value))} />
        <span>{angle}°</span>
      </label>
      <p role="status">
        <strong>{distance <= 1 ? "Inside the circle" : "Outside the circle"}</strong> · Returned {distance.toFixed(2)} steps from the start.
      </p>
      <figcaption>
        A top-down illustration of our command block trick. Follow the blue arrow out and the dashed line back.
        I’ve used a one-step tolerance here to show the idea.
      </figcaption>
    </figure>
  );
}
