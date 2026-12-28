import Image from "next/image";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import portrait from "@/app/stanley-neoh.png";
import { profile } from "@/lib/portfolio";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { LocalTime } from "./local-time";
import { Figure } from "./figure/figure";

export function Hero() {
  return (
    <section id="home" className="hero shell grid items-center" aria-labelledby="intro-heading">
      <div className="intro relative z-10">
        <div className="identity flex items-center">
          <div className="portrait relative shrink-0 overflow-hidden rounded-full">
            <Image
              src={portrait}
              alt="Stanley Neoh"
              fill
              sizes="(max-width: 600px) 84px, 104px"
              preload
            />
          </div>
          <div className="location flex items-center">
            <MapPin size={16} strokeWidth={1.8} />
            <span>Singapore</span>
            <span className="location-divider" aria-hidden="true" />
            <LocalTime />
          </div>
        </div>
        <h1 id="intro-heading">{profile.name}</h1>
        <p className="role">Quant Developer &amp; Researcher</p>
        <a className="print-email hidden" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p className="bio">
          I’m joining <strong>Citadel Securities</strong>’ D1 Asia team in 2027 to build high-frequency
          trading systems in C++. Previously, I researched trading signals at <strong>WorldQuant</strong>
          .
        </p>
        <div className="hero-links flex items-center">
          <a className="primary-link group inline-flex items-center" href="#projects">
            View projects <ArrowDown className="arrow-down" size={17} strokeWidth={1.9} />
          </a>
          <span className="separator" aria-hidden="true" />
          <div className="flex items-center social-links">
            <a
              className="icon-button"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              className="icon-button"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              className="icon-button"
              href={`mailto:${profile.email}`}
              aria-label="Email Stanley"
              title={profile.email}
            >
              <Mail size={23} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
      <Figure />
    </section>
  );
}
