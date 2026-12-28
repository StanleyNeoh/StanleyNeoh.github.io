import { useState } from "react";
import { Demo } from "./demo";

// Each row of a CHIP-8 sprite is one byte. DRW toggles lit pixels with XOR.
const glyphs = [
  [0x7e, 0xff, 0xc3, 0xc0, 0xc0, 0xc0, 0xc0, 0xc3, 0xff, 0x7e],
  [0xc3, 0xc3, 0xc3, 0xc3, 0xff, 0xff, 0xc3, 0xc3, 0xc3, 0xc3],
  [0xff, 0xff, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0xff, 0xff],
  [0xfe, 0xff, 0xc3, 0xc3, 0xff, 0xfe, 0xc0, 0xc0, 0xc0, 0xc0],
  [0, 0, 0, 0, 0x7e, 0x7e, 0, 0, 0, 0],
  [0x7e, 0xff, 0xc3, 0xc3, 0x7e, 0x7e, 0xc3, 0xc3, 0xff, 0x7e],
];

function draw(display: number[][], sprite: number) {
  return display.map((rows, i) =>
    i !== sprite ? rows : rows.map((bits, y) => bits ^ glyphs[sprite][y]),
  );
}

export function ChipDisplay() {
  const [display, setDisplay] = useState(glyphs);
  const [active, setActive] = useState(0);
  function reset() {
    setDisplay(glyphs);
    setActive(0);
  }
  return (
    <Demo title="CHIP-8 display" badge="64 × 32" reset={reset}>
      <svg
        className="demo-visual"
        viewBox="0 0 512 256"
        role="img"
        aria-label="Pixel display demonstrating the CHIP-8 XOR drawing instruction"
      >
        <defs>
          <pattern id="pixels" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect x="0.6" y="0.6" width="6.8" height="6.8" fill="#1c2939" />
          </pattern>
        </defs>
        <rect width="512" height="256" fill="url(#pixels)" />
        {display.map((sprite, i) => (
          <g key={i} transform={`translate(${24 + 80 * i} 88)`}>
            {sprite.map((byte, row) => (
              <g key={row} transform={`translate(0 ${row * 8})`}>
                {Array.from(
                  { length: 8 },
                  (_, bit) =>
                    (byte & (128 >> bit)) !== 0 && (
                      <rect
                        key={bit}
                        x={bit * 8 + 0.6}
                        y="0.6"
                        width="6.8"
                        height="6.8"
                        fill={i === active ? "#75efd1" : "#99b7ff"}
                      />
                    ),
                )}
              </g>
            ))}
            {i === active && (
              <rect
                x="-5"
                y="-5"
                width="74"
                height="90"
                stroke="#75efd1"
                strokeWidth="1.6"
                fill="none"
              />
            )}
          </g>
        ))}
      </svg>
      <p role="status" className="demo-note">
        Sprite {active + 1} of 6. XOR will {display[active].some(Boolean) ? "erase" : "restore"} these
        pixels.
      </p>
      <div className="demo-actions grid grid-cols-2 gap-3">
        <button type="button" onClick={() => setDisplay(draw(display, active))}>
          XOR sprite
        </button>
        <button type="button" onClick={() => setActive((active + 1) % glyphs.length)}>
          Next sprite
        </button>
      </div>
    </Demo>
  );
}
