"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { wildcardSearch } from "./search";
import "./lab.css";

export const sampleText = "ABRACADABRA";
export const samplePattern = "A?A";
export const inputLimit = 1024;
const sample = wildcardSearch(sampleText, samplePattern)!;

function useLabState() {
  const [text, setText] = useState(sampleText);
  const [pattern, setPattern] = useState(samplePattern);
  const [selection, selectOffset] = useState<number | null>(null);
  const [bin, setBin] = useState(2);
  const [product, setProduct] = useState<"first" | "second">("first");
  const [revision, restart] = useState(0);
  const [previousLetters, remember] = useState<Record<number, string>>({});
  const result = useMemo(() => wildcardSearch(text, pattern), [text, pattern]);
  const trace = result ?? sample;
  const offset = selection ?? trace.matches[0] ?? 0;
  const k = trace.letters.length - 1 - offset;

  function edit(nextText: string, nextPattern: string) {
    remember({});
    setText(Array.from(nextText).slice(0, inputLimit).join(""));
    setPattern(Array.from(nextPattern).slice(0, inputLimit).join(""));
    selectOffset(null);
  }

  function canToggle(i: number) {
    return result !== null && (trace.query[i] !== "?" || (previousLetters[i] ?? trace.letters[offset + i]) !== "?");
  }

  function toggleWildcard(i: number) {
    if (!canToggle(i)) return;
    const letters = [...trace.query];
    if (letters[i] === "?") {
      letters[i] = previousLetters[i] ?? trace.letters[offset + i];
    } else {
      remember({ ...previousLetters, [i]: letters[i] });
      letters[i] = "?";
    }
    setPattern(letters.join(""));
    selectOffset(offset);
  }

  function reset() {
    edit(sampleText, samplePattern);
    setBin(2);
    setProduct("first");
    restart((id) => id + 1);
  }

  return {
    text, pattern, trace, valid: result !== null, edit, reset, revision, canToggle, toggleWildcard,
    offset, selectOffset, k, bin: Math.min(bin, trace.size - 1), setBin, product, setProduct,
  };
}

const Lab = createContext<ReturnType<typeof useLabState> | null>(null);

export function DftLab({ children }: { children: ReactNode }) {
  const state = useLabState();
  return <Lab key={state.revision} value={state}>{children}</Lab>;
}

export function useDft() {
  const state = useContext(Lab);
  if (!state) throw new Error("DFT diagrams need demo: search in the write-up front matter.");
  return state;
}
