"use client";

import { useState } from "react";
import { OffsetRange, ProductChoice, Range } from "./controls";
import { useDft } from "./lab";
import "./coefficients.css";

function symbol(letter: string) {
  if (letter === " ") return "␣";
  if (letter === "\n") return "↵";
  return letter;
}

export function Pairing({ convolution = false }: { convolution?: boolean }) {
  const { trace, offset, k, product, canToggle, toggleWildcard } = useDft();
  const [index, setIndex] = useState(0);
  const { query, p, letters, reversed, scores } = trace;
  const count = query.length;
  const i = Math.min(index, count - 1);
  const first = product === "first";
  const name = first ? "A" : "B";
  const text = reversed[k - i];
  const left = first ? p[i] : p[i] ** 2;
  const right = first ? text ** 2 : text;
  const score = p[i] * (text - p[i]) ** 2;
  const from = Math.max(0, Math.min(i - 2, count - 5));
  const indices = Array.from({ length: Math.min(count, 5) }, (_, j) => j + from);
  const heading = convolution ? "Pair the coefficients" : "Letter by letter";

  return (
    <figure className="lab pairing" aria-label={heading}>
      <div className="lab-head">
        <h3>{heading}</h3>
        {convolution ? <ProductChoice /> : (
          <div className="lab-controls">
            <button type="button" disabled={!canToggle(i)} onClick={() => toggleWildcard(i)}>
              {p[i] === 0 ? "Replace ?" : "Make wildcard"}
            </button>
          </div>
        )}
      </div>
      <OffsetRange name={convolution ? "Convolution offset" : "Scoring offset"} />
      <div className="coefficient-grid flex">
        <div className="grid-key grid">
          <span>Index</span>
          <span>{convolution ? (first ? "P" : "P²") : "Text"}</span>
          <span>{convolution ? (first ? "R²" : "R") : "Pattern"}</span>
          <span>{convolution ? "Product" : "Score"}</span>
        </div>
        {indices.map((j) => {
          const t = reversed[k - j];
          const term = p[j] * (t - p[j]) ** 2;
          return (
            <button
              type="button" key={j} className="grid font-mono" aria-pressed={i === j}
              aria-label={`Inspect ${convolution ? "coefficient" : "letter"} ${j}`} onClick={() => setIndex(j)}
            >
              <span>{j}</span>
              <span>{convolution ? (first ? p[j] : p[j] ** 2) : symbol(letters[offset + j])}</span>
              <span>{convolution ? (first ? t ** 2 : t) : symbol(query[j])}</span>
              <span data-wrong={!convolution && term !== 0 || undefined}>
                {convolution ? (first ? p[j] * t ** 2 : p[j] ** 2 * t) : term}
              </span>
            </button>
          );
        })}
      </div>
      {count > 5 && <Range label="Index" name={`${heading} index`} value={i} setValue={setIndex} max={count - 1} />}
      {convolution ? (
        <>
          <output className="lab-formula">
            i = {i}, k − i = {k - i}<br />
            {left} × {right} = <b>{left * right}</b>
          </output>
          <figcaption>
            The indices add to {k}. Summing all {count} {count === 1 ? "product" : "products"} gives{" "}
            <strong>{name}[{k}] = {trace[product].values[k]}</strong>. Switch between A and B to move the square.
          </figcaption>
        </>
      ) : (
        <>
          <output className="lab-formula">
            {symbol(letters[offset + i])} → {text} &nbsp; {symbol(query[i])} → {p[i]}<br />
            {p[i]} × ({text} − {p[i]})² = <b>{score}</b>
          </output>
          <figcaption>
            Select a column to see its contribution. The window at offset {offset} scores{" "}
            <strong>{scores[offset]}</strong>. {scores[offset] === 0 ? "Every term vanishes." : "At least one letter differs."}
          </figcaption>
        </>
      )}
    </figure>
  );
}

export function Convolution() {
  return <Pairing convolution />;
}

export function Padding() {
  const { trace, product } = useDft();
  const [length, choose] = useState<number | null>(null);
  const { size, p, letters } = trace;
  const needed = p.length + letters.length - 1;
  const n = Math.min(length ?? size, size);
  const overlap = Math.max(needed - n, 0);
  const width = (x: number) => `${(100 * x) / size}%`;
  const values = trace[product].values;
  let wrapped = 0;
  for (let k = 0; k < needed; k += n) wrapped += values[k];

  return (
    <figure className="lab padding-lab" aria-label="Zero padding">
      <div className="lab-head">
        <h3>Room for the product</h3>
        <div className="lab-controls">
          <button type="button" onClick={() => choose(Math.max(1, size / 2))} disabled={size === 1}>Half length</button>
          <button type="button" onClick={() => choose(null)}>Pad to {size}</button>
        </div>
      </div>
      <div className="padding-track" aria-hidden="true">
        <div className="coefficients" style={{ width: width(needed) }} />
        {overlap > 0 && <div className="wrapped" style={{ left: width(n), width: width(overlap) }} />}
        <div className="cutoff" style={{ left: width(n) }} />
      </div>
      <Range label="Samples" name="Transform length" min={1} value={n} max={size} setValue={choose} />
      <output className="lab-formula">
        {p.length} + {letters.length} − 1 = <b>{needed}</b> coefficients
      </output>
      <figcaption>
        {overlap > 0 ? (
          <>
            {overlap} {overlap === 1 ? "coefficient wraps" : "coefficients wrap"} around.
            At index 0, terms at multiples of {n} fold into the sum. The result is {wrapped}
            {wrapped === values[0] ? " because the extra terms here are zero." : ` instead of ${values[0]}.`}
          </>
        ) : (
          <>
            All coefficients fit. {n === size
              ? `The radix-2 FFT uses ${size} ${size === 1 ? "sample" : "samples"}, leaving ${n - needed} unused.${
                size === 1 ? "" : " Try half the length to see the overlap."}`
              : `This length is sufficient. Rounding up to ${size} allows a radix-2 FFT.`}
          </>
        )}
      </figcaption>
    </figure>
  );
}

export function CombinedScore() {
  const { trace, offset, selectOffset, k } = useDft();
  const { first, second, constant, scores, matches, letters, query } = trace;
  const next = matches.find((value) => value > offset) ?? matches[0];
  return (
    <figure className="lab combined" aria-label="Final score">
      <div className="lab-head">
        <h3>Combine the coefficients</h3>
        <div className="lab-controls">
          <button type="button" disabled={next === undefined || next === offset} onClick={() => selectOffset(next)}>
            Next match
          </button>
        </div>
      </div>
      <OffsetRange name="Final offset" />
      <output className="lab-formula">
        A[{k}] − 2B[{k}] + C<br />
        {first.values[k]} − 2 × {second.values[k]} + {constant} = <b>{scores[offset]}</b>
      </output>
      <figcaption>
        <strong>{scores[offset] === 0 ? "Match" : "Mismatch"}</strong> at offset {offset}.{" "}
        The window is <code dir="auto">{letters.slice(offset, offset + query.length).join("")}</code>
        {" "}and the pattern is <code dir="auto">{query.join("")}</code>.
      </figcaption>
    </figure>
  );
}
