"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { experience, type Company } from "@/lib/portfolio";
import { publicPath } from "@/lib/public-path";
import { SectionHead } from "./section-head";
import "./experience.css";

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<Company[]>([]);
  const allOpen = expanded.length === experience.length;
  const reduced = useReducedMotion();

  function toggle(company: Company) {
    setExpanded((previous) =>
      previous.includes(company) ? previous.filter((id) => id !== company) : [...previous, company],
    );
  }

  return (
    <section className="section shell" id="experience" aria-labelledby="experience-heading">
      <SectionHead index="01" title="Experience" id="experience-heading">
        <button
          type="button"
          className="text-link"
          onClick={() => setExpanded(allOpen ? [] : experience.map(({ id }) => id))}
        >
          {allOpen ? "Collapse all" : "Expand all"}
          {allOpen ? <Minus size={16} /> : <Plus size={16} />}
        </button>
      </SectionHead>
      <div className="experience-list">
        {experience.map(({ id, company, period, summary, roles, incoming }) => {
          const open = expanded.includes(id);
          return (
            <article key={id} className="experience-row">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`work-${id}`}
                  className="work-trigger group grid w-full items-center text-left"
                  onClick={() => toggle(id)}
                >
                  <span
                    className={`company-mark mark-${id} flex shrink-0 items-center justify-center overflow-hidden`}
                  >
                    <Image src={publicPath(`/marks/${id}.png`)} width={46} height={46} alt="" />
                  </span>
                  <span className="company-name">{company}</span>
                  <span className="position">
                    {summary ?? roles[0].title}
                    {incoming && <span className="sr-only"> (incoming)</span>}
                  </span>
                  <span className={`work-period font-mono ${incoming ? "incoming" : ""}`}>{period}</span>
                  <span className="work-toggle" aria-hidden="true">
                    <Plus size={20} strokeWidth={1.65} />
                  </span>
                </button>
              </h3>
              <motion.div
                id={`work-${id}`}
                className="work-details overflow-hidden"
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                data-collapsed={open ? undefined : true}
                transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 0.65, 0.24, 1] }}
              >
                {roles.map(({ title, period: dates, details }) => (
                  <div className="role-details" key={title}>
                    {dates && (
                      <div className="role-heading flex flex-wrap items-baseline gap-x-5 gap-y-1">
                        <h4>{title}</h4>
                        <span className="font-mono">{dates}</span>
                      </div>
                    )}
                    {details.map((description) => (
                      <p key={description}>{description}</p>
                    ))}
                  </div>
                ))}
              </motion.div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
