import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Small prose wrapper for explanatory pages. Keeps long-form text consistent without
 * adding a typography plugin dependency.
 */
export function Prose({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl text-sm leading-relaxed text-muted-600",
        "[&_h2]:mt-9 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink-900 [&_h2:first-child]:mt-0",
        "[&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-ink-900",
        "[&_p]:mt-3 [&_p:first-child]:mt-0",
        "[&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5",
        "[&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
        "[&_a]:font-medium [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-blue-600",
        "[&_strong]:font-semibold [&_strong]:text-ink-700",
        "[&_code]:rounded [&_code]:bg-bg-50 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_code]:text-ink-700",
        className,
      )}
    >
      {children}
    </div>
  );
}
