import { WriteupList } from "@/components/writeups/list";
import { getWriteups } from "@/lib/writeups/catalog";
import { pageMetadata } from "@/lib/site-url";

export const metadata = pageMetadata(
  "/writeups/", "Write-ups", "Interactive notes on software, mathematical algorithms, games and systems by Stanley Neoh.",
);

export default function WriteupIndex() {
  return (
    <>
      <h1 className="page-title">Write-ups</h1>
      <WriteupList posts={getWriteups().map(({ info }) => info)} />
    </>
  );
}
