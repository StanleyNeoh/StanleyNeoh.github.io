"use client";

import { useState } from "react";
import "./order-race.css";

const modes = ["No gate", "Side gate", "Price idea"] as const;
type Mode = typeof modes[number];

export function OrderRace() {
  const [mode, setMode] = useState<Mode>("No gate");
  const [ask, setAsk] = useState(100);
  const crosses = ask === 100;
  const waits = mode === "Side gate" || (mode === "Price idea" && crosses);
  const traded = waits && crosses;
  const rows = waits ? [
    ["No sells found", "Waits outside"],
    ["Posts at 100", "Still waiting"],
    ["Leaves the gate", crosses ? "Trades at 100" : "Sees the bid at 100"],
    ["", crosses ? "" : "Posts at 101"],
  ] : [
    ["No sells found", ""],
    ["Hasn’t posted yet", "No buys found"],
    ["", `Posts at ${ask}`],
    ["Posts at 100", ""],
  ];

  return (
    <figure className="story-figure order-race" aria-label="Two orders on an empty book">
      <div className="race-options">
        <div className="figure-switch" role="group" aria-label="Admission rule">
          {modes.map((option) => (
            <button type="button" key={option} aria-pressed={mode === option} onClick={() => setMode(option)}>{option}</button>
          ))}
        </div>
        <div className="figure-switch" role="group" aria-label="Sell limit">
          {[100, 101].map((price) => (
            <button type="button" key={price} aria-pressed={ask === price} onClick={() => setAsk(price)}>Sell at {price}</button>
          ))}
        </div>
      </div>
      <table>
        <caption className="sr-only">One possible interleaving with the buy starting first</caption>
        <thead><tr><th scope="col">Step</th><th scope="col">Buy at 100</th><th scope="col">Sell at {ask}</th></tr></thead>
        <tbody>
          {rows.map(([buy, sell], i) => (buy || sell) && (
            <tr key={i}>
              <th scope="row">{i + 1}</th>
              <td>{buy || "—"}</td>
              <td>{sell || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status">
        <strong>{traded ? "One trade at 100." : crosses ? "Missed trade." : "Both orders rest."}</strong>{" "}
        {traded ? "The seller waited until the bid was visible."
          : crosses ? "The buyer and seller each finished searching before the other posted."
            : waits ? "The seller waited even though the prices couldn’t cross."
              : "These two searches can overlap because the limits don’t cross."}
      </p>
      <figcaption>
        One possible schedule, one unit per order. The side gate is what we implemented.
        The price idea is a thought experiment for this pair.
      </figcaption>
    </figure>
  );
}
