import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, MessageCircle } from "lucide-react";
import { Demo } from "./demo";
import "./drawbridge.css";

const notes = [
  {
    label: "Score",
    question: "Why is a wildcard worth zero?",
    passage: "Equal letters give a squared difference of zero, and a wildcard gives a weight of zero.",
    anchor: "why-zero-means-a-match",
  },
  {
    label: "Reversal",
    question: "Why reverse the text?",
    passage: <>When we multiply, the coefficient of x<sup>k</sup> collects all pairs whose indices add up to k.</>,
    anchor: "two-convolutions",
  },
  {
    label: "Padding",
    question: "Why do we need 16 points?",
    passage: "I pad both lists with zeros to the next power of two that fits. For our lengths 3 and 11, that’s 16.",
    anchor: "why-pad-with-zeros",
  },
];

export function Drawbridge() {
  const [selected, select] = useState(1);
  const note = notes[selected];

  return (
    <Demo title="Linked notes" badge="Sample Forest" reset={() => select(1)}>
      <div className="forest flex flex-col">
        <div className="forest-root flex items-center justify-center">
          <FileText size={16} /> DFT String.md
        </div>
        <svg aria-hidden="true" className="forest-branches" viewBox="0 0 300 46" preserveAspectRatio="none">
          {["M150 0 V9 Q150 23 136 23 H64 Q50 23 50 37 V46", "M150 0 V46",
            "M150 0 V9 Q150 23 164 23 H236 Q250 23 250 37 V46"].map((d, i) => (
            <path key={i} d={d} stroke={selected === i ? "#89b0ff" : "#3c4961"} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
          ))}
        </svg>
        <div className="forest-notes grid grid-cols-3" aria-label="Linked questions" role="group">
          {notes.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={selected === i} onClick={() => select(i)}>
              <MessageCircle size={14} /> {label}
            </button>
          ))}
        </div>
        <div className="forest-note" aria-live="polite">
          <p>{note.question}</p>
          <blockquote>{note.passage}</blockquote>
        </div>
        <Link href={`/writeups/dft-string/#${note.anchor}`} prefetch={false} className="flex items-center">
          Jump to passage <ArrowUpRight size={15} />
        </Link>
      </div>
    </Demo>
  );
}
