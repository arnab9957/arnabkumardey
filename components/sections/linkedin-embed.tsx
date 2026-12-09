"use client";

import { useEffect, useRef, useState } from "react";

/** LinkedIn's official embed iframe, mounted only when near the viewport. */
export function LinkedInEmbed({ urn, title }: { urn: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-[28rem] overflow-hidden rounded-xl bg-white" data-lenis-prevent>
      {show && (
        <iframe
          src={`https://www.linkedin.com/embed/feed/update/${encodeURIComponent(urn).replace(/%3A/g, ":")}`}
          title={title}
          loading="lazy"
          className="h-full w-full border-0"
          allowFullScreen
        />
      )}
    </div>
  );
}
