import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download, FileWarning } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { asLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { resumeAvailable } from "@/lib/resume";
import { siteConfig } from "@/siteConfig";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({ locale, path: "/resume", title: t("resume.title") });
}

export default async function ResumePage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("resume");
  const has = resumeAvailable();

  return (
    <PageShell>
      <section className="container-site section-pad space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-h2">{t("title")}</h1>
          {has && (
            <Button asChild variant="primary">
              <a href={siteConfig.resume} download>
                <Download /> {t("download")}
              </a>
            </Button>
          )}
        </div>
        {has ? (
          <object
            data={`${siteConfig.resume}#view=FitH`}
            type="application/pdf"
            className="border-border bg-surface h-[80svh] w-full rounded-[14px] border"
          >
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-fg-muted">{t("fallback")}</p>
              <Button asChild variant="accent">
                <a href={siteConfig.resume} download>
                  <Download /> {t("download")}
                </a>
              </Button>
            </div>
          </object>
        ) : (
          // TODO (owner): add /public/Arnab_Kumar_Dey_Resume.pdf (a version WITHOUT your phone number).
          <div className="border-border flex flex-col items-center gap-4 rounded-[14px] border border-dashed p-12 text-center">
            <FileWarning className="text-warm size-8" aria-hidden />
            <p className="text-fg-muted max-w-md">{t("missing")}</p>
            <Button asChild variant="outline">
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin /> LinkedIn
              </a>
            </Button>
          </div>
        )}
      </section>
    </PageShell>
  );
}
