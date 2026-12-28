import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ExperienceSection } from "@/components/experience";
import { Projects } from "@/components/projects/projects";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ExperienceSection />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}
