"use client";

import { useState } from "react";

const whyQuestions = [
  {
    number: "01",
    question: "Do you provide complete corporate interior solutions?",
    answer:
      "Yes. From frosted glass films and architectural wraps to custom signage, wall graphics, and acrylic fabrication, we deliver end-to-end surface and branding execution for corporate workspaces.",
  },
  {
    number: "02",
    question: "Can you customise designs according to our brand identity?",
    answer:
      "Every installation is tailored to your brand guidelines—matching exact colour palettes, typography, logos, and spatial finishes so your workspace feels cohesive across every zone.",
  },
  {
    number: "03",
    question: "Do you handle both materials and installation?",
    answer:
      "Yes. We source commercial-grade films, vinyls, acrylics, and hardware, fabricate everything to site measurements, and execute clean on-site installation with our own team.",
  },
  {
    number: "04",
    question: "Can you manage multiple services under one project?",
    answer:
      "Yes. You get a single point of contact coordinating glass stickering, wall graphics, signage, and architectural finishes together—eliminating vendor overlap and scheduling delays.",
  },
  {
    number: "05",
    question: "Do you work with specialised installation partners?",
    answer:
      "We collaborate with trained, specialist applicators and fabrication partners who meet strict commercial standards for precision trimming, bubble-free application, and site safety.",
  },
  {
    number: "06",
    question: "How do you ensure quality and finishing?",
    answer:
      "We conduct detailed site measurements, material proofing, and a final post-installation inspection to verify crisp edges, accurate alignment, and durable commercial-grade adhesion.",
  },
] as const;

export function WhyMwAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:py-28">
      {/* Left side: Large heading */}
      <div className="lg:col-span-5">
        <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
          Why MW
        </p>
        <h2 className="mt-3 font-display text-[2.15rem] leading-[1.02] font-light tracking-[-0.03em] text-ink uppercase sm:text-[3rem] lg:text-[3.6rem]">
          Why Choose MW?
        </h2>
        <p className="mt-5 max-w-[36ch] font-sans text-[15px] leading-[1.65] text-ink">
          What makes MW the right partner for your space?
        </p>
      </div>

      {/* Right side: Numbered accordion */}
      <div className="border-b border-line lg:col-span-7">
        {whyQuestions.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.number} className="border-t border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-baseline justify-between gap-6 py-6 text-left transition-colors hover:text-ink/75"
              >
                <span className="font-display text-[1.15rem] leading-[1.35] font-normal tracking-[-0.015em] text-ink sm:text-[1.35rem]">
                  <span className="mr-3 font-sans text-xs font-medium tracking-[0.16em] text-muted">
                    {item.number} —
                  </span>
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-sans text-lg font-light text-ink/70"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-8 font-sans text-[14.5px] leading-[1.7] text-ink sm:text-[15px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
