import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SearchTrace } from "./search";

type Spectrum = SearchTrace["first"]["left"];

function complex({ re, im }: Spectrum, i: number) {
  const real = Number(re[i].toFixed(2));
  const imag = Number(im[i].toFixed(2));
  return imag === 0 ? String(real) : `${real} ${imag < 0 ? "−" : "+"} ${Math.abs(imag)}i`;
}

const pageSize = 8;

export function TraceTable({ trace }: { trace: SearchTrace }) {
  const [stage, setStage] = useState("inputs");
  const [start, setStart] = useState(0);
  const { size, letters, query, reversed, p, first, second, scores, constant } = trace;
  const count = stage === "scores" ? scores.length : size;
  const end = Math.min(start + pageSize, count);
  const indices = Array.from({ length: end - start }, (_, i) => start + i);
  const headers = {
    inputs: ["i", "Text", "Rev.", "R", "R²", "Pattern", "P", "P²", "P³"],
    first: ["k", "DFT(P)", "DFT(R²)", "Product", "A[k]"],
    second: ["k", "DFT(P²)", "DFT(R)", "Product", "B[k]"],
    scores: ["Offset", "k", "A[k]", "B[k]", "C", "Score"],
  };
  const captions = {
    inputs: "R is the reversed text. P is the pattern. Both arrays are padded with zeros.",
    first: "The inverse FFT of the product gives A. Complex values are rounded for display.",
    second: "The inverse FFT of the product gives B. Complex values are rounded for display.",
    scores: "For each full window, k = n − 1 − offset. The score is A[k] − 2B[k] + C.",
  };
  const current = stage as keyof typeof headers;

  function row(i: number) {
    if (stage === "inputs") {
      const r = reversed[i] ?? 0;
      const q = p[i] ?? 0;
      return [i, letters[i], letters[letters.length - 1 - i], r, r * r, query[i], q, q * q, q ** 3];
    }
    if (stage === "scores") {
      const k = letters.length - 1 - i;
      return [i, k, first.values[k], second.values[k], constant, scores[i]];
    }
    const data = stage === "first" ? first : second;
    return [i, complex(data.left, i), complex(data.right, i), complex(data.product, i), data.values[i]];
  }

  return (
    <div className="trace-body">
      <select
        aria-label="Calculation step"
        value={stage}
        onChange={(event) => {
          setStage(event.target.value);
          setStart(0);
        }}
      >
        <option value="inputs">1. Encode and pad</option>
        <option value="first">2. First convolution</option>
        <option value="second">3. Second convolution</option>
        <option value="scores">4. Combine the scores</option>
      </select>
      <p>{captions[current]}</p>
      <div className="trace-scroll" tabIndex={0} role="region" aria-label="Calculation data">
        <table className="font-mono" aria-label="FFT calculation">
          <thead>
            <tr>{headers[current].map((label) => <th scope="col" key={label}>{label}</th>)}</tr>
          </thead>
          <tbody>
            {indices.map((i) => (
              <tr key={i} data-match={(stage === "scores" && scores[i] === 0) || undefined}>
                {row(i).map((value, j) => <td key={j}>{value === " " ? "␣" : (value ?? "·")}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="trace-pages flex items-center justify-between">
        <button type="button" className="icon-button" aria-label="Previous rows" disabled={start === 0}
          onClick={() => setStart(start - pageSize)}>
          <ChevronLeft size={17} />
        </button>
        <span aria-live="polite">Rows {start + 1}–{end} of {count}</span>
        <button type="button" className="icon-button" aria-label="Next rows" disabled={end === count}
          onClick={() => setStart(end)}>
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
