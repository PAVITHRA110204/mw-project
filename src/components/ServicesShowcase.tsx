"use client";

import Image from "next/image";
import { useState } from "react";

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
    title: "Frosted Films & Glass Stickering",
    description:
      "Precision privacy films, frosted architectural bands, and custom-plotted graphics engineered for boardrooms, private cabins, and glass facades.",
    details: [
      "Dusted, frosted & gradient privacy films",
      "Precision-cut brand logos and striping",
      "Glare-reducing & safety-grade specifications",
    ],
    image: "/service-glass.jpg",
    imageAlt: "Modern corporate meeting room with frosted glass partition and etched monogram",
    imageClass: "object-cover object-center",
  },
  {
    number: "02",
    title: "Wallpaper & Wall Graphics",
    description:
      "Commercial-grade wallcoverings, textured architectural surfaces, and bespoke printed murals calibrated to exact wall elevations.",
    details: [
      "Durable commercial vinyl & textured finishes",
      "Seamless high-resolution environmental murals",
      "Site-measured artwork & colour proofing",
    ],
    image: "/service-wallpaper.jpg",
    imageAlt: "Executive room featuring geometric textured architectural wall panels",
    imageClass: "object-cover object-[20%_28%] scale-[1.15]",
  },
  {
    number: "03",
    title: "Signages & Branding",
    description:
      "Dimensional reception logos, illuminated LED lettering, and architectural wayfinding crafted to align with your brand identity and spatial finishes.",
    details: [
      "3D acrylic, brushed metal & halo-lit LED signs",
      "Reception focal marks and monolith signage",
      "Floor directories, cabin tags & wayfinding",
    ],
    image: "/service-signage.jpg",
    imageAlt: "Corporate lobby wall featuring dimensional backlit architectural signage and directory",
    imageClass: "object-cover object-center",
  },
  {
    number: "04",
    title: "Architectural Film",
    description:
      "Self-adhesive interior architectural wraps that refinish doors, columns, cabinetry, and partitions with wood, stone, or metallic textures.",
    details: [
      "Rapid surface transformation without demolition",
      "Scratch-resistant, fire-rated commercial films",
      "Clean on-site installation with zero downtime",
    ],
    image: "/service-wallpaper.jpg",
    imageAlt: "Finished corporate interior with bespoke architectural film surfaces",
    imageClass: "object-cover object-[85%_72%]",
  },
  {
    number: "05",
    title: "Custom Acrylic Solutions",
    description:
      "Laser-cut acrylic displays, layered reception plaques, room dividers, and bespoke fabricated fixtures tailored to your workspace.",
    details: [
      "Precision CNC & laser-cut acrylic fabrication",
      "Frosted, tinted & crystal-clear edge finishes",
      "Custom standoffs, frames & desk partitions",
    ],
    image: "/service-glass.jpg",
    imageAlt: "Custom fabricated acrylic panels and architectural details",
    imageClass: "object-cover object-center",
  },
];


export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = showcaseServices[activeIndex] ?? showcaseServices[0];

  return (
    <section id="services" className="w-full bg-ink px-6 pt-12 pb-20 text-panel sm:px-10 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-baseline justify-between border-b border-panel/20 pb-4">
          <div>
            <h2 className="font-display text-[2.15rem] leading-[1.05] font-light tracking-[-0.03em] text-panel sm:text-[3rem] lg:text-[3.6rem]">
              Our Services
            </h2>
            <p className="mt-3 font-display text-[1.2rem] leading-[1.45] font-light tracking-[-0.015em] text-panel sm:text-[1.4rem]">
              Thoughtfully crafted solutions. Seamlessly transformed spaces.
            </p>
          </div>
          <span className="font-display text-[1.75rem] leading-none font-light tracking-[-0.03em] text-panel sm:text-[2.4rem] lg:text-[2.85rem]">
            ({String(showcaseServices.length).padStart(2, "0")})
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <ul className="space-y-7 pt-4 lg:col-span-7 lg:space-y-9 lg:pt-8">
            {showcaseServices.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={service.number}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex w-full items-baseline gap-6 text-left transition-colors duration-300 sm:gap-12 ${isActive ? "text-panel" : "text-panel/35 hover:text-panel/75"
                      }`}
                  >
                    <span className="w-10 shrink-0 font-display text-[1.25rem] font-normal tracking-[-0.02em] sm:text-[1.5rem]">
                      {service.number}
                    </span>
                    <span className="font-display text-[1.5rem] leading-[1.2] font-normal tracking-[-0.02em] sm:text-[2rem] lg:text-[2.25rem]">
                      {service.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full max-w-[440px] overflow-hidden rounded-xl border border-panel/15 bg-panel/5">
              <Image
                key={activeService.image}
                src={activeService.image}
                alt={activeService.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className={`${activeService.imageClass} transition-opacity duration-300`}
              />
            </div>

            <p className="mt-4 max-w-[44ch] font-sans text-[14px] leading-[1.6] text-panel/80 sm:text-[14.5px]">
              {activeService.description}
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center rounded-full bg-panel px-5 py-2.5 font-sans text-[13px] font-medium tracking-[0.01em] text-ink transition-opacity hover:opacity-90"
            >
              Explore {activeService.title}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
