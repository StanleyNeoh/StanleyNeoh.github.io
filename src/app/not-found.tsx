import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <h1 className="page-title">Page not found</h1>
      <p className="mb-8">I couldn’t find a page at this address.</p>
      <Link className="text-link" href="/writeups/"><ArrowLeft size={16} /> Browse the write-ups</Link>
    </>
  );
}
