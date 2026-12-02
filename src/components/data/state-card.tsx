import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import type { IndianState } from "@/types";

export function StateCard({ state }: { state: IndianState }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
          <Icon name="map-pin" className="h-4 w-4" />
        </span>
        <Badge tone="planned">Dashboard planned</Badge>
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-snug text-ink-900">
        {state.name}
      </h3>
      <p className="mt-1 text-xs text-muted-600">
        {state.type} · {state.region} region
      </p>
      <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-500">
        No state-level data is shown in Phase 1.
      </p>
    </article>
  );
}
