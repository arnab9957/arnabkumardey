import { getLocale, getTranslations } from "next-intl/server";
import { services, processSteps, faqs, pricing } from "@/content/freelance";
import { siteConfig } from "@/siteConfig";
import { loc } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/ui/section";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LazyForm } from "@/components/forms/lazy-form";

/** Home-page teaser: services + CTA. */
export async function FreelanceTeaser() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  return (
    <Section
      id="freelance"
      eyebrow={t("sections.freelance.eyebrow")}
      title={t("sections.freelance.title")}
      intro={<p>{t("freelance.intro")}</p>}
      action={
        <Button asChild variant="primary">
          <Link href="/freelance">{t("freelance.cta")} →</Link>
        </Button>
      }
    >
      <ServicesGrid locale={locale} />
    </Section>
  );
}

function ServicesGrid({ locale }: { locale: string }) {
  return (
    <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <RevealItem
          as="li"
          key={s.id}
          className="gradient-border gradient-border-hover flex flex-col gap-3 p-5"
        >
          <span className="bg-accent-soft text-accent inline-flex size-10 items-center justify-center rounded-xl">
            <TechIcon name={s.icon} className="size-5" />
          </span>
          <h3 className="text-lg font-semibold">{loc(s.title, locale)}</h3>
          <p className="text-fg-muted flex-1 text-sm">{loc(s.description, locale)}</p>
          <p className="flex flex-wrap gap-1.5">
            {s.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/** Full /freelance page body. */
export async function FreelancePageContent() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  return (
    <>
      <Section
        id="freelance"
        as="h1"
        eyebrow={t("sections.freelance.eyebrow")}
        title={t("sections.freelance.title")}
        intro={<p>{t("freelance.intro")}</p>}
      >
        <h2 className="sr-only">{t("freelance.servicesTitle")}</h2>
        <ServicesGrid locale={locale} />

        <h2 className="mt-20 mb-8 text-2xl font-semibold">{t("freelance.processTitle")}</h2>
        <RevealGroup as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <RevealItem
              as="li"
              key={step.id}
              className="border-border bg-surface/70 relative rounded-[14px] border p-5"
            >
              <span className="text-accent/70 font-mono text-3xl font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{loc(step.title, locale)}</h3>
              <p className="text-fg-muted mt-1 text-sm">{loc(step.description, locale)}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {siteConfig.features.freelancePricing && (
          <>
            <h2 className="mt-20 mb-8 text-2xl font-semibold">{t("freelance.pricingTitle")}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pricing.map((p) => (
                <li key={p.id} className="gradient-border p-6">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="font-display mt-2 text-3xl font-bold">{p.price}</p>
                  <p className="text-fg-muted mt-2 text-sm">{loc(p.description, locale)}</p>
                  <ul className="text-fg-muted mt-4 space-y-1 text-sm">
                    {p.includes.map((x) => (
                      <li key={x}>· {x}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold">{t("freelance.faqTitle")}</h2>
            <Accordion type="single" collapsible>
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger>{loc(f.q, locale)}</AccordionTrigger>
                  <AccordionContent>{loc(f.a, locale)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
          <Reveal>
            <h2 id="start" className="mb-6 text-2xl font-semibold">
              {t("freelance.formTitle")}
            </h2>
            <div className="gradient-border p-5 sm:p-7">
              <LazyForm kind="freelance" />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
