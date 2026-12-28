import { useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Demo } from "./demo";

// This is a small, fictional network for comparing route costs.
const routes = [
  { path: "M40 176 L102 146 L160 146 L214 118 L298 118 L355 87 L415 87 L460 60", park: 0, road: 465 },
  {
    path: "M40 176 L102 146 L160 146 L196 194 L241 194 L298 164 L361 164 L412 128 L415 87 L460 60",
    park: 275,
    road: 242,
  },
  {
    path: "M40 176 L102 146 L102 82 L143 46 L184 46 L218 72 L273 72 L326 35 L387 35 L415 87 L460 60",
    park: 445,
    road: 122,
  },
];

export function RouteMap() {
  const [preference, setPreference] = useState(2);
  const reduced = useReducedMotion();
  const penalty = [1, 1.25, 2][preference];
  const cost = (route: (typeof routes)[number]) => route.park + route.road * penalty;
  const route = routes.reduce((a, b) => (cost(a) <= cost(b) ? a : b));
  const share = Math.round((100 * route.park) / (route.park + route.road));
  return (
    <Demo title="Cycling routes" badge="Sample map" reset={() => setPreference(2)}>
      <svg
        className="route-map demo-visual"
        viewBox="0 0 500 230"
        role="img"
        aria-label={`Sample cycling route from A to B, ${share}% on park connectors`}
      >
        <defs>
          <pattern
            id="city"
            width="78"
            height="55"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-25)"
          >
            <path d="M0 55V0H78 M44 0V55 M44 28H78" stroke="#273144" fill="none" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="500" height="230" fill="url(#city)" />
        <path
          fill="#193437"
          d="M65 0H226L233 39L264 50L314 9L394 10L430 64L378 87L316 66L286 98L205 98L177 73L118 122L72 105Z M178 230L168 187L206 151L252 181L302 142L362 146L391 211L351 230Z"
        />
        <path d="M277 -18Q327 28 268 71T282 174T309 250" stroke="#23466a" strokeWidth="15" fill="none" />
        <g stroke="#46526b" fill="none" strokeWidth="3" strokeLinejoin="round">
          <path d="M0 176H40L47 146L35 117L0 101 M102 230V82L48 47L53 0 M0 85H107 M184 46V0 M160 146H93L76 123 M415 0V87L490 142V230 M500 59H460L435 0 M298 230V89 M196 194L138 230 M412 128L466 201H500 M0 214L100 157L155 220 M387 35V0" />
          {routes.map(({ path }) => (
            <path d={path} key={path} />
          ))}
        </g>
        <path d={route.path} fill="none" stroke="#0c141f" strokeWidth="8" strokeLinejoin="round" />
        <motion.path
          key={route.path}
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.48, ease: "easeInOut" }}
          d={route.path}
          stroke="#64e0c9"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [40, 176],
          [460, 60],
        ].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="15" fill="white" stroke="#132030" strokeWidth="3" />
            <text y="5" fontWeight="650" fontSize="14" textAnchor="middle" fill="#15233d">
              {i ? "B" : "A"}
            </text>
          </g>
        ))}
      </svg>
      <p role="status" className="demo-note">
        {share}% of this route uses park connectors.
      </p>
      <div className="demo-actions grid grid-cols-3 gap-2">
        {["Shortest", "Balanced", "Prefer parks"].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={preference === i}
            onClick={() => setPreference(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </Demo>
  );
}
