"use client";

import { useState } from "react";

export function Detour() {
  const [roadWeight, setWeight] = useState(2.5);
  const connectorCost = 4 * 0.5;
  const roadCost = 1 * roadWeight;
  const cheapest = Math.min(roadCost, connectorCost);

  return (
    <figure className="story-figure detour" aria-label="A choice between two routes">
      <svg viewBox="0 0 430 136" role="img" aria-label="A four kilometre connector and a one kilometre road link the same two junctions.">
        <g fill="none" strokeWidth="4" strokeLinecap="round">
          <path d="M28 94 C65 6 116 42 212 42 S353 5 402 94"
            stroke={connectorCost === cheapest ? "var(--accent)" : "var(--plus)"} />
          <path d="M28 94 H402" strokeDasharray="7 7"
            stroke={roadCost === cheapest ? "var(--accent)" : "var(--plus)"} />
        </g>
        <g fill="var(--foreground)">
          <circle cx="28" cy="94" r="6" />
          <circle cx="402" cy="94" r="6" />
          <g textAnchor="middle" fontSize="17">
            <text x="215" y="21">Connector · 4 km × 0.5 = 2.0</text>
            <text x="215" y="125">Road · 1 km × {roadWeight.toFixed(1)} = {roadCost.toFixed(1)}</text>
          </g>
        </g>
      </svg>
      <label>
        <span>Road weight</span>
        <input type="range" min="0.5" max="3.5" step="0.1" value={roadWeight}
          onChange={(event) => setWeight(event.target.valueAsNumber)} />
        <span>{roadWeight.toFixed(1)}</span>
      </label>
      <p role="status">
        {roadCost === connectorCost ? "Same cost for both routes."
          : roadCost < connectorCost ? "The 1 km road costs less." : "The 4 km connector costs less."}
      </p>
      <figcaption>
        In this example the road and connector link the same two junctions. Change the road weight to see which route costs less.
      </figcaption>
    </figure>
  );
}
