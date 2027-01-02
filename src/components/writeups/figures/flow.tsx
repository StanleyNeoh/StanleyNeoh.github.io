import Image from "next/image";
import { publicPath } from "@/lib/public-path";
import { ArrowRight, CirclePlay, Database, Grid3x3, MousePointer2, Printer, Smartphone, Trophy, type LucideIcon } from "lucide-react";

type Step = [icon: LucideIcon, stage: string, detail: string];

function Flow({ title, steps, caption }: { title: string; steps: Step[]; caption: string }) {
  return (
    <figure className="story-figure flow" aria-label={title}>
      <ol>
        {steps.map(([Icon, stage, detail], i) => (
          <li key={stage}>
            <Icon size={22} aria-hidden="true" />
            <strong>{stage}</strong>
            <span>{detail}</span>
            {i < steps.length - 1 && <ArrowRight className="flow-arrow" size={19} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function PrintFlow() {
  return (
    <Flow title="Tracing an order through StreamToPrint" steps={[
      [CirclePlay, "Facebook Live", "Was the comment on this video?"],
      [Database, "Worker and API", "Did the server collect it with the buyer’s name?"],
      [Smartphone, "iPhone", "Did it arrive and match the order format?"],
      [Printer, "Bluetooth printer", "Did the label reach the handheld printer?"],
    ]} caption="The questions I’d ask when tracing a missing label, from the original comment to the printer." />
  );
}

export function MoveFlow() {
  return (
    <div className="winning-move">
      <a href={publicPath("/sdl2-minis/connect-four.png")}>
        <Image src={publicPath("/sdl2-minis/connect-four.png")} width={500} height={500} unoptimized
          alt="The Connect Four bot has won. Green dots mark the four blue discs in the third column." />
      </a>
      <Flow title="A winning move in Connect Four" steps={[
        [MousePointer2, "UI sends a move", "The column is known. The row is still −1."],
        [Grid3x3, "Engine places it", "Find the landing row and check the board."],
        [ArrowRight, "First event", "The UI receives the final row and column and draws the disc."],
        [Trophy, "Second event", "The winner and four positions tell the UI what to highlight."],
      ]} caption="A single click goes to the engine. On a win, two events come back through the same queue, in order." />
    </div>
  );
}
