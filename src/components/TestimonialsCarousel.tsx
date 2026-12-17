"use client";

import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    quote:
      "MW Wraps transformed our entire reception and glass boardrooms in two days with zero disruption to our team.",
    name: "Arjun Mehta",
    role: "Workplace Lead, FinTech Corp",
  },
  {
    quote:
      "The frosted privacy films and precision-cut brand monograms look architectural—clean edges and zero bubbles.",
    name: "Priya Nair",
    role: "Facilities Head, Apex Towers",
  },
  {
    quote:
      "Having one team handle glass stickering, wall graphics, and reception signage saved us weeks of vendor coordination.",
    name: "Rohan Kapoor",
    role: "Operations Director, Studio9",
  },
  {
    quote:
      "Our showroom feature walls and illuminated LED lettering came out sharper than the 3D renders. Truly dependable.",
    name: "Sneha Iyer",
    role: "Retail Manager, Aura Living",
  },
  {
    quote:
      "They measured every cabin on site and delivered custom gradient films that balance natural light with executive privacy.",
    name: "Vikramaditya Rao",
    role: "Admin Manager, Horizon Legal",
  },
  {
    quote:
      "Architectural film wraps gave our older doors and cabinetry a brand-new timber finish without any demolition.",
    name: "Neha Sharma",
    role: "Design Lead, Orbit Coworking",
  },
  {
    quote:
      "From material proofing to final handover, MW Wraps kept every milestone on schedule and on budget.",
    name: "Karthik Subramanian",
    role: "Project Manager, Crestline",
  },
  {
    quote:
      "The custom acrylic directory and cabin tags elevated our clinic's wayfinding immediately. Patients notice the clarity.",
    name: "Dr. Ananya Verma",
    role: "Director, CarePlus Clinics",
  },
  {
    quote:
      "Clean, quiet night-shift installation so our 200-person floor was ready for business Monday morning.",
    name: "Siddharth Joshi",
    role: "IT & Facilities, NovaSoft",
  },
  {
    quote:
      "Their team matched our exact brand Pantone colours across vinyl murals and backlit lobby signage.",
    name: "Meera Krishnan",
    role: "Brand Manager, Verve Media",
  },
  {
    quote:
      "We rolled out the same frosted glass and signage spec across three regional offices—consistent quality at every site.",
    name: "Rahul Deshmukh",
    role: "VP Operations, Zenith Logistics",
  },
  {
    quote:
      "Thoughtful recommendations on matte vs. dusted films helped us cut glare in our west-facing conference rooms.",
    name: "Divya Menon",
    role: "Architect, Form & Space",
  },
  {
    quote:
      "Fast turnaround on custom laser-cut acrylic plaques and reception branding. Everything arrived ready to mount.",
    name: "Nikhil Bansal",
    role: "Founder, Kinetix Labs",
  },
  {
    quote:
      "Professional applicators, spotless cleanup, and a thorough post-installation walkthrough. Highly recommended.",
    name: "Kavita Kulkarni",
    role: "HR & Workplace, Summit Group",
  },
] as const;

const loopReviews = [...reviews, ...reviews];

function QuoteIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 36"
      fill="currentColor"
      className="h-7 w-9 text-panel"
    >
      <path d="M11 0C4.9 0 0 4.9 0 11c0 5.3 3.7 9.7 8.7 10.8-.6 4.4-2.8 8.3-6.4 11.2-.5.4-.3 1.2.4 1.1 8.9-1.1 17.3-8.1 17.3-21.1C20 4.9 16.1 0 11 0zm27 0c-6.1 0-11 4.9-11 11 0 5.3 3.7 9.7 8.7 10.8-.6 4.4-2.8 8.3-6.4 11.2-.5.4-.3 1.2.4 1.1C38.6 33 47 26 47 13 47 4.9 43.1 0 38 0z" />
    </svg>
  );
}

function FiveStars() {
  return (
    <div
      className="mt-2 flex items-center gap-1 text-[#f5c451] drop-shadow-[0_0_6px_rgba(245,196,81,0.55)]"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState<"row" | "column">("row");
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const nudgeBoostRef = useRef(0);

  useEffect(() => {
    if (viewMode !== "row") return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (!isPaused) {
            offsetRef.current += speedPxPerSec * dt;
          }

          if (Math.abs(nudgeBoostRef.current) > 0.5) {
            const step = nudgeBoostRef.current * Math.min(1, dt * 10);
            offsetRef.current += step;
            nudgeBoostRef.current -= step;
          } else {
            nudgeBoostRef.current = 0;
          }

          offsetRef.current = ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused, viewMode]);

  const nudge = (direction: -1 | 1) => {
    nudgeBoostRef.current += direction * 380;
  };

  return (
    <div>
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 border-b border-line px-6 pb-6 sm:px-10">
        <h2 className="font-display text-[2.15rem] leading-[1.02] font-light tracking-[-0.03em] text-ink uppercase sm:text-[3rem] lg:text-[3.6rem]">
          What Our
          <br />
          Clients Says
        </h2>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border border-line p-1">
            <button
              type="button"
              aria-pressed={viewMode === "row"}
              onClick={() => setViewMode("row")}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.06em] uppercase transition-colors ${
                viewMode === "row" ? "bg-ink text-panel" : "text-ink/70 hover:text-ink"
              }`}
            >
              Row
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "column"}
              onClick={() => setViewMode("column")}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.06em] uppercase transition-colors ${
                viewMode === "column" ? "bg-ink text-panel" : "text-ink/70 hover:text-ink"
              }`}
            >
              Column
            </button>
          </div>

          {viewMode === "row" && (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={() => nudge(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/70 transition-colors hover:border-ink hover:text-ink"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                onClick={() => nudge(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "row" ? (
        <div
          className="relative mt-10 overflow-hidden py-2 lg:mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
            {loopReviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="flex w-[82vw] max-w-[360px] shrink-0 flex-col justify-between rounded-2xl border border-ink/15 bg-gradient-to-br from-[#1f1f1f] via-[#0d0d0d] to-black p-6 text-panel shadow-sm sm:w-[46vw] lg:w-[360px] lg:p-7"
              >
                <div>
                  <QuoteIcon />
                  <FiveStars />
                  <p className="mt-4 font-sans text-[14.5px] leading-[1.65] text-panel/85 sm:text-[15px]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panel font-sans text-xs font-medium tracking-[0.06em] text-ink uppercase">
                    {review.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <p className="font-sans text-xs font-semibold tracking-[0.08em] text-panel uppercase">
                      {review.name}
                    </p>
                    <p className="mt-0.5 font-sans text-xs text-panel/60">{review.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-5 px-6 sm:grid-cols-2 sm:px-10 lg:mt-12 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-gradient-to-br from-[#1f1f1f] via-[#0d0d0d] to-black p-6 text-panel shadow-sm lg:p-7"
            >
              <div>
                <QuoteIcon />
                <FiveStars />
                <p className="mt-4 font-sans text-[14.5px] leading-[1.65] text-panel/85 sm:text-[15px]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panel font-sans text-xs font-medium tracking-[0.06em] text-ink uppercase">
                  {review.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold tracking-[0.08em] text-panel uppercase">
                    {review.name}
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-panel/60">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
