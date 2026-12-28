import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { publicPath } from "@/lib/public-path";
import "./alwayspcn.css";

// Both screenshots were taken in the live planner at the same map position.
const routes = [
  { file: "connectors", label: "Default weights", distance: "17.8 km", share: "98.7%" },
  { file: "distance", label: "Equal weights", distance: "11.7 km", share: "3.9%" },
] as const;

export function AlwaysPCN() {
  const [selected, select] = useState(0);
  const route = routes[selected];
  const src = publicPath(`/alwayspcn/${route.file}.webp`);

  return (
    <figure className="pcn" aria-label="AlwaysPCN route comparison">
      <div className="pcn-options grid grid-cols-2" role="group" aria-label="Choose a screenshot">
        {routes.map(({ label, distance, share }, i) => (
          <button key={label} type="button" aria-pressed={selected === i} onClick={() => select(i)}>
            <strong>{label}</strong>
            <span>{distance} · {share} PCN</span>
          </button>
        ))}
      </div>
      <a className="pcn-screen" href={src} target="_blank" rel="noopener noreferrer" aria-label="View full-size screenshot">
        <Image src={src} width={2560} height={1600} unoptimized loading="eager"
          alt={`AlwaysPCN with ${route.label.toLowerCase()} from MacRitchie to Punggol. ${route.distance}, ${route.share} PCN.`} />
      </a>
      <figcaption className="flex flex-wrap items-center justify-between">
        <span>Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></span>
        <noscript>
          <a className="text-link" href={publicPath("/alwayspcn/distance.webp")}>View equal weights</a>
        </noscript>
        <a className="text-link" href={src} target="_blank" rel="noopener noreferrer">
          Full size <Maximize2 size={13} />
        </a>
      </figcaption>
    </figure>
  );
}
