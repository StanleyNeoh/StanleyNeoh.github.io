import { ArrowUpRight } from "lucide-react";
import { experience, profile } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/site-url";
import { Education } from "./education";
import { OrganizationLogo } from "./organization-logo";
import "./experience.css";

export const metadata = pageMetadata(
  "/experience/", "Experience", "My work in quantitative research and software engineering, and my studies at NUS and Waterloo.",
);

export default function Experience() {
  return (
    <>
      <div className="experience-heading flex items-baseline justify-between">
        <h1 className="page-title">Experience</h1>
        <a className="text-link" href={profile.resume} target="_blank" rel="noopener noreferrer">
          Résumé <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="experience-list">
        {experience.map((job) => (
          <article className="job" key={job.company}>
            <OrganizationLogo file={job.logo} />
            <div className="job-heading flex items-baseline justify-between">
              <h2>{job.company}</h2>
              <span>{job.period}</span>
            </div>
            <p className="position">{job.title}</p>
            <p className="job-summary">{job.summary}</p>
          </article>
        ))}
      </div>
      <Education />
    </>
  );
}
