import "./butterfly.css";

export function Butterfly({ input, stageCount, size }: { input: number; stageCount: number; size: number }) {
  const rows = Array.from({ length: size }, (_, i) => i);
  const steps = Array.from({ length: Math.log2(size) }, (_, i) => 2 ** i);
  const x = (stage: number) => 22 + (stage * 432) / steps.length;
  const y = (row: number) => 12 + (row * 195) / (size - 1);

  return (
    <svg aria-hidden="true" className="fft-butterfly" viewBox="0 0 476 220" fill="none">
      {steps.map((step, stage) => {
        const lines = ["", ""];
        for (const i of rows) {
          const lit = stage < stageCount && Math.floor(i / step) === Math.floor(input / step);
          for (const j of [i, i ^ step]) {
            lines[Number(lit)] += `M${x(stage)} ${y(i)}L${x(stage + 1)} ${y(j)}`;
          }
        }
        return (
          <g key={step}>
            <path d={lines[0]} stroke="var(--plus)" strokeOpacity=".45" />
            <path d={lines[1]} stroke="currentColor" strokeOpacity=".85" strokeWidth="1.4" />
          </g>
        );
      })}
      {[...steps, size].map((step, stage) => (
        <g key={step}>
          {rows.map((i) => {
            const active = stage <= stageCount && Math.floor(i / step) === Math.floor(input / step);
            return (
              <circle
                key={i} cx={x(stage)} cy={y(i)} r={active ? 3.5 : 2.6}
                fill={active ? "currentColor" : "var(--plus)"} stroke="var(--panel)" strokeWidth="1.2"
              />
            );
          })}
        </g>
      ))}
      <circle className="fft-input" cx={x(0)} cy={y(input)} r="7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
