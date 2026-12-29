"use client";

import { useState } from "react";

// docs/results.csv at ebd693b. Mean seconds for par_naive_many_calls and par_naive.
const times = {
  A100: [
    ["seql_tiny", 4.33217, 0.698648],
    ["seql_small", 7.092217, 2.64931],
    ["seql_big", 110.293333, 112.167667],
  ],
  H100: [
    ["seql_tiny", 4.173947, 0.676225],
    ["seql_small", 4.736327, 1.199763],
    ["seql_big", 21.607763, 27.849067],
  ],
} as const;

export function TransferTimings() {
  const [gpu, select] = useState<keyof typeof times>("A100");
  return (
    <figure className="story-figure transfer-times" aria-label="Cu-Dna benchmark runtimes">
      <div className="timing-heading">
        <strong>Average runtime</strong>
        <div className="figure-switch" role="group" aria-label="GPU partition">
          {(["A100", "H100"] as const).map((name) => (
            <button type="button" key={name} onClick={() => select(name)} aria-pressed={name === gpu}>{name}</button>
          ))}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {times[gpu].map(([workload, separate, batch]) => (
          <div className="timing-pair" key={workload}>
            <code>{workload}</code>
            {[separate, batch].map((seconds, i) => (
              <div className="timing-row" key={i}>
                <span>{i === 0 ? "Separate" : "Batched"}</span>
                <span className="timing-track" aria-hidden="true">
                  <span style={{ width: `${seconds / Math.max(separate, batch) * 100}%` }} />
                </span>
                <span>{seconds.toFixed(2)} s</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <figcaption>
        Three runs per implementation on the {gpu} partition, using synchronous copies.
        Each pair starts at zero and uses its own scale. Shorter is faster.
        {gpu === "H100" && " The three separate-copy runs for seql_big varied from 9.92 to 27.48 seconds."}
      </figcaption>
    </figure>
  );
}
