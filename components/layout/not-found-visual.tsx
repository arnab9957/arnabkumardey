"use client";

import { m } from "framer-motion";

/** "404" made of drifting nodes that snap into place. */
export function NotFoundVisual() {
  const digits = ["4", "0", "4"];
  return (
    <div
      aria-hidden
      className="font-display relative flex gap-2 text-[clamp(6rem,22vw,11rem)] leading-none font-bold select-none"
    >
      {digits.map((d, i) => (
        <m.span
          key={i}
          className="text-gradient"
          initial={{
            opacity: 0,
            y: i === 1 ? -60 : 60,
            rotate: i === 1 ? 20 : -15,
            filter: "blur(8px)",
          }}
          animate={{ opacity: 1, y: [null, -8, 0], rotate: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.1 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {d}
        </m.span>
      ))}
      <m.span
        className="bg-warm absolute -top-3 -right-4 size-3 rounded-full"
        animate={{ y: [0, -14, 0], opacity: [1, 0.6, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
