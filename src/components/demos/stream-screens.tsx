import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { publicPath } from "@/lib/public-path";
import "./screenshots.css";
import "./stream-screens.css";

const screens = [
  {
    name: "Streams",
    file: "/stream-to-print/streams.png",
    alt: "The Streams tab invites the seller to sign in with Facebook to manage live streams and print matching comments.",
  },
  {
    name: "Printer",
    file: "/stream-to-print/printer.png",
    alt: "The Printer tab shows scanning for a Phomemo M110, 30 × 20 mm stickers, a label preview, test printing and print filters.",
  },
] as const;

export function StreamScreens() {
  const [selected, select] = useState("Printer");
  return (
    <div className="stream-screens" role="group" aria-label="StreamToPrint on iPhone">
      <div className="capture-options" role="group" aria-label="Choose an iPhone screen">
        {screens.map(({ name }) => (
          <button key={name} type="button" aria-pressed={selected === name} onClick={() => select(name)}>
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      {screens.map(({ name, file, alt }) => (
        <figure key={file} data-selected={selected === name}>
          <a href={publicPath(file)} aria-label={`View ${name} screenshot at full size`} target="_blank" rel="noopener noreferrer">
            <Image src={publicPath(file)} width={921} height={2000} alt={alt} unoptimized loading="eager" />
            <span className="text-link"><span>{name}</span><span>Full size</span><Maximize2 size={13} /></span>
          </a>
        </figure>
      ))}
    </div>
  );
}
