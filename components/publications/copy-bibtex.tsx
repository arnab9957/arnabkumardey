"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CopyButton({
  text,
  label,
  copiedLabel,
  toastMessage,
  variant = "outline",
}: {
  text: string;
  label: string;
  copiedLabel: string;
  toastMessage?: string;
  variant?: "outline" | "ghost" | "accent";
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (toastMessage) toast.success(toastMessage);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(text);
    }
  };

  return (
    <Button type="button" size="sm" variant={variant} onClick={copy} aria-live="polite">
      {copied ? <Check /> : <Copy />}
      {copied ? copiedLabel : label}
    </Button>
  );
}
