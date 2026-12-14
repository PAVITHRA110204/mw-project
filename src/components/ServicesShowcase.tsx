"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  details: readonly string[];
  image: string;
  imageAlt: string;
  imageClass: string;
}

const showcaseServices: readonly ServiceItem[] = [
  {
    number: "01",
    title: "Glass Stickering & Frosted Films",
    description:
      "Precision privacy films, frosted architectural bands, and custom-plotted graphics engineered for boardrooms, private cabins, and glass facades.",
    details: [
      "Dusted, frosted & gradient privacy films",
      "Precision-cut brand logos and striping",
      "Glare-reducing & safety-grade specifications",
      "Clean, bubble-free on-site application",
    ],
    image: "/service-glass.jpg",
    imageAlt: "Modern corporate meeting room with frosted glass partition and etched monogram",
    imageClass: "object-cover object-center",
  },
  {
    number: "02",
    title: "Signages & Branding",
    description:
      "Dimensional reception logos, illuminated LED lettering, and architectural wayfinding crafted to align with your brand identity and spatial finishes.",
    details: [
      "3D acrylic, brushed metal & halo-lit LED signs",
      "Reception focal marks and monolith signage",
      "Floor directories, cabin tags & wayfinding",
      "Unified brand expression across every zone",
    ],
    image: "/service-signage.jpg",
    imageAlt: "Corporate lobby wall featuring dimensional backlit architectural signage and directory",
    imageClass: "object-cover object-center",
  },
  {
    number: "03",
    title: "Wallpapers & Wall Graphics",
    description:
      "Commercial-grade wallcoverings, textured architectural surfaces, and bespoke printed murals calibrated to exact wall elevations.",
    details: [
      "Durable commercial vinyl & textured finishes",
      "Seamless high-resolution environmental murals",
      "Site-measured artwork & colour proofing",
      "Precision trimming around trims and outlets",
    ],
    image: "/service-wallpaper.jpg",
    imageAlt: "Executive room featuring geometric textured architectural wall panels",
    imageClass: "object-cover object-[20%_28%] scale-[1.15]",
  },
  {
    number: "04",
    title: "Corporate Interior Solutions",
    description:
      "Complete workspace surface execution — combining modular partitions, custom fabrication, and finish coordination under one accountable team.",
    details: [
      "Acoustic glass & solid partition integration",
      "Made-to-measure panels and custom millwork",
      "Single-point specialist vendor management",
      "Scheduled installation for live workplaces",
    ],
    image: "/service-wallpaper.jpg",
    imageAlt: "Finished corporate interior with bespoke partitions, lighting, and seating",
    imageClass: "object-cover object-[85%_72%]",
  },
];

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let frameId = 0;

    function updateClosestToCenter() {
      const targetY = window.innerHeight * 0.6;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((element, index) => {
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distance = Math.abs(itemCenter - targetY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      setActiveIndex((current) => (current === bestIndex ? current : bestIndex));
    }

    function scheduleUpdate() {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateClosestToCenter();
      });
    }

    const observer = new IntersectionObserver(
      () => {
        scheduleUpdate();
      },
      {
        rootMargin: "-25% 0px -30% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    itemRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  function scrollToService(index: number) {
    const element = itemRefs.current[index];
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const activeService = showcaseServices[activeIndex];

  return (
    <section id="services" className="w-full bg-[#2e1917] px-6 py-20 text-[#f6ede0] sm:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="md:grid md:grid-cols-12 md:items-start md:gap-12 lg:gap-20">
          <div className="md:col-span-6 lg:col-span-5">
            <div className="relative bg-[#2e1917] pb-8 md:sticky md:top-[74px] md:z-20 md:pt-1 md:pb-4">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#cbb89f] uppercase">
                What we deliver
              </p>
              <h2 className="mt-2 font-display text-[2rem] leading-[1.06] font-light tracking-[-0.035em] text-[#f6ede0] sm:text-[2.5rem] lg:text-[2.85rem]">
                Our Services
              </h2>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-8 hidden h-8 bg-gradient-to-b from-[#2e1917] to-transparent md:block"
              />
            </div>

            <div className="space-y-20 md:space-y-0">
              {showcaseServices.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <article
                    key={service.number}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    className={`transition-all duration-700 ease-out md:flex md:flex-col md:justify-center ${
                      index === 0 ? "md:min-h-[64vh] md:pt-14 md:pb-12" : "md:min-h-[78vh] md:pt-24 md:pb-16"
                    } ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "opacity-100 md:translate-y-2 md:opacity-25"
                    }`}
                  >
                    <div className="relative mb-7 aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#221210] md:hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="100vw"
                        className={service.imageClass}
                      />
                    </div>

                    <p className="font-display text-[13px] font-medium tracking-[0.22em] text-[#cbb89f]">
                      {service.number}
                    </p>

                    <h3 className="mt-4 font-display text-[1.75rem] leading-[1.14] font-light tracking-[-0.03em] text-[#f6ede0] sm:text-[2.15rem] lg:text-[2.45rem]">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-[#dfd0bc]">
                      {service.description}
                    </p>

                    <ul className="mt-7 space-y-2.5">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-[14px] leading-[1.5] text-[#ece0cf]"
                        >
                          <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#cbb89f]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="hidden md:sticky md:top-24 md:col-span-6 md:block lg:top-28 lg:col-span-7">
            <div className="relative h-[min(76vh,660px)] w-full overflow-hidden rounded-[24px] bg-[#221210] shadow-[0_24px_60px_rgba(15,8,7,0.45)]">
              {showcaseServices.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={service.number}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "pointer-events-none z-0 scale-[1.03] opacity-0"
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 50vw"
                      className={service.imageClass}
                      preload={index === 0}
                    />
                  </div>
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#1b0e0d]/90 via-[#1b0e0d]/40 to-transparent px-6 pt-20 pb-6 lg:px-8 lg:pb-7">
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] text-[#dfd0bc] uppercase">
                      {activeService.number} / {String(showcaseServices.length).padStart(2, "0")}
                    </p>
                    <p className="mt-1.5 font-display text-[1.25rem] leading-[1.2] font-normal tracking-[-0.02em] text-[#f6ede0] lg:text-[1.45rem]">
                      {activeService.title}
                    </p>
                  </div>

                  <div className="pointer-events-auto flex items-center gap-2">
                    {showcaseServices.map((service, index) => {
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={service.number}
                          type="button"
                          aria-label={`View ${service.title}`}
                          aria-current={isActive ? "step" : undefined}
                          onClick={() => scrollToService(index)}
                          className={`h-1.5 transition-all duration-300 ${
                            isActive ? "w-7 bg-[#f6ede0]" : "w-2.5 bg-[#f6ede0]/40 hover:bg-[#f6ede0]/70"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
