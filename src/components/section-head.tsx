import type { ReactNode } from "react";

type Props = { id: string; index: string; title: string; children?: ReactNode };

export function SectionHead({ id, index, title, children }: Props) {
  return (
    <div className="section-head flex items-center justify-between">
      <h2 id={id} className="section-title">
        <span aria-hidden="true" className="index font-mono">
          [{index}]
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}
