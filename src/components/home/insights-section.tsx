import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { PageContainer, SectionHeading } from "@/components/ui/section";
import type { IconName } from "@/types";

const previews: Array<{
  title: string;
  description: string;
  icon: IconName;
}> = [
  {
    title: "Compare states",
    description:
      "Put compatible series side by side, with a visible note when geography, period, or units differ.",
    icon: "scale",
  },
  {
    title: "Read rankings",
    description:
      "Rank only within a single compatible series, and show the methodology next to the result.",
    icon: "chart",
  },
  {
    title: "Follow trends",
    description:
      "Read change over time with the period, revision status, and source attached to the chart.",
    icon: "layers",
  },
];

export function InsightsSection() {
  return (
    <section
      aria-labelledby="insights-heading"
      className="border-y border-border bg-white"
    >
      <PageContainer className="py-14 sm:py-16">
        <SectionHeading
          title="Insights and exploration"
          description="Comparisons, rankings, and trends are planned. Phase 1 establishes the layout and the honesty rules they must follow."
          action={{ href: "/insights", label: "Insights preview" }}
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previews.map((preview) => (
            <li key={preview.title}>
              <Link
                href="/insights"
                className="group flex h-full flex-col rounded-card border border-border bg-bg-50 p-5 hover:border-blue-500"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon name={preview.icon} />
                  </span>
                  <Badge tone="planned">Planned</Badge>
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink-900">
                  {preview.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-600">
                  {preview.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-700">
                  View the preview
                  <Icon
                    name="arrow-right"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
