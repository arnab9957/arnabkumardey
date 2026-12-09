import { FaLinkedin } from "react-icons/fa6";
import { SiGeeksforgeeks, SiGithub, SiLeetcode } from "react-icons/si";
import { Code2, Mail } from "lucide-react";
import type { IconType } from "react-icons";
import { siteConfig } from "@/siteConfig";

export type SocialKey = keyof typeof siteConfig.socials;

export const socialMeta: Record<SocialKey, { label: string; icon: IconType | typeof Mail }> = {
  github: { label: "GitHub", icon: SiGithub },
  linkedin: { label: "LinkedIn", icon: FaLinkedin },
  leetcode: { label: "LeetCode", icon: SiLeetcode },
  neetcode: { label: "NeetCode", icon: Code2 },
  gfg: { label: "GeeksforGeeks", icon: SiGeeksforgeeks },
  email: { label: "Email", icon: Mail },
};

/** Socials with a URL set, in display order. Email becomes a mailto: link. */
export function activeSocials(
  keys: SocialKey[] = ["github", "linkedin", "leetcode", "neetcode", "gfg"],
) {
  return keys
    .filter((k) => Boolean(siteConfig.socials[k]))
    .map((k) => ({
      key: k,
      ...socialMeta[k],
      href: k === "email" ? `mailto:${siteConfig.socials.email}` : siteConfig.socials[k],
    }));
}

export function SocialLinks({ keys, className }: { keys?: SocialKey[]; className?: string }) {
  return (
    <ul className={className ?? "flex flex-wrap gap-1"}>
      {activeSocials(keys).map(({ key, label, icon: Icon, href }) => (
        <li key={key}>
          <a
            href={href}
            target={key === "email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="text-fg-muted hover:bg-surface-2 hover:text-accent inline-flex size-11 items-center justify-center rounded-full transition-colors"
          >
            <Icon className="size-[1.15rem]" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
