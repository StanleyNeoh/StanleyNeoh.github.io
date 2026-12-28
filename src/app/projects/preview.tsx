import Image from "next/image";
import { publicPath } from "@/lib/public-path";
import type { Writeup } from "@/lib/writeups/catalog";

export function ProjectPreview({ info }: { info: Writeup }) {
  if (info.icon) {
    return (
      <Image className="project-preview project-icon" src={publicPath(info.icon)} alt=""
        width={320} height={320} unoptimized />
    );
  }
  if (info.cover) {
    return (
      <Image className="project-preview" src={publicPath(info.cover)} alt=""
        width={480} height={300} unoptimized />
    );
  }
  if (info.slug !== "drawbridge") return null;
  return (
    <svg
      className="project-preview"
      viewBox="0 0 180 124"
      stroke="currentColor" strokeWidth={1.55} strokeLinecap="round" strokeLinejoin="round"
      fill="none" aria-hidden="true"
    >
      <g transform="rotate(-8 53 65)">
        <path d="M24 22L71 21L84 35L83 108L23 109Z" fill="var(--background)" />
        <path d="M71 22L71 35L83 35M33 41L57 41M33 51L70 50M33 81L68 81M33 90L56 90" />
        <path d="M31 65L76 64" stroke="var(--marker)" strokeWidth="12" strokeLinecap="butt" />
        <path d="M33 66L70 65" />
      </g>
      <path className="ink" d="M81 64C121 76 87 100 131 91" strokeDasharray="3 5" />
      <path className="ink" d="M124 87L132 91L125 96" />
      <g transform="rotate(6 130 41)">
        <path d="M101 21Q100 15 107 15L156 14Q163 14 163 20L164 51Q164 57 158 57L128 58L113 69L115 58L107 58Q101 58 101 52Z" fill="var(--background)" />
        <path d="M113 29H151M113 37H146M113 45H133" className="ink" />
      </g>
      <circle cx="145" cy="90" r="7" stroke="var(--accent)" fill="var(--marker)" />
    </svg>
  );
}
