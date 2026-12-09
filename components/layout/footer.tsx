import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { visiblePrimaryNav, visibleSecondaryNav } from "@/lib/nav";
import { siteConfig } from "@/siteConfig";
import { formatDate } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/brand-icons";
import { NavLink } from "./nav-link";
import { BackToTop } from "./back-to-top";

export async function Footer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const built = (process.env.NEXT_PUBLIC_BUILD_DATE ?? new Date().toISOString()).slice(0, 10);

  return (
    <footer className="border-border bg-bg-elevated/60 relative border-t">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Link href="/" className="font-display inline-flex items-center gap-2 text-lg font-bold">
            <span className="bg-accent text-accent-fg inline-flex size-8 items-center justify-center rounded-lg font-mono text-xs">
              AKD
            </span>
            {siteConfig.name}
          </Link>
          <p className="text-fg-muted max-w-xs text-sm">{t("hero.pitch")}</p>
          <SocialLinks keys={["github", "linkedin", "leetcode", "neetcode", "gfg", "email"]} />
        </div>
        <FooterColumn title={t("footer.navigate")}>
          {visiblePrimaryNav.map((item) => (
            <li key={item.key}>
              <NavLink item={item} className="footer-link">
                {t(`nav.${item.key}`)}
              </NavLink>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title={t("footer.more")}>
          {visibleSecondaryNav.map((item) => (
            <li key={item.key}>
              <NavLink item={item} className="footer-link">
                {t(`nav.${item.key}`)}
              </NavLink>
            </li>
          ))}
        </FooterColumn>
        <div className="space-y-4">
          <h2 className="text-fg-subtle font-mono text-xs tracking-widest uppercase">
            {t("footer.connect")}
          </h2>
          <p className="text-fg-muted text-sm">
            {siteConfig.timezone.label} ({siteConfig.timezone.offset})
          </p>
          <BackToTop label={t("footer.backToTop")} />
        </div>
      </div>
      <div className="border-border border-t">
        <div className="container-site text-fg-subtle flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date(built).getFullYear()} {siteConfig.name}. {t("footer.rights")}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>{t("footer.builtWith")}</span>
            <span>
              {t("footer.lastUpdated")}:{" "}
              <time dateTime={built}>{formatDate(built, locale, { day: true })}</time>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="text-fg-subtle font-mono text-xs tracking-widest uppercase">{title}</h2>
      <ul className="space-y-0.5 text-sm">{children}</ul>
    </div>
  );
}
