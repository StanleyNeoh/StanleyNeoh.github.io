import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WriteupList } from "@/components/writeups/list";
import { getWriteups } from "@/lib/writeups/catalog";
import { profile } from "@/lib/portfolio";
import portrait from "./stanley-neoh.webp";
import "./home.css";

export default function Home() {
  const recent = getWriteups().slice(0, 3).map(({ info }) => info);

  return (
    <>
      <div className="identity flex items-center">
        <Image className="portrait" src={portrait} alt={profile.name} width={88} height={88} unoptimized preload />
        <div>
          <h1>{profile.name}</h1>
          <p>Quant researcher &amp; developer <span>Singapore</span></p>
        </div>
      </div>
      <div className="bio">
        <p>
          I’m joining the D1 Asia team at Citadel Securities in 2027 to work on high-frequency
          trading in C++. Previously at WorldQuant, I researched trading signals in financial text.
        </p>
        <p>
          This is my notebook for the things I build outside work, from a route planner
          for my bike rides to a flight game I first played with friends in secondary school.
        </p>
      </div>
      {recent.length > 0 && (
        <section className="recent" aria-labelledby="recent-title">
          <div className="recent-heading flex items-center justify-between">
            <h2 id="recent-title">Recent write-ups</h2>
            <Link href="/writeups/" className="text-link">All write-ups <ArrowRight size={16} /></Link>
          </div>
          <WriteupList posts={recent} recent />
        </section>
      )}
    </>
  );
}
