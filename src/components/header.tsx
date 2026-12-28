"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { navigation, profile } from "@/lib/portfolio";
import { Monogram } from "./icons";

function ThemeButton() {
  function toggleTheme() {
    const root = document.documentElement;
    const dark = root.dataset.theme !== "dark";
    root.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // Changing theme still works when the browser disables local storage.
    }
  }

  return (
    <button
      type="button"
      className="theme-button icon-button"
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      onClick={toggleTheme}
    >
      <Moon size={20} strokeWidth={1.75} className="moon-icon" />
      <Sun size={21} strokeWidth={1.75} className="sun-icon" />
    </button>
  );
}

export function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function measure() {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const threshold = Math.max(130, window.innerHeight * 0.32);
      const section = sections
        .filter((item) => item && item.getBoundingClientRect().top <= threshold)
        .at(-1);
      // A tall viewport can fit both of the last two sections at the same scroll offset.
      const destination = sections.find((item) => item && "#" + item.id === location.hash);
      const atDestination =
        destination &&
        destination.getBoundingClientRect().top >= (header.current?.offsetHeight ?? 0) - 2;
      setActive(atBottom ? (atDestination ? destination.id : "contact") : (section?.id ?? "home"));
    }
    function scheduleMeasure() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    scheduleMeasure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("hashchange", scheduleMeasure);
    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("hashchange", scheduleMeasure);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 851px)");
    const closeMenu = () => setOpen(false);
    desktop.addEventListener("change", closeMenu);
    window.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      window.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  const links = navigation.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "location" : undefined}
      className="nav-link"
    >
      {label}
    </a>
  ));

  return (
    <header className="site-header sticky top-0 z-30" ref={header}>
      <div className="shell header-inner flex items-center justify-between">
        <a
          className="home-mark"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Stanley Neoh, home"
        >
          <Monogram />
        </a>
        <nav className="desktop-nav flex items-center" aria-label="Main">
          {links}
        </nav>
        <div className="flex items-center header-controls">
          <ThemeButton />
          <a
            className="resume-link group flex items-center"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
            <ArrowUpRight className="arrow-out" size={17} strokeWidth={1.85} />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <button
            type="button"
            ref={menuButton}
            className="menu-button icon-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls={open ? "mobile-nav" : undefined}
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.17 }}
          >
            <div className="shell flex flex-col">{links}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
