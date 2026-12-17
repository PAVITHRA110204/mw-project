"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { industries } from "@/lib/content";

interface IndustryMedia {
  image: string;
  alt: string;
  imageClass: string;
}

const mediaByTitle: Record<string, IndustryMedia> = {
  "Corporate offices": {
    image: "/service-glass.jpg",
    alt: "Corporate office meeting room with frosted glass partitions",
    imageClass: "object-cover object-center",
  },
  "Hospitals and clinics": {
    image: "/service-signage.jpg",
    alt: "Clean architectural wall with directional directory signage",
    imageClass: "object-cover object-[88%_45%] scale-[1.16]",
  },
  "Retail showrooms": {
    image: "/service-signage.jpg",
    alt: "Illuminated dimensional reception and retail wall signage",
    imageClass: "object-cover object-[36%_42%]",
  },
  "Educational institutions": {
    image: "/service-glass.jpg",
    alt: "Corridor glass partitions with frosted privacy and safety film",
    imageClass: "object-cover object-[22%_55%] scale-[1.12]",
  },
  "Commercial spaces": {
    image: "/service-wallpaper.jpg",
    alt: "Commercial workspace lounge and architectural feature wall",
    imageClass: "object-cover object-[65%_55%]",
  },
};

const COUNT = industries.length;
const HOLD_MS = 1000;
const SLIDE_MS = 700;

function getCircularOffset(index: number, activeIndex: number) {
  const raw = (index - activeIndex + COUNT) % COUNT;
  if (raw > COUNT / 2) return raw - COUNT;
  return raw;
}

export function IndustriesCarousel() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || paused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % COUNT);
    }, HOLD_MS + SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, paused]);

  return (
    <div
      className="mt-12 w-full overflow-hidden sm:mt-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto flex h-[470px] max-w-7xl items-center justify-center px-6 [--peek:11%] sm:h-[500px] sm:px-10 sm:[--peek:18%] md:h-[420px] md:[--peek:24%] lg:h-[450px] lg:[--peek:27%]">
        {industries.map((industry, index) => {
          const offset = getCircularOffset(index, activeIndex);
          const media = mediaByTitle[industry.title] ?? {
            image: "/service-glass.jpg",
            alt: industry.title,
            imageClass: "object-cover object-center",
          };

          const isCenter = offset === 0;
          const isAdjacent = offset === -1 || offset === 1;

          let cardStyle: CSSProperties;
          let stateClasses: string;

          if (isCenter) {
            cardStyle = { transform: "translateX(0%) scale(1)" };
            stateClasses =
              "z-30 border-panel/30 opacity-100 blur-0 shadow-[0_28px_70px_rgba(0,0,0,0.55)]";
          } else if (offset === -1) {
            cardStyle = { transform: "translateX(calc(-1 * var(--peek))) scale(0.86)" };
            stateClasses =
              "z-20 cursor-pointer border-panel/15 opacity-55 blur-[3px] hover:opacity-75";
          } else if (offset === 1) {
            cardStyle = { transform: "translateX(var(--peek)) scale(0.86)" };
            stateClasses =
              "z-20 cursor-pointer border-panel/15 opacity-55 blur-[3px] hover:opacity-75";
          } else if (offset < 0) {
            cardStyle = { transform: "translateX(calc(-2 * var(--peek))) scale(0.74)" };
            stateClasses = "pointer-events-none z-10 border-panel/10 opacity-0 blur-[6px]";
          } else {
            cardStyle = { transform: "translateX(calc(2 * var(--peek))) scale(0.74)" };
            stateClasses = "pointer-events-none z-10 border-panel/10 opacity-0 blur-[6px]";
          }

          return (
            <article
              key={industry.title}
              aria-hidden={!isCenter && !isAdjacent}
              onClick={() => {
                if (!isCenter) setActiveIndex(index);
              }}
              style={cardStyle}
              className={`absolute w-[calc(100%-3rem)] max-w-[880px] overflow-hidden rounded-[24px] border bg-ink-soft transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[calc(100%-5rem)] md:grid md:h-[410px] md:grid-cols-12 md:items-stretch lg:h-[440px] ${stateClasses}`}
            >
              <div className="relative h-[220px] w-full overflow-hidden bg-[#1e1d1b] sm:h-[250px] md:col-span-7 md:h-full">
                <Image
                  src={media.image}
                  alt={media.alt}
                  fill
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className={media.imageClass}
                  preload={index === 0}
                />
              </div>
              <div className="flex h-[240px] flex-col justify-center p-6 sm:p-8 md:col-span-5 md:h-full lg:p-10">
                <p className="text-[11px] font-medium tracking-[0.2em] text-panel/55 uppercase">
                  {String(index + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-[1.5rem] leading-[1.15] font-light tracking-[-0.03em] text-panel sm:text-[1.85rem] lg:text-[2.05rem]">
                  {industry.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-panel/75 sm:text-[15px]">
                  {industry.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl items-center justify-center gap-2.5 px-6 sm:px-10">
        {industries.map((industry, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={industry.title}
              type="button"
              aria-label={`Show ${industry.title}`}
              aria-current={active ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-1.5 transition-all duration-300 ${
                active ? "w-8 bg-panel" : "w-2.5 bg-panel/30 hover:bg-panel/60"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
