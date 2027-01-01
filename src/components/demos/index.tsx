"use client";

import dynamic from "next/dynamic";
import type { Writeup } from "@/lib/writeups/catalog";
import "./demos.css";

// Only load the demo selected by this write-up. Each key matches a front matter value.
const demos = {
  drawbridge: dynamic(() => import("./drawbridge").then((m) => m.Drawbridge)),
  gameplay: dynamic(() => import("./gameplay").then((m) => m.Gameplay)),
  arenas: dynamic(() => import("./arenas").then((m) => m.Arenas)),
  routes: dynamic(() => import("./alwayspcn").then((m) => m.AlwaysPCN)),
  streams: dynamic(() => import("./stream-screens").then((m) => m.StreamScreens)),
  labels: dynamic(() => import("./stream-to-print").then((m) => m.StreamToPrint)),
  orders: dynamic(() => import("./order-book").then((m) => m.OrderBook)),
  particles: dynamic(() => import("./particle-box").then((m) => m.ParticleBox)),
  chip8: dynamic(() => import("./chip-display").then((m) => m.ChipDisplay)),
  pattern: dynamic(() => import("./pattern").then((m) => m.Pattern)),
  search: dynamic(() => import("../writeups/dft/search-demo").then((m) => m.SearchDemo)),
};

export function ProjectDemo({ demo }: { demo: NonNullable<Writeup["demo"]> }) {
  const Example = demos[demo];
  return <Example />;
}
