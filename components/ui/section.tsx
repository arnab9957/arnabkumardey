import { cn } from "@/lib/utils";
import { ScrambleText } from "./scramble-text";
import { Reveal } from "./reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Standalone pages render the title as <h1>. */
  as?: "h1" | "h2";
  action?: React.ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  as = "h2",
  action,
}: Props) {
  const Heading = as;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("section-pad", className)}>
      <div className="container-site">
        <Reveal className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-accent font-mono text-xs tracking-[0.2em] uppercase">{eyebrow}</p>
            <Heading id={`${id}-title`} className="text-h2">
              <ScrambleText text={title} />
            </Heading>
            {intro && <div className="text-fg-muted">{intro}</div>}
          </div>
          {action}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/**
 * Heading tags for content inside a section: on standalone pages the section title is the h1,
 * so cards use h2/h3; on the home page (title h2) they use h3/h4. Keeps heading order sequential.
 */
export function subHeadings(as: "h1" | "h2" = "h2") {
  return as === "h1" ? ({ H3: "h2", H4: "h3" } as const) : ({ H3: "h3", H4: "h4" } as const);
}
