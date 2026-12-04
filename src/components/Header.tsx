"use client";

import { useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center bg-ink text-[13px] font-semibold tracking-tight text-paper">
            MW
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">{site.name}</span>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-muted">
              {site.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-ink/80 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-ink px-4 py-2 text-sm text-paper hover:bg-teal-deep"
          >
            Start a project
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1.5">
            <span className="h-px bg-ink" />
            <span className="h-px bg-ink" />
            <span className="h-px bg-ink" />
          </span>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-base">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-ink px-4 py-3 text-center text-sm text-paper"
            >
              Start a project
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
