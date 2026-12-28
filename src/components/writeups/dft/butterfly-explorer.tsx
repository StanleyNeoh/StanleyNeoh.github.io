"use client";

import { useMemo, useState } from "react";
import { Butterfly } from "./butterfly";
import { Range } from "./controls";
import { useDft } from "./lab";
import { fftStages } from "./search";
import { complex } from "./transform";

export function ButterflyExplorer() {
  const { trace } = useDft();
  const { size, p } = trace;
  const data = useMemo(() => fftStages(p, size), [p, size]);
  const [chosenInput, setInput] = useState(0);
  const [chosenStage, setStage] = useState<number | null>(null);
  if (size === 1) {
    return <p>A one-point FFT returns its only coefficient, {p[0]}. No butterfly stages are needed.</p>;
  }

  const input = Math.min(chosenInput, size - 1);
  const stage = Math.min(chosenStage ?? data.length - 1, data.length - 1);
  const step = 2 ** (stage - 1);
  const a = input & ~step;
  const b = a + step;
  const before = data[stage - 1];
  const after = data[stage];
  const u = complex(before.re[a], before.im[a]);
  const rotated = complex(after.re[a] - before.re[a], after.im[a] - before.im[a]);

  // For large transforms show the four stages ending at the selection.
  // Their disjoint 16-row subnetworks are strided by the earlier stages.
  const skipped = Math.max(0, stage - 4);
  const stride = 2 ** skipped;
  const rows = Math.min(size, 16);
  const row = Math.floor(input / stride) % rows;

  return (
    <figure className="lab butterfly-explorer" aria-label="FFT butterflies">
      <div className="lab-head">
        <h3>Inside the {size}-point FFT</h3>
        <span>{2 ** stage} affected values</span>
      </div>
      <div className="butterfly-plot relative">
        <Butterfly input={row} stageCount={stage - skipped} size={rows} />
        <input
          type="range" min={0} max={rows - 1} value={row}
          onChange={(event) => setInput(input + stride * (event.target.valueAsNumber - row))}
          aria-label="FFT input row" aria-orientation="vertical"
        />
      </div>
      {size > rows && <Range label="Input" name="Global FFT input" value={input} setValue={setInput} max={size - 1} />}
      <Range label="Stage" name="FFT stage" value={stage} setValue={setStage} min={1} max={data.length - 1} playUntil={data.length - 1} />
      <output className="lab-formula">
        {u} + ({rotated}) = <b>{complex(after.re[a], after.im[a])}</b><br />
        {u} − ({rotated}) = <b>{complex(after.re[b], after.im[b])}</b>
      </output>
      <figcaption>
        Drag the ring to trace a row of the reordered pattern. At stage {stage}, rows {a} and {b} form a pair.
        Rotate the second value by {Number((180 * (a % step) / step).toFixed(2))}°, then add and subtract it from the first.
        {size > 16 && ` The plot shows one group of 16 rows starting at stage ${skipped}.`}
      </figcaption>
    </figure>
  );
}
