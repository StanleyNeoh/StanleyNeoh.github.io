import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { publicPath } from "@/lib/public-path";
import "./arenas.css";

const arenas = [
  "Overcharge", "Freefall", "Neon District", "Avalanche", "Orbit",
  "Reactor", "Rift", "Undertow", "Velocity", "Vertigo",
];

export function Arenas() {
  const [index, select] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const arena = arenas[index];
  const filename = arena.toLowerCase().replaceAll(" ", "-");
  function step(delta: number) {
    select((i) => (i + delta + arenas.length) % arenas.length);
  }

  return (
    <div
      className="arenas"
      role="region"
      aria-label="Kinetic Overcharge arenas"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        else if (event.key === "ArrowRight") step(1);
        else return;
        event.preventDefault();
      }}
    >
      <Image
        className="arena-image"
        loading="eager"
        src={publicPath(`/kinetic-overcharge/${filename}.jpg`)}
        alt={`${arena} arena in Kinetic Overcharge`}
        width={1280}
        height={720}
        unoptimized
        draggable={false}
        onPointerDown={(event) => {
          if (event.isPrimary && event.button === 0) {
            start.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }
        }}
        onLostPointerCapture={() => { start.current = null; }}
        onPointerUp={(event) => {
          if (!start.current || !event.isPrimary) return;
          const dx = event.clientX - start.current.x;
          const dy = event.clientY - start.current.y;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) step(dx < 0 ? 1 : -1);
        }}
      />
      <div className="arena-controls flex items-center">
        <div className="arena-name flex items-center" role="status">
          <span className="font-mono">{String(index + 1).padStart(2, "0")} / {arenas.length}</span>
          {arena}
        </div>
        <button className="icon-button" type="button" aria-label="Previous arena" onClick={() => step(-1)}>
          <ChevronLeft size={19} />
        </button>
        <button className="icon-button" type="button" aria-label="Next arena" onClick={() => step(1)}>
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  );
}
