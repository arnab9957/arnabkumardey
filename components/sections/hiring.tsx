import { getLocale, getTranslations } from "next-intl/server";
import { Briefcase, MapPin } from "lucide-react";
import { hiringRoles } from "@/content/hiring";
import { loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { LazyForm } from "@/components/forms/lazy-form";

export async function Hiring({ as, withForm = true }: { as?: "h1" | "h2"; withForm?: boolean }) {
  const { H3, H4 } = subHeadings(as);
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  return (
    <Section
      id="hiring"
      as={as}
      eyebrow={t("sections.hiring.eyebrow")}
      title={t("sections.hiring.title")}
      intro={<p>{t("hiring.intro")}</p>}
    >
      <RevealGroup as="ul" className="grid gap-4 md:grid-cols-2">
        {hiringRoles.map((r) => (
          <RevealItem as="li" key={r.id} className="gradient-border flex flex-col gap-3 p-6">
            <H3 className="text-xl font-semibold">{r.title}</H3>
            <p className="text-fg-muted flex flex-wrap gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="size-4" aria-hidden /> {r.type}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden /> {r.location}
              </span>
            </p>
            <p className="text-fg-muted">{loc(r.description, locale)}</p>
            <H4 className="text-fg-subtle mt-2 font-mono text-xs tracking-widest uppercase">
              {t("hiring.requirements")}
            </H4>
            <ul className="text-fg-muted list-disc space-y-1 pl-5 text-sm">
              {r.requirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
            <div className="mt-auto pt-2">
              <Button asChild variant="accent" size="sm">
                {r.applyLink ? (
                  <a href={r.applyLink} target="_blank" rel="noreferrer">
                    {t("hiring.apply")}
                  </a>
                ) : (
                  <a href="#apply">{t("hiring.apply")}</a>
                )}
              </Button>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
      {withForm && (
        <Reveal className="mt-16 max-w-3xl">
          <H3 id="apply" className="mb-6 text-2xl font-semibold">
            {t("hiring.formTitle")}
          </H3>
          <div className="gradient-border p-5 sm:p-7">
            <LazyForm
              kind="hiring"
              roles={hiringRoles.map((r) => ({ id: r.id, title: r.title }))}
            />
          </div>
        </Reveal>
      )}
    </Section>
  );
}
