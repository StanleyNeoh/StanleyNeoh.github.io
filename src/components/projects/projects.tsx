"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { profile, projects } from "@/lib/portfolio";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SectionHead } from "../section-head";
import { GitHubIcon } from "../icons";
import { OrderBook } from "./order-book";
import { RouteMap } from "./route-map";
import { ParticleBox } from "./particle-box";
import { ChipDisplay } from "./chip-display";
import { Pattern } from "./pattern";
import "./projects.css";

const examples = {
  orderbook: OrderBook,
  alwayspcn: RouteMap,
  sdl: ParticleBox,
  chip8: ChipDisplay,
  cuda: Pattern,
};

export function Projects() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const strip = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const reduced = useReducedMotion();

  useEffect(() => {
    const list = strip.current;
    if (!list) return;
    function update() {
      if (!list) return;
      const left = list.scrollLeft > 2;
      const right = list.scrollLeft + list.clientWidth < list.scrollWidth - 2;
      setEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    }
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function scrollTabs(direction: number) {
    const list = strip.current;
    if (list)
      list.scrollBy({
        left: direction * list.clientWidth * 0.7,
        behavior: reduced ? "instant" : "smooth",
      });
  }

  function select(index: number, focus = false) {
    setSelected(index);
    const button = tabs.current[index];
    if (!button) return;
    if (focus) button.focus({ preventScroll: true });
    const list = button.parentElement;
    if (list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2,
        behavior: reduced ? "instant" : "smooth",
      });
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowRight":
        select((selected + 1) % projects.length, true);
        break;
      case "ArrowLeft":
        select((selected + projects.length - 1) % projects.length, true);
        break;
      case "Home":
        select(0, true);
        break;
      case "End":
        select(projects.length - 1, true);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section shell">
      <SectionHead index="02" title="Selected projects" id="projects-heading">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link group">
          GitHub <ArrowUpRight size={16} className="arrow-out" />
        </a>
      </SectionHead>
      <div className="project-picker relative">
        {edges.left && (
          <button
            className="tab-scroll previous"
            onClick={() => scrollTabs(-1)}
            type="button"
            aria-label="Scroll projects left"
          >
            <ChevronLeft size={19} />
          </button>
        )}
        <div
          role="tablist"
          aria-label="Selected projects"
          ref={strip}
          className="project-tabs relative flex items-center"
        >
          {projects.map(({ id, title }, i) => (
            <button
              key={id}
              role="tab"
              type="button"
              ref={(button) => {
                tabs.current[i] = button;
              }}
              aria-selected={i === selected}
              aria-controls={`project-${id}`}
              id={`tab-${id}`}
              tabIndex={i === selected ? 0 : -1}
              className="relative shrink-0"
              onKeyDown={onKeyDown}
              onClick={() => select(i)}
            >
              {title}
              {i === selected && (
                <motion.span
                  className="tab-underline"
                  layoutId="active-project"
                  transition={{ duration: reduced ? 0 : 0.24, ease: "easeOut" }}
                />
              )}
            </button>
          ))}
        </div>
        {edges.right && (
          <button
            className="tab-scroll next"
            onClick={() => scrollTabs(1)}
            type="button"
            aria-label="Scroll projects right"
          >
            <ChevronRight size={19} />
          </button>
        )}
      </div>
      {projects.map((project, i) => {
        const Example = examples[project.id];
        return (
          <div
            key={project.id}
            role="tabpanel"
            id={`project-${project.id}`}
            aria-labelledby={`tab-${project.id}`}
            data-hidden={selected !== i || undefined}
          >
            <motion.div
              initial={false}
              animate={{ opacity: selected === i ? 1 : 0, y: selected === i ? 0 : 6 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
              className="project-layout grid items-center justify-between"
            >
              <div className="project-info">
                <span className="project-date font-mono">
                  <span className="static-label">{project.title} · </span>
                  {project.period}
                </span>
                <h3>{project.headline}</h3>
                <p>{project.description}</p>
                <ul className="project-tools flex flex-wrap items-center" aria-label="Technologies">
                  {project.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <a
                  className="project-source group inline-flex items-center"
                  href={`${profile.github}/${project.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={19} /> View source <ArrowUpRight size={16} className="arrow-out" />
                  <span className="sr-only"> for {project.title} on GitHub</span>
                </a>
              </div>
              {i === selected && <Example />}
            </motion.div>
          </div>
        );
      })}
    </section>
  );
}
