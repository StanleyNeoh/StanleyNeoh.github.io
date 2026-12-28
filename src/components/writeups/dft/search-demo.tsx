"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { Alignment } from "./alignment";
import { inputLimit, useDft } from "./lab";
import { TraceTable } from "./trace-table";
import "./search-demo.css";

function ScorePlot({ select }: { select: (i: number) => void }) {
  const { trace, offset } = useDft();
  const { scores, query, letters } = trace;
  const maximum = Math.max(1, ...scores);
  const windowText = letters.slice(offset, offset + query.length).join("");
  const step = Math.max(1, Math.ceil(scores.length / 9));

  return (
    <>
      <div className="score-plot relative">
        <div aria-hidden="true" className="score-columns flex">
          {scores.map((score, i) => (
            <div
              key={i}
              className="score-column relative flex items-end justify-center"
              data-zero={score === 0 || undefined}
              data-selected={i === offset || undefined}
            >
              <span className="score-bar" style={{ height: `${(score / maximum) * 90}%` }} />
              {i % step === 0 && <span className="score-label font-mono">{i}</span>}
            </div>
          ))}
        </div>
        <input
          type="range"
          aria-label="Text offset"
          aria-valuetext={`Offset ${offset}, ${windowText}, score ${scores[offset]}`}
          min={0}
          max={scores.length - 1}
          disabled={scores.length === 1}
          value={offset}
          onChange={(event) => select(event.target.valueAsNumber)}
          style={{ width: `calc(${100 - 100 / scores.length}% + 16px)` }}
        />
      </div>
      <div className="score-controls flex items-center">
        <button type="button" className="icon-button" aria-label="Previous offset"
          disabled={!offset} onClick={() => select(offset - 1)}>
          <ChevronLeft size={18} />
        </button>
        <div className="score-readout flex items-center justify-center" aria-live="polite">
          <span>Offset {offset}</span>
          <code dir="auto" data-match={scores[offset] === 0 || undefined} title={windowText}>{windowText}</code>
          <span>Score {scores[offset]}</span>
        </div>
        <button type="button" className="icon-button" aria-label="Next offset"
          disabled={offset === scores.length - 1} onClick={() => select(offset + 1)}>
          <ChevronRight size={18} />
        </button>
      </div>
    </>
  );
}

export function SearchDemo() {
  const {
    text, pattern, edit, valid, reset, trace, canToggle, toggleWildcard, offset, selectOffset,
  } = useDft();
  const [showMath, setShowMath] = useState(false);
  const [playing, play] = useState(false);
  const { scores, matches, letters, query } = trace;
  const last = scores.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      selectOffset(Math.min(offset + 1, last));
      if (offset + 1 >= last) play(false);
    }, Math.min(760, Math.max(120, 15000 / scores.length)));
    return () => clearTimeout(timer);
  }, [playing, offset, last, scores.length, selectOffset]);

  function select(i: number) {
    play(false);
    selectOffset(i);
  }

  return (
    <section className="search-demo" aria-labelledby="demo-title">
      <div className="search-title flex items-center justify-between">
        <h2 id="demo-title">Wildcard search</h2>
        <button
          className="inline-flex items-center"
          type="button"
          onClick={() => { play(false); reset(); setShowMath(false); }}
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      <div className="search-inputs grid">
        <label>
          Text
          <textarea
            className="font-mono" rows={1} value={text}
            onChange={(event) => { play(false); edit(event.target.value, pattern); }}
            spellCheck={false} autoCapitalize="off"
          />
        </label>
        <label>
          Pattern
          <textarea
            className="font-mono" rows={1} value={pattern}
            onChange={(event) => { play(false); edit(text, event.target.value); }}
            spellCheck={false} autoCapitalize="off"
          />
        </label>
      </div>
      {(Array.from(text).length === inputLimit || Array.from(pattern).length === inputLimit) && (
        <p className="match-count">Each field accepts up to {inputLimit} characters.</p>
      )}
      {valid ? (
        <>
          <div className="search-summary flex items-center justify-between">
            <p role="status" className="match-count">
              <strong>{matches.length} {matches.length === 1 ? "match" : "matches"}</strong>
              {matches.length > 0 && (
                <> at {matches.length === 1 ? "offset" : "offsets"} {matches.slice(0, 5).map((i, j) => (
                  <button
                    key={i} type="button" aria-label={`Jump to match at offset ${i}`}
                    aria-pressed={i === offset} onClick={() => select(i)}
                  >
                    {i}{j < Math.min(matches.length, 5) - 1 ? "," : ""}
                  </button>
                ))}
                  {matches.length > 5 && ` and ${matches.length - 5} more`}
                </>
              )}
            </p>
            <button
              type="button" className="scan inline-flex items-center"
              disabled={last === 0}
              onClick={() => {
                if (!playing && offset === last) selectOffset(0);
                play(!playing);
              }}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              {playing ? "Pause" : "Scan"}
            </button>
          </div>
          <Alignment
            letters={letters} query={query} offset={offset} onOffset={select}
            canToggle={canToggle}
            onToggle={(i) => { play(false); toggleWildcard(i); }}
          />
          <p className="search-hint">Tap a pattern tile to toggle a wildcard. Drag across the scores to move the window.</p>
          <ScorePlot select={select} />
          <details className="trace" open={showMath} onToggle={(event) => setShowMath(event.currentTarget.open)}>
            <summary className="flex items-center">
              Inspect the calculation
              <span className="font-mono">{trace.size}-point FFT</span>
              <ChevronDown size={16} />
            </summary>
            {showMath && <TraceTable key={JSON.stringify([text, pattern])} trace={trace} />}
          </details>
        </>
      ) : (
        <p role="status" className="match-count">
          {!text || !pattern
            ? "Enter both text and a pattern to see the scores."
            : "The pattern is longer than the text. No complete window fits."}
          {" "}The diagrams below use the sample until a full window fits.
        </p>
      )}
    </section>
  );
}
