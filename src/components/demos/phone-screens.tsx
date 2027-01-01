"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { publicPath } from "@/lib/public-path";
import "./screenshots.css";
import "./phone-screens.css";

type PhoneScreen = { name: string; file: `/${string}`; alt: string };

export function PhoneScreens({ title, screens, width, height, initial = 0 }: {
  title: string;
  screens: readonly PhoneScreen[];
  width: number;
  height: number;
  initial?: number;
}) {
  const [selected, select] = useState(initial);
  return (
    <div className="phone-screens" role="group" aria-label={title}>
      <div className="capture-options" role="group" aria-label="Choose a phone screen">
        {screens.map(({ name }, i) => (
          <button key={name} type="button" aria-pressed={selected === i} onClick={() => select(i)}>
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      {screens.map(({ name, file, alt }, i) => (
        <figure key={file} data-selected={selected === i}>
          <a href={publicPath(file)} aria-label={`View ${name} screenshot at full size`} target="_blank" rel="noopener noreferrer">
            <Image src={publicPath(file)} width={width} height={height} alt={alt} unoptimized />
            <span className="text-link"><span>{name}</span><span>Full size</span><Maximize2 size={13} /></span>
          </a>
        </figure>
      ))}
    </div>
  );
}
