"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Alignment } from "../writeups/dft/alignment";

const letters = Array.from("ABRACADABRA");
const query = Array.from("A?A");
const positions = letters.length - query.length + 1;

export function MatchingNote() {
  const [offset, setOffset] = useState(3);
  const matches = query.every((letter, i) => letter === "?" || letters[offset + i] === letter);

  return (
    <section className="matching-note" aria-labelledby="question">
      <div className="note-heading flex items-center justify-between">
        <h2 id="question">Where does A?A match?</h2>
        <div className="note-controls flex items-center">
          <button
            type="button" className="icon-button" aria-label="Previous offset"
            onClick={() => setOffset((offset + positions - 1) % positions)}
          >
            <ArrowLeft size={18} strokeWidth={1.6} />
          </button>
          <button
            type="button" className="icon-button" aria-label="Next offset"
            onClick={() => setOffset((offset + 1) % positions)}
          >
            <ArrowRight size={18} strokeWidth={1.6} />
          </button>
        </div>
      </div>
      <p className="note-guide">Slide the pattern along the text. A question mark fits any one letter.</p>
      <Alignment letters={letters} query={query} offset={offset} onOffset={setOffset} />
      <div className="note-end flex items-center justify-between">
        <p role="status">{matches ? "Match" : "No match"} at offset {offset}</p>
        <Link href="/writeups/dft-string/" className="text-link" prefetch={false}>
          Read the maths <ArrowRight size={16} strokeWidth={1.8} />
        </Link>
      </div>
    </section>
  );
}
