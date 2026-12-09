"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Form code (react-hook-form + zod) loads only when the form is about to be seen.
const ContactForm = dynamic(() => import("./contact-form").then((m) => m.ContactForm), {
  ssr: false,
});
const FreelanceForm = dynamic(() => import("./freelance-form").then((m) => m.FreelanceForm), {
  ssr: false,
});

const forms = { contact: ContactForm, freelance: FreelanceForm };

/**
 * Mounts the form when it comes within 600px of the viewport. The placeholder reserves the
 * form's rendered height (fields stack below `sm`), so mounting never shifts the page.
 */
export function LazyForm({
  kind,
  className = "min-h-[647px] sm:min-h-[459px]",
}: {
  kind: keyof typeof forms;
  className?: string;
}) {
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
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Form = forms[kind];
  return (
    <div ref={ref} className={className}>
      {show && <Form />}
    </div>
  );
}
