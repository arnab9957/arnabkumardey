"use client";

import { forwardRef } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border border-border bg-bg/60 px-4 text-base text-fg placeholder:text-fg-subtle transition-colors outline-none focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[invalid=true]:border-rose-500";

/** Turns schema error keys ("min:10") into localized messages. */
export function useErrorText() {
  const t = useTranslations("form.errors");
  return (key?: string) => {
    if (!key) return undefined;
    const [k, n] = key.split(":");
    if (k === "min") return t("min", { min: Number(n) });
    if (k === "max") return t("max", { max: Number(n) });
    if (k === "email" || k === "url" || k === "required") return t(k);
    return t("required");
  };
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
};

export function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="text-fg block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-rose-500">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, id, ...props }, ref) => (
    <input
      ref={ref}
      id={id}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={cn(control, "h-12", className)}
      {...props}
    />
  ),
);
Input.displayName = "Input";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, id, ...props }, ref) => (
    <textarea
      ref={ref}
      id={id}
      rows={6}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={cn(control, "min-h-36 resize-y py-3", className)}
      data-lenis-prevent
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean };
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, invalid, id, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        id={id}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={cn(control, "h-12 appearance-none pr-10", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="text-fg-muted pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
      />
    </div>
  ),
);
Select.displayName = "Select";

/** Off-screen honeypot. Hidden from humans and assistive tech; bots tend to fill it. */
export const Honeypot = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  (props, ref) => (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input ref={ref} type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  ),
);
Honeypot.displayName = "Honeypot";
