import { Demo } from "./demo";
import { useState } from "react";

// Short synthetic strings keep the example self-contained and reproducible.
const rows = [
  "AGTCAACGTGCCACGGAGTAAGTG",
  "CGTAACCATGAGTACTGATGGTTT",
  "TTGGTTCGTAAAGGTGATGCACTC",
  "CGAGTGTCATGAAGTATAGGTCAT",
  "GAGCTTGAAAGTCCGTACGTGAAT",
  "GAATGTGCTTAAGCATAGCCACTC",
  "TCCCATGTACTAATTAAAGTGGAC",
  "AACGTACTATTCACGCAACAAGAT",
];
const motif = "ACGT";

function scan(row: string, pattern: string) {
  const matches = new Set<number>();
  let count = 0;
  for (let index = 0; index <= row.length - pattern.length; index++) {
    const match = [...pattern].every((char, i) => char === "?" || char === row[index + i]);
    if (!match) continue;
    count++;
    for (let i = 0; i < pattern.length; i++) matches.add(index + i);
  }
  return { matches, count };
}

export function Pattern() {
  const [pattern, setPattern] = useState("A?GT");
  const results = rows.map((row) => scan(row, pattern));
  const matchCount = results.reduce((sum, result) => sum + result.count, 0);
  return (
    <Demo title="Wildcard matching" badge="Sample data" reset={() => setPattern("A?GT")}>
      <div className="sequence-rows demo-visual grid font-mono" aria-hidden="true">
        {rows.map((row, i) => (
          <div key={i} className="sequence-row flex items-center justify-between">
            {[...row].map((char, j) => (
              <span key={j} className={results[i].matches.has(j) ? "matched" : ""}>
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>
      <p role="status" className="demo-note">
        {matchCount} {matchCount === 1 ? "match" : "matches"}. Tap a letter to toggle a wildcard.
      </p>
      <div className="demo-actions grid grid-cols-4 gap-2 font-mono">
        {[...pattern].map((char, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${char}, toggle wildcard for ${motif[i]} at position ${i + 1}`}
            aria-pressed={char === "?"}
            onClick={() =>
              setPattern(pattern.slice(0, i) + (char === "?" ? motif[i] : "?") + pattern.slice(i + 1))
            }
          >
            {char}
          </button>
        ))}
      </div>
    </Demo>
  );
}
