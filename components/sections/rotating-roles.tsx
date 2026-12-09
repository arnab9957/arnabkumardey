"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";

export function RotatingRoles({
  roles,
  interval = 2600,
}: {
  roles: readonly string[];
  interval?: number;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), interval);
    return () => window.clearInterval(id);
  }, [roles.length, interval]);

  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom">
      {/* Screen readers get the full list once instead of a changing live region. */}
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={roles[i]}
          aria-hidden
          className="text-accent col-start-1 row-start-1 whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {roles[i]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
