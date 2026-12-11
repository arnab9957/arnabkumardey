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

const HiringForm = dynamic(() => import("./hiring-form").then((m) => m.HiringForm), {
  ssr: false,
});

const forms = { contact: ContactForm, freelance: FreelanceForm };

type Props = { className?: string } & (
  { kind: keyof typeof forms } | { kind: "hiring"; roles: { id: string; title: string }[] }
);

/**
 * Mounts the form when it comes within 600px of the viewport. The placeholder reserves the
 * form's rendered height (fields stack below `sm`), so mounting never shifts the page.
 */
export function LazyForm(props: Props) {
  const { className = "min-h-[647px] sm:min-h-[459px]" } = props;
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

  let form: React.ReactNode = null;
  if (show) {
    if (props.kind === "hiring") form = <HiringForm roles={props.roles} />;
    else {
      const Form = forms[props.kind];
      form = <Form />;
    }
  }
  return (
    <div ref={ref} className={className}>
      {form}
    </div>
  );
}
