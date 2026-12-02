import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { demoLabel } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Visible label required wherever demonstration data is rendered.
 * See AGENTS.md §4.2 — demo data must be explicit, never implied.
 */
export function DemoDataLabel({ className }: { className?: string }) {
  return (
    <Badge tone="demo" className={cn("font-semibold", className)}>
      <Icon name="info" className="h-3.5 w-3.5" />
      {demoLabel}
    </Badge>
  );
}
