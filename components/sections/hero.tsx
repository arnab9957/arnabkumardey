import { getTranslations } from "next-intl/server";
import { ArrowDown, ArrowRight, Download, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { siteConfig } from "@/siteConfig";
import { resumeAvailable } from "@/lib/resume";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { HeroVisual } from "@/components/three/hero-visual";
import { RotatingRoles } from "./rotating-roles";
import { StatusPill } from "./status-pill";

export async function Hero() {
  const t = await getTranslations("hero");
  const hasResume = resumeAvailable();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate -mt-[4.5rem] flex min-h-[100svh] items-center pt-24 pb-16"
    >
      <HeroVisual label={t(siteConfig.avatarModel ? "sceneLabelAvatar" : "sceneLabel")} />
      <div className="container-site">
        <div className="max-w-2xl space-y-7">
          <StatusPill />
          <div className="space-y-4">
            <p className="text-fg-muted font-mono text-sm">{t("greeting")}</p>
            <h1 id="hero-title" className="text-display">
              <span className="text-gradient">{profile.name}</span>
            </h1>
            <p className="text-fg flex items-center gap-2 font-mono text-lg font-medium sm:text-xl">
              <span className="text-warm" aria-hidden>
                &gt;
              </span>
              <RotatingRoles roles={profile.roles} />
              <span
                aria-hidden
                className="bg-accent h-[1.1em] w-[0.55ch] motion-safe:animate-pulse"
              />
            </p>
          </div>
          <p className="text-fg-muted max-w-xl text-base sm:text-lg">{t("pitch")}</p>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild variant="accent" size="lg">
                <Link href={{ pathname: "/", hash: "projects" }}>
                  {t("viewProjects")} <ArrowRight />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline" size="lg">
                {hasResume ? (
                  <a href={siteConfig.resume} download>
                    <Download /> {t("downloadResume")}
                  </a>
                ) : (
                  <Link href="/resume">
                    <Download /> {t("downloadResume")}
                  </Link>
                )}
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="primary" size="lg">
                <Link href="/contact">
                  <Sparkles /> {t("hireMe")}
                </Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
      <a
        href="#about"
        className="text-fg-subtle hover:text-accent absolute bottom-6 left-1/2 hidden min-h-11 -translate-x-1/2 flex-col items-center gap-1 text-xs transition-colors sm:flex"
      >
        {t("scroll")}
        <ArrowDown className="size-4 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}
