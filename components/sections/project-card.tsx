"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Link } from "@/i18n/navigation";
import type { ProjectStatus } from "@/content/types";
import { Badge, Chip } from "@/components/ui/chip";
import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";

export type ProjectCardData = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  categories: string[];
  status: ProjectStatus;
  repo?: string;
  live?: string;
};

export type ProjectCardLabels = {
  status: Record<ProjectStatus, string>;
  code: string;
  live: string;
  details: string;
  linksPending: string;
};

const statusTone = {
  research: "accent",
  "in-progress": "warm",
  completed: "muted",
  live: "success",
} as const;

export function ProjectCard({
  p,
  labels,
  headingAs: H = "h3",
}: {
  p: ProjectCardData;
  labels: ProjectCardLabels;
  headingAs?: "h2" | "h3";
}) {
  return (
    <TiltCard className="gradient-border gradient-border-hover rounded-[14px]">
      <article className="relative flex h-full flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge tone={statusTone[p.status]}>
            {p.status === "in-progress" || p.status === "live" ? (
              <span className="animate-pulse-dot size-1.5 rounded-full bg-current" aria-hidden />
            ) : null}
            {labels.status[p.status]}
          </Badge>
          <Link
            href={`/projects/${p.slug}`}
            className="text-fg-muted hover:text-accent inline-flex size-11 items-center justify-center rounded-full transition-colors after:absolute after:inset-0 after:rounded-[14px] after:content-['']"
            aria-label={`${labels.details}: ${p.title}`}
          >
            <ArrowUpRight className="size-5 transition-transform group-hover/tilt:translate-x-0.5 group-hover/tilt:-translate-y-0.5" />
          </Link>
        </div>
        <div className="space-y-1.5">
          <H className="text-xl font-semibold sm:text-2xl">{p.title}</H>
          <p className="text-accent text-sm font-medium">{p.subtitle}</p>
        </div>
        <p className="text-fg-muted flex-1 text-sm sm:text-base">{p.summary}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech">
          {p.tags.map((tag) => (
            <li key={tag}>
              <Chip>{tag}</Chip>
            </li>
          ))}
        </ul>
        {/* Buttons sit above the full-card link overlay */}
        <div className="relative z-10 flex flex-wrap gap-2 pt-1">
          {p.repo && (
            <Button asChild size="sm" variant="outline">
              <a href={p.repo} target="_blank" rel="noreferrer">
                <SiGithub /> {labels.code}
              </a>
            </Button>
          )}
          {p.live && (
            <Button asChild size="sm" variant="accent">
              <a href={p.live} target="_blank" rel="noreferrer">
                <ExternalLink /> {labels.live}
              </a>
            </Button>
          )}
          {!p.repo && !p.live && (
            <span className="text-fg-subtle text-xs">{labels.linksPending}</span>
          )}
        </div>
      </article>
    </TiltCard>
  );
}
