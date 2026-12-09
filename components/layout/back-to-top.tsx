"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTarget } from "@/lib/lenis";
import { Button } from "@/components/ui/button";

export function BackToTop({ label }: { label: string }) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        void scrollToTarget(0);
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
    >
      <ArrowUp /> {label}
    </Button>
  );
}
