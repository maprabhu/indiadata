import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  description,
  action,
  as: Heading = "h2",
  className,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <Heading className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          {title}
        </Heading>
        {description ? (
          <p className="mt-2 text-base leading-relaxed text-muted-600">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg text-sm font-semibold text-blue-700 hover:text-blue-600"
        >
          {action.label}
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}
