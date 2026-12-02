import type { ReactNode } from "react";
import { DemoDataLabel } from "@/components/ui/demo-data-label";
import { demoNotice } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Section-level banner making the demonstration scope unmissable. Used on every
 * surface that renders demo records or demo values.
 */
export function DemoNotice({
  children = demoNotice,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-card border border-saffron-500/30 bg-saffron-100/60 p-4 sm:flex-row sm:items-start",
        className,
      )}
    >
      <DemoDataLabel className="shrink-0 self-start" />
      <p className="text-sm leading-relaxed text-ink-700">{children}</p>
    </div>
  );
}
