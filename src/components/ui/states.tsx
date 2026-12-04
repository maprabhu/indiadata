import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

type StatePanelProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  tone?: "neutral" | "error";
};

function StatePanel({
  title,
  description,
  icon,
  action,
  className,
  tone = "neutral",
}: StatePanelProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex flex-col items-center justify-center rounded-card border border-dashed px-6 py-12 text-center",
        tone === "error"
          ? "border-red-600/30 bg-red-100/40"
          : "border-border-strong bg-white",
        className,
      )}
    >
      <div
        className={cn(
          "mb-4 flex h-11 w-11 items-center justify-center rounded-full",
          tone === "error"
            ? "bg-red-100 text-red-700"
            : "bg-blue-50 text-blue-700",
        )}
        aria-hidden="true"
      >
        {icon ?? <Icon name="info" />}
      </div>
      <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-600">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function EmptyState(props: Omit<StatePanelProps, "tone">) {
  return <StatePanel {...props} icon={props.icon ?? <Icon name="grid" />} />;
}

export function NoResultsState({
  query,
  children,
}: {
  query?: string;
  children?: ReactNode;
}) {
  return (
    <StatePanel
      icon={<Icon name="search" />}
      title="No matching records"
      description={
        query
          ? `No demonstration record matches “${query}”. Try a broader term such as education, health, or rainfall.`
          : "No demonstration record matches the current filters. Try a different category."
      }
      action={children}
    />
  );
}

export function ErrorState({
  title = "This section could not load",
  description = "Something went wrong while rendering this section. No data has been substituted. Please try again.",
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <StatePanel
      tone="error"
      icon={<Icon name="alert" />}
      title={title}
      description={description}
      action={action}
    />
  );
}

export function LoadingState({
  label = "Loading",
  rows = 3,
}: {
  label?: string;
  rows?: number;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-card border border-border bg-white p-6"
    >
      <span className="sr-only">{label}</span>
      <div className="animate-pulse space-y-3" aria-hidden="true">
        <div className="h-4 w-1/3 rounded bg-border" />
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="h-3 rounded bg-border/70"
            style={{ width: `${90 - index * 12}%` }}
          />
        ))}
      </div>
    </div>
  );
}
