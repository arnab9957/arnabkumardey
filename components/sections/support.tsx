import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Coffee, Heart } from "lucide-react";
import { donationsVisible, siteConfig } from "@/siteConfig";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

/** Hidden unless the donations flag is on and at least one link/QR is configured. */
export async function Support() {
  if (!donationsVisible) return null;
  const t = await getTranslations();
  const { buyMeACoffee, githubSponsors, upiQr } = siteConfig.donation;
  return (
    <Section
      id="support"
      eyebrow={t("sections.support.eyebrow")}
      title={t("sections.support.title")}
      intro={<p>{t("support.intro")}</p>}
    >
      <div className="flex flex-wrap items-center gap-6">
        {buyMeACoffee && (
          <Button asChild variant="primary">
            <a href={buyMeACoffee} target="_blank" rel="noreferrer">
              <Coffee /> {t("support.coffee")}
            </a>
          </Button>
        )}
        {githubSponsors && (
          <Button asChild variant="outline">
            <a href={githubSponsors} target="_blank" rel="noreferrer">
              <Heart /> {t("support.sponsors")}
            </a>
          </Button>
        )}
        {upiQr && (
          <figure className="border-border rounded-[14px] border bg-white p-3">
            <Image src={upiQr} alt={t("support.upiAlt")} width={160} height={160} />
            <figcaption className="mt-2 text-center text-xs text-slate-700">
              {t("support.upi")}
            </figcaption>
          </figure>
        )}
      </div>
    </Section>
  );
}
