import { useEffect, useId, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useDft } from "./lab";

type RangeProps = {
  label: string;
  value: number;
  setValue: (value: number) => void;
  max: number;
  min?: number;
  name?: string;
  playUntil?: number;
};

export function Range({ label, value, setValue, min = 0, max, name = label, playUntil }: RangeProps) {
  const id = useId();
  const [playing, play] = useState(false);
  const action = playing ? "Pause" : "Play";

  useEffect(() => {
    if (!playing || playUntil === undefined) return;
    // Skip the motionless tail of the padded polynomial. Long inputs play in
    // batches, while the slider still exposes every individual contribution.
    const count = Math.max(1, playUntil - min);
    const timer = setTimeout(() => {
      const next = value >= playUntil ? max : Math.min(playUntil, value + Math.ceil(count / 128));
      setValue(next);
      if (next === max) play(false);
    }, Math.max(80, Math.min(670, 7200 / count)));
    return () => clearTimeout(timer);
  }, [playing, value, playUntil, min, max, setValue]);

  return (
    <div className="lab-range">
      <label htmlFor={id}>{label}</label>
      <input
        id={id} type="range" aria-label={name} min={min} max={max} value={value}
        disabled={min === max} onChange={(event) => {
          play(false);
          setValue(event.target.valueAsNumber);
        }}
      />
      <output htmlFor={id}>{value} / {max}</output>
      {playUntil !== undefined && min !== max && (
        <button className="range-play icon-button" type="button" aria-label={`${action} ${name}`}
          title={`${action} ${name}`} onClick={() => {
            if (!playing && value >= playUntil) setValue(min);
            play(!playing);
          }}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      )}
    </div>
  );
}

export function ProductChoice() {
  const { product, setProduct } = useDft();
  return (
    <div className="lab-controls" role="group" aria-label="Convolution">
      <button type="button" aria-pressed={product === "first"} onClick={() => setProduct("first")}>A = P ∗ R²</button>
      <button type="button" aria-pressed={product === "second"} onClick={() => setProduct("second")}>B = P² ∗ R</button>
    </div>
  );
}

export function OffsetRange({ name }: { name: string }) {
  const { trace, offset, selectOffset } = useDft();
  return <Range label="Offset" name={name} value={offset} max={trace.scores.length - 1} setValue={selectOffset} />;
}
