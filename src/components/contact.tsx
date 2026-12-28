import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile } from "@/lib/portfolio";
import { SectionHead } from "./section-head";
import { Email } from "./email";
import { Monogram } from "./icons";
import { Skyline } from "./skyline";
import "./contact.css";

const links = [
  ["GitHub", profile.github],
  ["LinkedIn", profile.linkedin],
  ["Resume", profile.resume],
];

export function Contact() {
  return (
    <section id="contact" className="section shell" aria-labelledby="contact-heading">
      <div className="contact-body grid items-center justify-between">
        <div>
          <SectionHead index="04" title="Get in touch" id="contact-heading" />
          <Email />
          <div className="contact-links flex items-center">
            {links.map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-link"
              >
                {label} <ArrowUpRight size={16} className="arrow-out" />
              </a>
            ))}
          </div>
        </div>
        <Skyline />
      </div>
      <footer className="flex items-center justify-between">
        <div className="credit flex items-center">
          <Monogram />
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
        </div>
        <a className="text-link" href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </section>
  );
}
