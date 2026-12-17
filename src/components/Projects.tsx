"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/lib/content";

type FocusState = { index: number; side: "left" | "right" } | null;

export function Projects() {
  const [isPaused, setIsPaused] = useState(false);
  const [focusedCard, setFocusedCard] = useState<FocusState>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  // Duplicate items so the track loops seamlessly when scrolling continuously to the left.
  const loopItems = useMemo(
    () => (projects.length > 1 ? [...projects, ...projects] : projects),
    [],
  );

  useEffect(() => {
    if (projects.length <= 1) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 56; // Smooth continuous scroll

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const track = trackRef.current;
      if (track && !isPaused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current += speedPxPerSec * dt;
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          }
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused]);

  const updateFocusSide = (index: number, clientX: number, target: HTMLElement) => {
    const rect = target.getBoundingClientRect();
    const side = clientX - rect.left < rect.width / 2 ? "left" : "right";
    setFocusedCard((prev) => (prev?.index === index && prev.side === side ? prev : { index, side }));
  };

  return (
    <div className="relative overflow-hidden py-2">
      <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
        {loopItems.map((project, index) => {
          const activeSide = focusedCard?.index === index ? focusedCard.side : null;
          const splitPercent = activeSide === "left" ? 100 : activeSide === "right" ? 0 : 50;

          return (
            <article
              key={`${project.title}-${index}`}
              aria-label={project.title}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                setIsPaused(false);
                setFocusedCard((prev) => (prev?.index === index ? null : prev));
              }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const side = e.clientX - rect.left < rect.width / 2 ? "left" : "right";
                setFocusedCard((prev) =>
                  prev?.index === index && prev.side === side ? null : { index, side },
                );
              }}
              className="w-[68vw] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-line bg-panel sm:w-[56vw] lg:w-[50vw]"
            >
              <div className="relative h-[280px] overflow-hidden bg-paper-alt sm:h-[380px] lg:h-[460px]">
                {/* Right / Before full background */}
                <div className="photo-before absolute inset-0" />

                {/* Left / After clipped vertically */}
                <div
                  className="photo-after absolute inset-0 transition-[clip-path] duration-500 ease-out"
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                />

                {/* Vertical divider line + center < > handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 transition-[left] duration-500 ease-out"
                  style={{ left: `${splitPercent}%` }}
                >
                  <div className="h-full w-0.5 -translate-x-1/2 bg-panel/95" />
                  <div className="absolute top-1/2 left-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-panel/95 text-xs font-semibold tracking-tighter text-ink shadow-md">
                    &lt; &gt;
                  </div>
                </div>

                {/* Top labels */}
                <span
                  className={`pointer-events-none absolute top-4 left-4 rounded-md bg-panel/95 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-ink uppercase transition-opacity duration-300 ${
                    activeSide === "right" ? "opacity-0" : "opacity-100"
                  }`}
                >
                  After
                </span>
                <span
                  className={`pointer-events-none absolute top-4 right-4 rounded-md bg-panel/95 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-ink uppercase transition-opacity duration-300 ${
                    activeSide === "left" ? "opacity-0" : "opacity-100"
                  }`}
                >
                  Before
                </span>

                {/* Bottom corner "Tap to View" labels */}
                <span
                  className={`pointer-events-none absolute bottom-4 left-4 rounded-md bg-ink/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-panel uppercase transition-opacity duration-300 ${
                    activeSide === "right" ? "opacity-0" : "opacity-100"
                  }`}
                >
                  Tap to View
                </span>
                <span
                  className={`pointer-events-none absolute right-4 bottom-4 rounded-md bg-ink/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-panel uppercase transition-opacity duration-300 ${
                    activeSide === "left" ? "opacity-0" : "opacity-100"
                  }`}
                >
                  Tap to View
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
