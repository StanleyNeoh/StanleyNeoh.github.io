"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import "./alignment.css";

type Props = {
  letters: string[];
  query: string[];
  offset: number;
  onOffset: (offset: number) => void;
  onToggle?: (index: number) => void;
  canToggle?: (index: number) => boolean;
};

function visible(letter: string) {
  if (letter === " ") return "␣";
  if (letter === "\n") return "↵";
  if (letter === "\t") return "⇥";
  return letter;
}

export function Alignment({ letters, query, offset, onOffset, onToggle, canToggle }: Props) {
  const region = useRef<HTMLDivElement>(null);
  const [tabStop, setTabStop] = useState(0);
  const reduced = useReducedMotion();
  const last = letters.length - query.length;
  const start = `${(100 * offset) / letters.length}%`;
  const width = `${(100 * query.length) / letters.length}%`;

  useEffect(() => {
    const el = region.current;
    if (!el || el.clientWidth >= el.scrollWidth) return;
    const cell = el.scrollWidth / letters.length;
    const windowWidth = Math.min(el.clientWidth, query.length * cell);
    el.scrollLeft = offset * cell - (el.clientWidth - windowWidth) / 2;
  }, [offset, letters.length, query.length]);

  return (
    <div className="alignment">
      <div ref={region} className="alignment-scroll">
        <div className="alignment-track font-mono relative">
          <motion.div
            className="alignment-marker absolute"
            initial={false}
            animate={{ left: start }}
            transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
            style={{ width }}
            aria-hidden="true"
          />
          <div className="alignment-text relative flex" aria-hidden="true">
            {letters.map((letter, i) => (
              <span key={i} data-in-window={(i >= offset && i < offset + query.length) || undefined}>
                {visible(letter)}
              </span>
            ))}
          </div>
          <input
            className="alignment-slider absolute"
            type="range"
            aria-label="Pattern position"
            aria-valuetext={`Offset ${offset}, ${letters.slice(offset, offset + query.length).join("")}`}
            min={0}
            max={last}
            value={offset}
            disabled={!last}
            onChange={(event) => onOffset(event.target.valueAsNumber)}
            style={{ width: `calc(${(100 * last) / letters.length}% + 16px)` }}
          />
          <motion.div
            className="alignment-query relative flex"
            role={onToggle ? "toolbar" : undefined}
            aria-label={onToggle ? "Pattern tiles. Use arrow keys to move and Space to toggle a wildcard." : undefined}
            initial={false}
            animate={{ left: start }}
            transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
            style={{ width }}
          >
            {query.map((letter, i) => {
              const wildcard = letter === "?";
              const equal = letters[offset + i] === letter;
              const editable = canToggle?.(i) ?? true;
              return onToggle ? (
                <button
                  key={i}
                  type="button"
                  tabIndex={i === Math.min(query.length - 1, tabStop) ? 0 : -1}
                  onFocus={() => setTabStop(i)}
                  onKeyDown={(event) => {
                    const target = event.currentTarget;
                    const next = {
                      ArrowLeft: target.previousElementSibling,
                      ArrowRight: target.nextElementSibling,
                      Home: target.parentElement?.firstElementChild,
                      End: target.parentElement?.lastElementChild,
                    }[event.key];
                    if (next instanceof HTMLButtonElement) {
                      event.preventDefault();
                      next.focus();
                    }
                  }}
                  aria-label={`Pattern position ${i + 1}, ${wildcard ? "wildcard" : visible(letter)}`}
                  aria-pressed={wildcard}
                  aria-disabled={!editable || undefined}
                  data-state={wildcard ? "wildcard" : equal ? "equal" : "mismatch"}
                  onClick={() => { if (editable) onToggle(i); }}
                  title={!editable ? "Type a replacement in the pattern field" : wildcard ? "Replace wildcard" : "Make a wildcard"}
                >
                  {visible(letter)}
                </button>
              ) : <span key={i}>{letter}</span>;
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
