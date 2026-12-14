"use client";

import { useMemo, useState } from "react";
import { projectCategories, projects } from "@/lib/content";

type Category = (typeof projectCategories)[number];

export function Projects() {
  const [category, setCategory] = useState<Category>("All");
  const [position, setPosition] = useState(58);

  const visible = useMemo(
    () => (category === "All" ? projects : projects.filter((project) => project.category === category)),
    [category],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {projectCategories.map((item) => {
          const active = item === category;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item)}
              className={`shrink-0 px-3 py-2 text-sm transition-colors ${active ? "bg-ink text-panel" : "bg-panel text-ink ring-1 ring-line hover:ring-ink/35"
                }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) =>
          project.compare ? (
            <article key={project.title} className="border border-line bg-panel md:col-span-2">
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="photo-after absolute inset-0" />
                <div
                  className="photo-before absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                />
                <div className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
                  <div className="h-full w-px -translate-x-1/2 bg-panel" />
                </div>
                <span className="pointer-events-none absolute top-3 left-3 bg-panel/95 px-2 py-1 text-[10px] font-medium tracking-[0.14em] text-ink uppercase">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 bg-ink/85 px-2 py-1 text-[10px] font-medium tracking-[0.14em] text-panel uppercase">
                  After
                </span>
                <label className="absolute inset-x-0 bottom-0 px-4 pb-4">
                  <span className="sr-only">Compare before and after</span>
                  <input
                    type="range"
                    min={8}
                    max={92}
                    value={position}
                    onChange={(event) => setPosition(Number(event.target.value))}
                    className="w-full cursor-ew-resize accent-panel"
                  />
                </label>
              </div>
              <ProjectMeta title={project.title} category={project.category} note="Before-and-after placeholder" />
            </article>
          ) : (
            <article key={project.title} className="border border-line bg-panel">
              <div className={`relative aspect-[4/3] ${frameTone(project.category)}`}>
                <span className="absolute bottom-3 left-3 bg-panel/95 px-2 py-1 text-[10px] font-medium tracking-[0.14em] text-ink uppercase">
                  Replace image
                </span>
              </div>
              <ProjectMeta title={project.title} category={project.category} note={project.note} />
            </article>
          ),
        )}
      </div>
    </div>
  );
}

function ProjectMeta({ title, category, note }: { title: string; category: string; note: string }) {
  return (
    <div className="px-4 py-4">
      <p className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">{category}</p>
      <h3 className="mt-1.5 font-display text-[1.2rem] leading-[1.25] font-normal tracking-[-0.02em]">{title}</h3>
      <p className="mt-1 text-[15px] leading-[1.45] text-muted">{note}</p>
    </div>
  );
}

function frameTone(category: string) {
  switch (category) {
    case "Hospitals and clinics":
      return "bg-[#e3dfd6]";
    case "Retail showrooms":
      return "bg-[#262523]";
    case "Educational institutions":
      return "bg-[#dcd7cc]";
    case "Commercial spaces":
      return "bg-[#302e2b]";
    default:
      return "bg-[#e7e3da]";
  }
}
