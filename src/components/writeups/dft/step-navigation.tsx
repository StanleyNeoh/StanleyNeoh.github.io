"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Pencil, X } from "lucide-react";
import { inputLimit, samplePattern, sampleText, useDft } from "./lab";
import "./step-navigation.css";

type Heading = { id: string; title: string };

// Keep the reader in the current section while changing the worked example.
function EditInputs() {
  const { text, pattern, edit } = useDft();
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState({ text, pattern });
  const n = Array.from(draft.text).length;
  const m = Array.from(draft.pattern).length;
  const error = !m || !n ? "Enter both a text and a pattern."
    : m > n ? "The pattern is longer than the text."
      : n > inputLimit ? `Use at most ${inputLimit} characters per field.` : "";

  return (
    <>
      <button type="button" className="text-link" onClick={() => {
        setDraft({ text, pattern });
        dialog.current?.showModal();
      }}>
        <Pencil size={14} /> Edit inputs
      </button>
      <dialog ref={dialog} aria-labelledby="edit-title" className="edit-dialog">
        <form onSubmit={(event) => {
          event.preventDefault();
          if (error) return;
          edit(draft.text, draft.pattern);
          dialog.current?.close();
        }}>
          <div className="flex justify-between items-center">
            <h2 id="edit-title">Edit inputs</h2>
            <button className="icon-button" type="button" aria-label="Cancel changes" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <p>A question mark in the pattern matches one character. These inputs update every diagram.</p>
          <label>Text
            <textarea rows={2} spellCheck={false} autoCapitalize="off" value={draft.text}
              onChange={(event) => setDraft({ ...draft, text: event.target.value })} />
          </label>
          <label>Pattern
            <textarea rows={1} spellCheck={false} autoCapitalize="off" value={draft.pattern}
              onChange={(event) => setDraft({ ...draft, pattern: event.target.value })} />
          </label>
          <p role="status">{error}</p>
          <div className="flex justify-between items-center">
            <button type="button" className="text-link" onClick={() => setDraft({ text: sampleText, pattern: samplePattern })}>
              Use sample
            </button>
            <button className="apply-inputs" disabled={Boolean(error)} type="submit">Apply</button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export function StepNavigation({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(-1);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const targets = headings.map(({ id }) => document.getElementById(id));
    function update() {
      // On a tall display the last heading may never reach the sticky bar.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const edge = (menu.current?.getBoundingClientRect().bottom ?? 0) + 52;
      setActive(atEnd ? targets.length - 1 :
        targets.findLastIndex((element) => element && element.getBoundingClientRect().top <= edge));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  return (
    <nav className="step-nav flex items-center justify-between" aria-label="In this write-up">
      <details ref={menu} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }} onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
        <summary className="text-link">
          {active >= 0 && <span className="font-mono">{active + 1}/{headings.length}</span>}
          <span>{headings[active]?.title ?? "Contents"}</span><ChevronDown size={15} />
        </summary>
        <div className="step-links" onClick={() => { if (menu.current) menu.current.open = false; }}>
          <a href="#demo">Try the search</a>
          {headings.map(({ id, title }, i) => (
            <a key={id} href={`#${id}`} aria-current={i === active ? "step" : undefined}>{i + 1}. {title}</a>
          ))}
        </div>
      </details>
      <EditInputs />
    </nav>
  );
}
