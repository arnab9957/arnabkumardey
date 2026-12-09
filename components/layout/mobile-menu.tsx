"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { visiblePrimaryNav, visibleSecondaryNav } from "@/lib/nav";
import { siteConfig } from "@/siteConfig";
import { Button } from "@/components/ui/button";
import { NavLink } from "./nav-link";

const items = [...visiblePrimaryNav, ...visibleSecondaryNav];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("openMenu")}>
          <Menu className="size-5" />
        </Button>
      </Dialog.Trigger>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Content forceMount asChild aria-describedby={undefined}>
              <m.div
                className="bg-bg/95 fixed inset-0 z-[90] flex flex-col backdrop-blur-xl"
                initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Dialog.Title className="sr-only">{t("mainNav")}</Dialog.Title>
                <div className="flex h-18 items-center justify-end px-4 pt-2">
                  <Dialog.Close asChild>
                    <Button variant="ghost" size="icon" aria-label={t("closeMenu")}>
                      <X className="size-6" />
                    </Button>
                  </Dialog.Close>
                </div>
                <nav aria-label={t("mainNav")} className="flex-1 overflow-y-auto px-6 pb-10">
                  <ul className="space-y-1">
                    {items.map((item, i) => (
                      <m.li
                        key={item.key}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.035, duration: 0.35 }}
                      >
                        <NavLink
                          item={item}
                          onNavigate={() => setOpen(false)}
                          className="font-display text-fg hover:text-accent flex min-h-12 items-baseline gap-4 py-1.5 text-3xl font-semibold tracking-tight transition-colors"
                        >
                          <span className="text-fg-subtle font-mono text-xs">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {t(item.key)}
                        </NavLink>
                      </m.li>
                    ))}
                  </ul>
                  <p className="text-fg-subtle mt-10 font-mono text-xs">
                    {siteConfig.socials.email}
                  </p>
                </nav>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
