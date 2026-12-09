import { getLocale, getTranslations } from "next-intl/server";
import { testimonials } from "@/content/testimonials";
import { siteConfig } from "@/siteConfig";
import { loc } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { TestimonialCarousel } from "./testimonial-carousel";

/** Renders only when the flag is on AND real testimonials exist. */
export async function Testimonials() {
  if (!siteConfig.features.testimonials || testimonials.length === 0) return null;
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  return (
    <Section
      id="testimonials"
      eyebrow={t("sections.testimonials.eyebrow")}
      title={t("sections.testimonials.title")}
    >
      <TestimonialCarousel
        items={testimonials.map((x) => ({
          id: x.id,
          name: x.name,
          role: [x.role, x.org].filter(Boolean).join(", "),
          quote: loc(x.quote, locale),
          avatar: x.avatar,
          link: x.link,
        }))}
      />
    </Section>
  );
}
