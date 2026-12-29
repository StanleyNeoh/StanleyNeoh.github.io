import Image from "next/image";
import { publicPath } from "@/lib/public-path";
import type { Writeup } from "@/lib/writeups/catalog";

export function ProjectPreview({ info }: { info: Writeup }) {
  const src = info.icon ?? info.cover;
  if (!src) return null;

  return (
    <Image className={info.icon ? "project-preview project-icon" : "project-preview"}
      src={publicPath(src)} alt="" width={info.icon ? 320 : 480} height={info.icon ? 320 : 300} unoptimized />
  );
}
