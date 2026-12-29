import { OrganizationLogo } from "./organization-logo";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <article className="job">
        <OrganizationLogo file="nus.png" />
        <div className="job-heading flex items-baseline justify-between">
          <h3>National University of Singapore</h3>
          <span>Aug 2021 – May 2025</span>
        </div>
        <p className="position">BComp (Hons) in Computer Science · Second major in Mathematics</p>
        <p className="job-summary">I led the organising team for Lifehack 2022, the NUS Computing Club hackathon.</p>
      </article>
      <article className="job">
        <OrganizationLogo file="waterloo.svg" />
        <div className="job-heading flex items-baseline justify-between">
          <h3>University of Waterloo</h3>
          <span>Fall 2023</span>
        </div>
        <p className="position">Exchange semester in mathematics and computer science</p>
      </article>
    </section>
  );
}
