"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

const primaryNav = nav.filter((item) => item.href !== "#contact");

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const showBar = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-ink transition-all duration-300 ${
        showBar
          ? "border-b border-ink/10 bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a href="#top" className="flex w-fit items-center gap-3">
          <span className="grid h-8 w-8 place-items-center bg-ink font-display text-[12px] font-bold tracking-tight text-panel">
            MW
          </span>
          <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-ink uppercase">
            {site.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center justify-center gap-7 lg:flex">
          {primaryNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] font-medium tracking-[0.12em] text-ink/75 uppercase transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center justify-end gap-6 lg:flex">
          <a
            href="#contact"
            className="text-[12px] font-medium tracking-[0.12em] text-ink/75 uppercase transition-colors hover:text-ink"
          >
            Contact
          </a>
          <a
            href="#contact"
            className="bg-ink px-5 py-3 text-[12px] font-semibold tracking-[0.12em] text-panel uppercase transition-colors hover:bg-ink-soft"
          >
            Get a Quote
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-ink/20 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1.5">
            <span className="h-px bg-ink" />
            <span className="h-px bg-ink" />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-y border-ink/10 bg-paper/95 px-6 py-5 text-ink backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-[12px] font-medium tracking-[0.14em] uppercase"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-ink px-5 py-3.5 text-center text-[12px] font-semibold tracking-[0.14em] text-panel uppercase"
            >
              Get a Quote
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
