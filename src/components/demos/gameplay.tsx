import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { arenas } from "@/lib/kinetic-overcharge";
import { publicPath } from "@/lib/public-path";
import { Arenas } from "./arenas";
import "./screenshots.css";

const clips = [
  {
    id: "flight", label: "Flight", duration: "0:14",
    title: "Cobalt Run in Freefall",
    caption: "A scripted flight through all eleven gates of Cobalt Run in Freefall.",
  },
  {
    id: "battle", label: "Battle", duration: "0:18",
    title: "King of the Hill in Neon District",
    caption: "Rogue fights for the hill in a four-on-four bot match in Neon District.",
  },
] as const;

type Clip = (typeof clips)[number];

function ClipPlayer({ clip }: { clip: Clip }) {
  const src = publicPath(`/kinetic-overcharge/${clip.id}.mp4`);
  return (
    <figure>
      <video
        className="w-full rounded-lg bg-black"
        aria-label={clip.title}
        width={960}
        height={540}
        controls
        playsInline
        preload="none"
        poster={publicPath(`/kinetic-overcharge/${clip.id}.webp`)}
        src={src}
      >
        <track kind="captions" srcLang="en" label="English" src={publicPath(`/kinetic-overcharge/${clip.id}.vtt`)} />
        <a href={src}>Watch {clip.title}</a>
      </video>
      <figcaption className="flex items-start justify-between">
        <span aria-live="polite">{clip.caption}</span>
        <a className="text-link" href={src} target="_blank" rel="noopener noreferrer">
          Open video <ArrowUpRight size={14} />
        </a>
      </figcaption>
    </figure>
  );
}

export function Gameplay() {
  const [selected, select] = useState<Clip["id"] | "arenas">("flight");
  const clip = clips.find(({ id }) => id === selected);

  return (
    <div className="screenshots" role="group" aria-label="Kinetic Overcharge gameplay">
      <div className="capture-options" role="group" aria-label="Choose game footage or arenas">
        {clips.map(({ id, label, duration }) => (
          <button key={id} type="button" aria-pressed={selected === id} onClick={() => select(id)}>
            <strong>{label}</strong><span>{duration}</span>
          </button>
        ))}
        <button type="button" aria-pressed={!clip} onClick={() => select("arenas")}>
          <strong>Arenas</strong><span>{arenas.length} maps</span>
        </button>
      </div>
      {clip ? <ClipPlayer key={clip.id} clip={clip} /> : <Arenas />}
      <noscript>
        <a className="text-link" href={publicPath("/kinetic-overcharge/battle.mp4")}>Watch King of the Hill</a>
      </noscript>
    </div>
  );
}
