"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { cn } from "@/lib/utils";
import { ProjectCard, type ProjectCardData, type ProjectCardLabels } from "./project-card";

type Filter = { id: string; label: string };

export function ProjectGrid({
  projects,
  filters,
  labels,
  filterLabel,
  emptyLabel,
  headingAs,
}: {
  projects: ProjectCardData[];
  filters: Filter[];
  labels: ProjectCardLabels;
  filterLabel: string;
  emptyLabel: string;
  headingAs?: "h2" | "h3";
}) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label={filterLabel}
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
      >
        <LayoutGroup id="project-filter">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={cn(
                "relative min-h-11 shrink-0 rounded-full border px-4 text-sm transition-colors",
                active === f.id
                  ? "text-accent-fg border-transparent"
                  : "border-border text-fg-muted hover:text-fg",
              )}
            >
              {active === f.id && (
                <m.span
                  layoutId="filter-pill"
                  className="bg-accent absolute inset-0 -z-0 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </LayoutGroup>
      </div>

      <m.ul layout className="grid gap-5 md:grid-cols-2" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <m.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard headingAs={headingAs} p={p} labels={labels} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
      {shown.length === 0 && <p className="text-fg-muted">{emptyLabel}</p>}
    </div>
  );
}
