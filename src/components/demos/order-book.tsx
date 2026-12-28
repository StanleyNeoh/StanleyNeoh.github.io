import { useId, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Demo } from "./demo";

// Each entry is the quantity waiting at one price, in order of execution.
// Store prices as integer ticks and leave emptied levels on the chart.
const initial = {
  bids: [80, 40, 120, 20, 100, 160, 60, 30, 50, 100, 20, 80, 140, 70, 30],
  asks: [40, 100, 60, 90, 150, 140, 30, 70, 120, 80, 20, 150, 70, 90, 90],
  message: "Inspect a price or trade 100 units.",
};
type Side = "bids" | "asks";
const price = (side: Side, i: number) => 10000 + (i + 1) * (side === "bids" ? -1 : 1);
const money = (ticks: number) => (ticks / 100).toFixed(2);

function match(book: typeof initial, action: "buy" | "sell") {
  const side = action === "buy" ? "asks" : "bids";
  let remaining = 100;
  let total = 0;
  const updated = book[side].map((quantity, i) => {
    const filled = Math.min(quantity, remaining);
    remaining -= filled;
    total += price(side, i) * filled;
    return quantity - filled;
  });
  const count = 100 - remaining;
  if (!count) return book;
  const average = (total / count / 100).toFixed(3);
  const empty = !updated.some(Boolean) && !book[side === "bids" ? "asks" : "bids"].some(Boolean);
  const message = empty
    ? "Book empty. Reset to trade again."
    : `${action === "buy" ? "Bought" : "Sold"} ${count} at ${average} on average.`;
  return { ...book, [side]: updated, message };
}

function depthPath(side: Side, levels: number[]) {
  const direction = side === "bids" ? -1 : 1;
  let path = "M250 158";
  let units = 0;
  for (const [i, quantity] of levels.entries()) {
    units += quantity;
    path += ` H${250 + direction * (i + 1) * 16} V${158 - units * 0.112}`;
  }
  return path + ` H${250 + direction * 250}`;
}

type DepthPlotProps = {
  book: typeof initial;
  level: number | null;
  setLevel: (next: number | null) => void;
};

function DepthPlot({ book, level, setLevel }: DepthPlotProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const tick = level ?? 0;
  const side = tick < 0 ? "bids" : "asks";
  const quantity = book[side][Math.abs(tick) - 1] ?? 0;
  const cumulative = book[side].slice(0, Math.abs(tick)).reduce((a, b) => a + b, 0);
  const x = 250 + tick * 16;
  const y = 158 - cumulative * 0.112;
  const quote =
    tick === 0
      ? "100.00 · No resting orders"
      : `${money(10000 + tick)} · ${tick < 0 ? "Bid" : "Ask"} ${quantity} · Total ${cumulative}`;
  const transition = { duration: reduced ? 0 : 0.2 };
  return (
    <>
      <div className="depth-plot">
        <svg viewBox="0 0 500 164" preserveAspectRatio="none" aria-hidden="true">
          {[14, 50, 86, 122, 158].map((y) => (
            <line
              key={y}
              x1="0"
              x2="500"
              y1={y}
              y2={y}
              stroke="#2c3443"
              strokeDasharray={y === 158 ? undefined : "4 4"}
            />
          ))}
          <line x1="250" x2="250" y1="8" y2="158" stroke="#596276" strokeDasharray="3 4" />
          {(["bids", "asks"] as const).map((side) => {
            const path = depthPath(side, book[side]);
            const color = side === "bids" ? "var(--bid)" : "var(--ask)";
            return (
              <g key={side}>
                <defs>
                  <linearGradient id={id + side} x2="0" y2="1">
                    <stop stopColor={color} stopOpacity="0.31" />
                    <stop offset="1" stopColor={color} stopOpacity="0.03" />
                  </linearGradient>
                </defs>
                <motion.path
                  initial={false}
                  animate={{ d: path + " V158 Z" }}
                  transition={transition}
                  fill={`url(#${id + side})`}
                />
                <motion.path
                  initial={false}
                  animate={{ d: path }}
                  transition={transition}
                  stroke={color}
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                />
              </g>
            );
          })}
          {level !== null && (
            <g>
              <line x1={x} x2={x} y1={6} y2={158} stroke="#c1cbe0" strokeDasharray="3 3" />
              <circle cx={x} cy={y} r="4.5" fill="white" stroke="#111721" strokeWidth="2" />
            </g>
          )}
        </svg>
        <input
          type="range"
          min={-15}
          max={15}
          value={tick}
          aria-label="Inspect market depth at a price"
          aria-valuetext={quote}
          className="depth-picker"
          onFocus={() => setLevel(tick)}
          onBlur={() => setLevel(null)}
          onChange={(event) => setLevel(event.currentTarget.valueAsNumber)}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            const pixel = ((event.clientX - box.left) / box.width) * 500;
            setLevel(Math.max(-15, Math.min(15, Math.round((pixel - 250) / 16))));
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-visible"))
              setLevel(null);
          }}
        />
        <div className="depth-axis flex justify-between font-mono" aria-hidden="true">
          <span>99.85</span>
          <span>100.00</span>
          <span>100.15</span>
        </div>
      </div>
      <p className="demo-note">
        <span role="status" className={level === null ? undefined : "sr-only"}>
          {book.message}
        </span>
        {level !== null && (
          <span className="font-mono" aria-hidden="true">
            {quote}
          </span>
        )}
      </p>
    </>
  );
}

export function OrderBook() {
  const [book, setBook] = useState(initial);
  const [level, setLevel] = useState<number | null>(null);
  const bid = book.bids.findIndex(Boolean);
  const ask = book.asks.findIndex(Boolean);
  const bestBid = price("bids", bid);
  const bestAsk = price("asks", ask);
  function execute(action: "buy" | "sell" | "reset") {
    setLevel(null);
    setBook((prev) => (action === "reset" ? initial : match(prev, action)));
  }
  return (
    <Demo title="Market depth" badge="Simulation" reset={() => execute("reset")}>
      <dl className="quote-row grid grid-cols-3 font-mono">
        <div>
          <dt>Best bid</dt>
          <dd style={{ color: "var(--bid)" }}>{bid < 0 ? "—" : money(bestBid)}</dd>
        </div>
        <div className="text-center">
          <dt>Spread</dt>
          <dd>{bid < 0 || ask < 0 ? "—" : money(bestAsk - bestBid)}</dd>
        </div>
        <div className="text-right">
          <dt>Best ask</dt>
          <dd style={{ color: "var(--ask)" }}>{ask < 0 ? "—" : money(bestAsk)}</dd>
        </div>
      </dl>
      <DepthPlot book={book} level={level} setLevel={setLevel} />
      <div className="demo-actions grid grid-cols-2 gap-3">
        <button type="button" className="bid" disabled={ask < 0} onClick={() => execute("buy")}>
          <ArrowUpRight size={16} /> {ask < 0 ? "No asks" : "Buy 100"}
        </button>
        <button type="button" className="ask" disabled={bid < 0} onClick={() => execute("sell")}>
          <ArrowDownRight size={16} /> {bid < 0 ? "No bids" : "Sell 100"}
        </button>
      </div>
    </Demo>
  );
}
