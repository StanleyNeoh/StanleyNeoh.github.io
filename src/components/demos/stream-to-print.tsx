import { useState } from "react";
import "./stream-to-print.css";

const comments = [
  { name: "Mei Tan", text: "A17 x2" },
  { name: "Jon Lim", text: "Is A17 still available?" },
  { name: "Priya", text: "B04 +3" },
];

const filters = [
  { sign: "x", pattern: /^([A-Z][0-9]{2})\s*x\s*([1-9][0-9]?)$/ },
  { sign: "+", pattern: /^([A-Z][0-9]{2})\s*\+\s*([1-9][0-9]?)$/ },
];

export function StreamToPrint() {
  const [selected, select] = useState<number | null>(0);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState(filters[0]);
  const { name, text } = selected === null ? { name: "You", text: draft } : comments[selected];
  const order = filter.pattern.exec(text);
  const alternative = !order && filters.find(({ pattern }) => pattern.test(text));

  return (
    <figure className="label-demo" aria-label="Try the order filter">
      <div className="label-inputs">
        <fieldset>
          <legend>Sample comments</legend>
          {comments.map((comment, i) => (
            <button type="button" key={comment.name} aria-pressed={selected === i} onClick={() => select(i)}>
              <span>{comment.name}</span>
              {comment.text}
            </button>
          ))}
          <label data-active={selected === null}>
            <span>You</span>
            <input
              aria-label="Your comment" placeholder="Try your own" maxLength={48}
              autoComplete="off" spellCheck={false} value={draft}
              onClick={() => select(null)}
              onKeyDown={(event) => { if (event.key === "Enter") select(null); }}
              onChange={(event) => { select(null); setDraft(event.target.value); }}
            />
          </label>
        </fieldset>
        <div className="label-filters flex items-center" role="group" aria-label="Order format">
          <span>Order format</span>
          {filters.map((option) => (
            <button type="button" key={option.sign} aria-pressed={filter === option}
              onClick={() => setFilter(option)}>
              A17 {option.sign}2
            </button>
          ))}
        </div>
      </div>
      <output className="label-printer" aria-label="Thermal label" aria-live="polite" aria-atomic="true">
        <span className="printer-slot" aria-hidden="true" />
        {order ? (
          <span className="paper-feed">
            <span className="order-label" key={name + text}>
              <span className="label-buyer">{name}</span>
              <span className="label-pair">
                <span>Item<strong>{order[1]}</strong></span>
                <span>Qty<strong>{order[2]}</strong></span>
              </span>
            </span>
          </span>
        ) : (
          <span className="label-skip">
            <strong>No label</strong>
            {alternative
              ? "Switch to the " + alternative.sign + " format to print this order."
              : "Try A17 " + filter.sign + "2. Use a quantity from 1 to 99."}
          </span>
        )}
      </output>
    </figure>
  );
}
