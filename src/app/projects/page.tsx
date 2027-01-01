import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getWriteups } from "@/lib/writeups/catalog";
import { pageMetadata } from "@/lib/site-url";
import { ProjectPreview } from "@/components/project-preview";
import "./projects.css";

export const metadata = pageMetadata(
  "/projects/", "Selected projects", "Software and games by Stanley Neoh, with source links and interactive write-ups.",
);

export default function Projects() {
  const projects = getWriteups().filter(({ info }) => info.featured);

  return (
    <>
      <h1 className="page-title">Selected projects</h1>
      <div className="project-list">
        {projects.map(({ info }) => (
          <article key={info.slug} className="project">
            <Link className="project-heading" href={info.path} prefetch={false}>
              <h2>{info.project}</h2>
              <ProjectPreview info={info} />
            </Link>
            <p>{info.description}</p>
            <div className="project-links flex flex-wrap items-center">
              <Link className="text-link" href={info.path} prefetch={false}>
                Read write-up <ArrowRight size={16} />
                <span className="sr-only"> for {info.project}</span>
              </Link>
              {info.site && (
                <a className="text-link" href={info.site} target="_blank" rel="noopener noreferrer">
                  {info.siteLabel} <ArrowUpRight size={15} className="arrow-out" />
                  <span className="sr-only"> for {info.project}</span>
                </a>
              )}
              {info.source && (
                <a className="text-link" href={info.source} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={15} className="arrow-out" />
                  <span className="sr-only"> for {info.project}</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
