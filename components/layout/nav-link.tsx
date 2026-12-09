"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { NavItem } from "@/lib/nav";
import { scrollToTarget } from "@/lib/lenis";

type Props = Omit<React.ComponentProps<"a">, "href"> & { item: NavItem; onNavigate?: () => void };

/**
 * Links to a home-page section or a route. On the home page, section links
 * smooth-scroll in place instead of navigating.
 */
export function NavLink({ item, onNavigate, onClick, children, ...rest }: Props) {
  const pathname = usePathname();
  const href = item.section ? { pathname: "/" as const, hash: item.section } : item.href;

  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (item.section && pathname === "/") {
          e.preventDefault();
          void scrollToTarget(`#${item.section}`);
          window.history.replaceState(null, "", `#${item.section}`);
        }
        onNavigate?.();
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
