"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { navigation } from "@/lib/portfolio";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Theme changes still work for the current page if storage is disabled.
  }
}

export function Header() {
  const current = useSelectedLayoutSegment();
  return (
    <header className="site-header sticky top-0 z-30">
      <nav className="shell flex items-center" aria-label="Main">
        {navigation.map(({ href, segment, label }) => (
          <Link
            key={href}
            href={href}
            className="nav-link"
            aria-current={current === segment ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        <button
          type="button"
          className="theme-button icon-button"
          aria-label="Toggle light and dark theme"
          title="Toggle light and dark theme"
          onClick={toggleTheme}
        >
          <Moon size={19} strokeWidth={1.7} className="moon-icon" />
          <Sun size={20} strokeWidth={1.7} className="sun-icon" />
        </button>
      </nav>
    </header>
  );
}
