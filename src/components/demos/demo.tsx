import { RotateCcw } from "lucide-react";
import type { ReactNode } from "react";

export function Demo({
  title,
  reset,
  badge = "Illustration",
  children,
}: {
  title: string;
  reset: () => void;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <div className="demo relative flex flex-col">
      <div className="demo-heading flex items-center justify-between gap-2">
        <h2>{title}</h2>
        <div className="flex items-center gap-3">
          <span className="demo-badge font-mono">{badge}</span>
          <button
            type="button"
            className="icon-button demo-reset"
            aria-label={`Reset ${title}`}
            title="Reset"
            onClick={reset}
          >
            <RotateCcw size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
