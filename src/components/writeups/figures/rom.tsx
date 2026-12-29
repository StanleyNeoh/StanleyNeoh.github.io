"use client";

import { useState } from "react";
import "./rom.css";

// The first five instructions and first sprite in tests/2-ibm-logo.ch8.
const program = [
  ["00 E0", "CLS", "Clear the display."],
  ["A2 2A", "LD I, 0x22A", "Point the index register at the first sprite."],
  ["60 0C", "LD V0, 12", "Set the horizontal coordinate to 12."],
  ["61 08", "LD V1, 8", "Set the vertical coordinate to 8."],
  ["D0 1F", "DRW V0, V1, 15", "Read 15 rows from memory and draw the first strip."],
];
const sprite = [0xff, 0, 0xff, 0, 0x3c, 0, 0x3c, 0, 0x3c, 0, 0x3c, 0, 0xff, 0, 0xff];

function address(step: number) {
  return "0x" + (0x200 + 2 * step).toString(16).toUpperCase();
}

export function RomTrace() {
  const [step, select] = useState(4);
  return (
    <figure className="story-figure rom" aria-label="First five instructions in the IBM logo ROM">
      <div className="rom-trace">
        <div role="group" aria-label="Select an instruction">
          {program.map(([bytes, instruction], i) => (
            <button type="button" key={bytes} aria-pressed={i === step} onClick={() => select(i)}>
              <span>{address(i)}</span><span>{bytes}</span><strong>{instruction}</strong>
            </button>
          ))}
        </div>
        <div className="rom-state" aria-live="polite" aria-atomic="true">
          <div>
            <strong>After {address(step)}</strong>
            <p>{program[step][2]}</p>
            <code>Next {address(step + 1)}<br />
              I = {step >= 1 ? "0x22A" : "—"}<br />
              V0 = {step >= 2 ? 12 : "—"} · V1 = {step >= 3 ? 8 : "—"}</code>
          </div>
          <svg viewBox="0 0 8 15" role="img" aria-label={step === 4 ? "The first eight-pixel-wide strip of the logo" : "An empty area of the display"}>
            <rect width="8" height="15" fill="var(--muted)" />
            {step === 4 && sprite.map((byte, y) =>
              Array.from({ length: 8 }, (_, x) => byte & (128 >> x) ? (
                <rect key={y * 8 + x} x={x} y={y} width=".94" height=".94" fill="var(--accent)" />
              ) : null))}
          </svg>
        </div>
      </div>
      <figcaption>
        Select a row to see the state just after it runs. The first column is the address in RAM, followed by the
        two bytes and their assembly instruction. The grid shows just the first 8 × 15 pixels drawn by the ROM.
      </figcaption>
    </figure>
  );
}
