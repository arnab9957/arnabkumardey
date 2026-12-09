import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Space_Grotesk,
} from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

// Script fonts: not preloaded; only the active locale's class is applied, so the
// browser only downloads Bengali or Devanagari glyphs on those locales.
// display "optional": metric-matched fallbacks are impossible for these scripts (glyphs come from
// a system font), so a late swap would shift the page. If the font isn't ready for first paint the
// system font (Noto on Android, Nirmala UI on Windows) is kept; later visits use the cached font.
const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto",
  weight: ["400", "500", "600", "700"],
  display: "optional",
  preload: false,
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto",
  weight: ["400", "500", "600", "700"],
  display: "optional",
  preload: false,
});

export function fontClasses(locale: string) {
  const script =
    locale === "bn" ? notoBengali.variable : locale === "hi" ? notoDevanagari.variable : "";
  return [inter.variable, spaceGrotesk.variable, jetbrains.variable, script]
    .filter(Boolean)
    .join(" ");
}
