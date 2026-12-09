// Renders every icon used by components/ui/tech-icon.tsx into one SVG sprite (public/icons.svg),
// so pages reference icons with <use> instead of inlining path data. Runs before dev/build.
import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as lucide from "lucide-react";
import * as si from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";
import { ICONS } from "../lib/icon-names.mjs";

const sources = { ...lucide, ...si, FaAws, VscAzure };
const symbols = Object.entries(ICONS).map(([id, component]) => {
  const Comp = sources[component];
  if (!Comp) throw new Error(`Unknown icon component ${component} for "${id}"`);
  const markup = renderToStaticMarkup(createElement(Comp, {}));
  const open = markup.match(/^<svg([^>]*)>/)[1];
  const inner = markup.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const viewBox = open.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 24 24";
  // Keep paint attributes (fill/stroke…) on a <g>; drop sizing, classes and xmlns.
  const paint = open
    .replace(/\s(xmlns|width|height|class|viewBox|style|aria-hidden)="[^"]*"/g, "")
    .trim();
  return `<symbol id="${id}" viewBox="${viewBox}"><g ${paint}>${inner}</g></symbol>`;
});
writeFileSync(
  "public/icons.svg",
  `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>\n`,
);
console.log(`icons.svg: ${symbols.length} symbols`);
