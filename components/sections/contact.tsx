import { getTranslations } from "next-intl/server";
import { Clock, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/siteConfig";
import { profile } from "@/content/profile";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/brand-icons";
import { CopyButton } from "@/components/publications/copy-bibtex";
import { LazyForm } from "@/components/forms/lazy-form";
import { StatusPill } from "./status-pill";

export async function Contact({ as }: { as?: "h1" | "h2" }) {
  const t = await getTranslations();
  return (
    <Section
      id="contact"
      as={as}
      eyebrow={t("sections.contact.eyebrow")}
      title={t("sections.contact.title")}
      intro={<p>{t("contact.intro")}</p>}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
        <Reveal className="space-y-6">
          <StatusPill />
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-fg-subtle flex items-center gap-2">
                <Clock className="text-accent size-4 shrink-0" aria-hidden />
                {t("contact.timezone")}
              </dt>
              <dd className="text-fg pl-6">
                {siteConfig.timezone.label} ({siteConfig.timezone.offset})
              </dd>
            </div>
            <div>
              <dt className="text-fg-subtle flex items-center gap-2">
                <MapPin className="text-accent size-4 shrink-0" aria-hidden />
                {t("about.location")}
              </dt>
              <dd className="text-fg pl-6">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-fg-subtle flex items-center gap-2">
                <Mail className="text-accent size-4 shrink-0" aria-hidden />
                {t("contact.orEmail")}
              </dt>
              <dd className="mt-2 pl-6">
                <CopyButton
                  text={siteConfig.socials.email}
                  label={t("contact.copyEmail")}
                  copiedLabel={t("publications.copied")}
                  toastMessage={t("contact.emailCopied")}
                />
              </dd>
            </div>
          </dl>
          <div>
            <p className="text-fg-subtle mb-2 text-sm">{t("contact.socials")}</p>
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal className="gradient-border p-5 sm:p-8">
          <LazyForm kind="contact" />
        </Reveal>
      </div>
    </Section>
  );
}
