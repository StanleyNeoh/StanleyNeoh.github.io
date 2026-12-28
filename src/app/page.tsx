import Image from "next/image";
import { MatchingNote } from "@/components/home/matching-note";
import { getWriteups } from "@/lib/writeups/catalog";
import { profile } from "@/lib/portfolio";
import portrait from "./stanley-neoh.webp";
import "./home.css";

export default function Home() {
  const hasSearch = getWriteups().some(({ info }) => info.slug === "dft-string");
  return (
    <>
      <div className="identity flex items-center">
        <Image className="portrait" src={portrait} alt={profile.name} width={88} height={88} unoptimized preload />
        <div>
          <h1>{profile.name}</h1>
          <p>Quant developer · Singapore</p>
        </div>
      </div>
      <p className="bio">
        At WorldQuant, I researched trading signals in financial text. In 2027 I’ll join the
        D1 Asia team at Citadel Securities to work on high-frequency trading in C++.
      </p>
      {hasSearch && <MatchingNote />}
    </>
  );
}
