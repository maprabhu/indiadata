import type { Metadata } from "next";
import { StateCard } from "@/components/data/state-card";
import { PageHeader } from "@/components/layout/page-header";
import { Icon } from "@/components/ui/icon";
import { EmptyState } from "@/components/ui/states";
import { PageContainer } from "@/components/ui/section";
import { indianStates, regions } from "@/config/states";

export const metadata: Metadata = {
  title: "States and union territories",
  description:
    "Browse the 28 states and 8 union territories of India. State dashboards are planned for a later phase; no state-level statistics are shown in Phase 1.",
  alternates: { canonical: "/states" },
};

export default function StatesPage() {
  return (
    <>
      <PageHeader
        title="States and union territories"
        description="Browse state-based navigation for all 28 states and 8 union territories. No state dashboard or state-level statistic exists in Phase 1."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "States" },
        ]}
        badge="Navigation preview"
      />

      <PageContainer className="py-10 sm:py-12">
        <EmptyState
          title="State dashboards are not implemented yet"
          description="A state view needs verified boundary data and a compatible series for the same geography and period. Neither exists in Phase 1, so this page lists states without inventing values, rankings, or comparisons."
          icon={<Icon name="map-pin" />}
        />

        <div className="mt-10 space-y-10">
          {regions.map((region) => {
            const states = indianStates.filter(
              (state) => state.region === region,
            );
            return (
              <section
                key={region}
                id={region.toLowerCase()}
                aria-labelledby={`${region.toLowerCase()}-heading`}
                className="scroll-mt-24"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h2
                    id={`${region.toLowerCase()}-heading`}
                    className="text-lg font-semibold text-ink-900"
                  >
                    {region} region
                  </h2>
                  <p className="text-xs text-muted-500">
                    {states.length}{" "}
                    {states.length === 1 ? "territory" : "states and territories"}
                  </p>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {states.map((state) => (
                    <li key={state.slug}>
                      <StateCard state={state} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
