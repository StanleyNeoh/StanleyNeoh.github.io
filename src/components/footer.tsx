import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/portfolio";
import { Email } from "./email";

const links = [
  ["GitHub", profile.github],
  ["LinkedIn", profile.linkedin],
  ["Résumé", profile.resume],
];

export function Footer() {
  return (
    <footer className="site-footer shell flex items-center" id="contact">
      <Email />
      {links.map(([label, url]) => (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="text-link">
          {label} <ArrowUpRight size={15} strokeWidth={1.7} className="arrow-out" />
        </a>
      ))}
    </footer>
  );
}
