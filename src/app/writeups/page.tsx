import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getWriteups } from "@/lib/writeups/catalog";
import { pageMetadata } from "@/lib/site-url";
import "./writeups.css";

export const metadata = pageMetadata(
  "/writeups/", "Write-ups", "Interactive notes on software, mathematical algorithms, games and systems by Stanley Neoh.",
);

export default function WriteupIndex() {
  return (
    <>
      <h1 className="page-title">Write-ups</h1>
      <ul className="post-list">
        {getWriteups().map(({ info }) => (
          <li key={info.slug}>
            <Link href={info.path} prefetch={false} className="post-row grid items-center">
              <div className="post-meta flex items-center">
                {info.project && <span>{info.project}</span>}
                <time dateTime={info.month}>{info.monthLabel}</time>
              </div>
              <h2>{info.title}</h2>
              <ArrowRight size={18} strokeWidth={1.6} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
