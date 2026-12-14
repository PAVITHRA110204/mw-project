"use client";

import { useCallback, useEffect, useState } from "react";
import { site } from "@/lib/site";

type Stage = "init" | "zoom" | "reveal" | "exit" | "done";

export function IntroOverlay() {
  const [stage, setStage] = useState<Stage>("init");

  const dismiss = useCallback(() => {
    setStage((current) => (current === "exit" || current === "done" ? current : "exit"));
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf1 = 0;
    let raf2 = 0;
    const timers: number[] = [];

    if (prefersReducedMotion) {
      raf1 = window.requestAnimationFrame(() => setStage("reveal"));
      timers.push(window.setTimeout(() => setStage("exit"), 1500));
      return () => {
        window.cancelAnimationFrame(raf1);
        timers.forEach((id) => window.clearTimeout(id));
      };
    }

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setStage("zoom");
      });
    });

    timers.push(window.setTimeout(() => setStage("reveal"), 950));
    timers.push(window.setTimeout(() => setStage("exit"), 3200));

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (stage !== "exit") return;
    const timer = window.setTimeout(() => setStage("done"), 650);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const isActive = stage !== "exit" && stage !== "done";

  useEffect(() => {
    if (!isActive) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        if (event.key === " ") event.preventDefault();
        dismiss();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isActive, dismiss]);

  if (stage === "done") return null;

  const isZoomedIn = stage !== "init";
  const isRevealed = stage === "reveal" || stage === "exit";
  const isExiting = stage === "exit";

  return (
    <div
      role="dialog"
      aria-modal={!isExiting}
      aria-label="MW Wraps intro"
      onClick={dismiss}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-black px-4 transition-opacity duration-600 ease-out sm:px-6 ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex items-center justify-center">
        <div
          className={`relative z-20 shrink-0 bg-black select-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isZoomedIn ? "scale-100 opacity-100" : "scale-[0.16] opacity-0"
          } ${isRevealed ? "pr-3 sm:pr-7" : "pr-0"}`}
        >
          <span className="block font-sans text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#e51919] drop-shadow-[0_0_28px_rgba(229,25,25,0.28)] sm:text-8xl md:text-[7rem]">
            MW
          </span>
        </div>

        <div
          className={`relative z-10 overflow-hidden transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isRevealed ? "w-[190px] sm:w-[360px] md:w-[420px]" : "w-0"
          }`}
        >
          <div
            className={`w-[190px] border-l border-[#e51919]/60 pl-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[360px] sm:pl-7 md:w-[420px] ${
              isRevealed ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <p className="font-display text-[15px] leading-[1.3] font-light tracking-[-0.025em] text-white sm:text-2xl sm:leading-[1.22] md:text-[1.75rem]">
              &ldquo;{site.introQuote}&rdquo;
            </p>
            <p className="mt-2 font-sans text-[10px] font-medium tracking-[0.18em] text-white/55 uppercase sm:text-[11px]">
              {site.name}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
        className="absolute right-6 bottom-6 border border-white/15 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] text-white/60 uppercase transition-colors hover:border-white/40 hover:text-white"
      >
        Skip
      </button>
    </div>
  );
}
