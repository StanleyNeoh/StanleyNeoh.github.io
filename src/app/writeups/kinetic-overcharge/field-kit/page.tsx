import Link from "next/link";
import { ArrowLeft, ArrowUp, ArrowUpRight } from "lucide-react";
import { Gallery } from "@/components/writeups/kinetic/gallery";
import { fieldKitPath, gamePath } from "@/lib/kinetic-overcharge";
import { pageMetadata } from "@/lib/site-url";
import { atlas, equipment, pilots, sessions } from "./collections";
import styles from "./field-kit.module.css";

const title = "Kinetic Overcharge field kit";
const description = "Game captures, concept art and 3D models from V1 and V2, including a time trial in every arena.";
export const metadata = pageMetadata(fieldKitPath, title, description);

const repository = "https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.3";

export default function FieldKit() {
  return (
    <article className={styles.kit} id="field-kit">
      <Link href={gamePath} className="text-link"><ArrowLeft size={16} /> Back to the write-up</Link>
      <h1>{title}</h1>
      <p>{description}</p>
      <nav aria-label="In the field kit">
        <a href="#gameplay">Gameplay</a>
        <a href="#pilots">Pilots</a>
        <a href="#equipment">Equipment</a>
        <a href="#arenas">Arenas</a>
      </nav>

      <section id="gameplay" aria-labelledby="gameplay-title">
        <h2 id="gameplay-title">Gameplay</h2>
        <p>Watch <Link className="text-link" href={`${gamePath}#demo`}>Cobalt Run and King of the Hill</Link> in motion, or step through individual frames below.</p>
        <Gallery label="Gameplay captures" collections={sessions} selector="Session" />
      </section>

      <section id="pilots" aria-labelledby="pilots-title">
        <h2 id="pilots-title">Pilots</h2>
        <p>Follow Hacker, Operator and Rogue from AI-assisted drawings to 3D models. Switch to team colours to compare their wings in flight.</p>
        <Gallery label="Pilot studies" collections={pilots} selector="View" />
      </section>

      <section id="equipment" aria-labelledby="equipment-title">
        <h2 id="equipment-title">Equipment</h2>
        <p>How much of the runway can you still see when you raise a weapon? The first drawing compares all three pilots’ views. The other images show the 3D models.</p>
        <Gallery label="Equipment drawings and models" collections={[equipment]} />
      </section>

      <section id="arenas" aria-labelledby="arenas-title">
        <h2 id="arenas-title">Arena atlas</h2>
        <p>Each arena has an early study, a painting and two views from the game. Pick <strong>Flight</strong> and change arenas to compare the opening gates through the pilot’s eyes.</p>
        <Gallery label="Arena studies and time trials" collections={atlas} selector="Arena" />
      </section>

      <footer className={styles.credits}>
        <p>More from the game repository</p>
        <a className="text-link" href={`${repository}/v1/docs/v1.0/field-kit`}>V1 field kit <ArrowUpRight size={15} /></a>
        <a className="text-link" href={`${repository}/v2/docs/field-kit`}>V2 field kit <ArrowUpRight size={15} /></a>
        <a className="text-link" href="#field-kit">Back to top <ArrowUp size={15} /></a>
      </footer>
    </article>
  );
}
