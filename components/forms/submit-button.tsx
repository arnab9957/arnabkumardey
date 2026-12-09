"use client";

import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitButton({
  pending,
  label,
  pendingLabel,
}: {
  pending: boolean;
  label: string;
  pendingLabel: string;
}) {
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={pending}
      className="w-full sm:w-auto"
    >
      {pending ? <Loader2 className="animate-spin" /> : <Send />}
      {pending ? pendingLabel : label}
    </Button>
  );
}
