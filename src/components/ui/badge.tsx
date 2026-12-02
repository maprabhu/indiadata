import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "demo" | "planned" | "info";

const tones: Record<Tone, string> = {
  neutral: "border-border bg-white text-muted-600",
  demo: "border-saffron-500/40 bg-saffron-100 text-saffron-700",
  planned: "border-border bg-bg-50 text-muted-600",
  info: "border-blue-200 bg-blue-50 text-blue-700",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
