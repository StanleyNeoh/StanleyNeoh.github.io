import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Maximize2 } from "lucide-react";
import { publicPath } from "@/lib/public-path";
import "./screenshots.css";

type Capture = {
  path: `/${string}`;
  width: number;
  height: number;
  label: string;
  detail?: string;
  alt: string;
  caption: ReactNode;
};

export function Screenshots({ name, captures, initial = 0 }: {
  name: string;
  captures: Capture[];
  initial?: number;
}) {
  const [selected, select] = useState(initial);
  const capture = captures[selected];
  const src = publicPath(capture.path);
  return (
    <figure className="screenshots" aria-label={name}>
      <div className="capture-options" role="group" aria-label="Choose a screenshot">
        {captures.map(({ label, detail }, i) => (
          <button key={label} type="button" aria-pressed={selected === i} onClick={() => select(i)}>
            <strong>{label}</strong>
            {detail && <span>{detail}</span>}
          </button>
        ))}
      </div>
      <a className="capture-screen" href={src} target="_blank" rel="noopener noreferrer" aria-label="View full-size screenshot">
        <Image src={src} width={capture.width} height={capture.height} alt={capture.alt} unoptimized loading="eager"
          style={{ aspectRatio: captures[initial].width / captures[initial].height }} />
      </a>
      <figcaption className="flex items-start justify-between">
        <span aria-live="polite">{capture.caption}</span>
        <a className="text-link" href={src} target="_blank" rel="noopener noreferrer">
          Full size <Maximize2 size={13} />
        </a>
      </figcaption>
      <noscript>
        {captures.map(({ path, label }, i) => i !== initial && (
          <a key={path} className="text-link" href={publicPath(path)}>View {label.toLowerCase()}</a>
        ))}
      </noscript>
    </figure>
  );
}
