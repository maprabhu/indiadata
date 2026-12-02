import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Comparisons, rankings, and trends are planned for IndiaData. Phase 1 shows the intended structure and the rules those views must follow.",
  alternates: { canonical: "/insights" },
};

const previews = [
  {
    title: "State comparisons",
    description:
      "Place two or more states side by side only when geography, period, unit, and definitions match. Incompatible series will show a visible limitation instead of a silent comparison.",
  },
  {
    title: "Rankings",
    description:
      "Rank within a single compatible series and publish the methodology with the result. No ranking will be assembled from mixed periods or mismatched geographies.",
  },
  {
    title: "Trends over time",
    description:
      "Show the period, revision status, and source for every trend. Missing points will appear as gaps, not as zero.",
  },
  {
    title: "Geographic exploration",
    description:
      "State and district views will use verified boundary data. The map preview on the homepage deliberately draws no boundaries yet.",
  },
  {
    title: "Interactive charts",
    description:
      "Every chart will carry a title, unit, period, legend, caveat, source, and a data-table alternative.",
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        title="Insights and exploration"
        description="Comparisons, rankings, and trends are planned. This page records the intended scope and the data-integrity rules those views must follow."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Insights" },
        ]}
        badge="Planned"
      />

      <PageContainer className="py-10 sm:py-12">
        <div className="rounded-card border border-dashed border-border-strong bg-white p-6">
          <h2 className="text-base font-semibold text-ink-900">
            No verified insights are available yet
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-600">
            An insight requires a verified dataset, a stated period, and
            compatible units. None of those exist in Phase 1, so this page shows
            the planned capabilities instead of invented findings, rankings, or
            comparisons.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previews.map((preview) => (
            <li
              key={preview.title}
              className="rounded-card border border-border bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-ink-900">
                  {preview.title}
                </h2>
                <span className="rounded-full border border-border bg-bg-50 px-2 py-0.5 text-[11px] font-medium text-muted-600">
                  Planned
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-600">
                {preview.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-3xl rounded-card border border-border bg-white p-6">
          <Prose>
            <h2>How an insight will be built</h2>
            <ol>
              <li>Select a dataset that has been verified and recorded.</li>
              <li>
                Confirm that the geographies, periods, units, and definitions
                are compatible.
              </li>
              <li>
                State the transformation, if any, and keep it reproducible.
              </li>
              <li>
                Present the result with its source, period, and limitations
                beside it.
              </li>
            </ol>
            <p>
              Source data, when connected, will come from the{" "}
              <a href={site.source.url} target="_blank" rel="noreferrer noopener">
                {site.source.name}
              </a>
              . IndiaData does not own the source data.
            </p>
          </Prose>
        </div>
      </PageContainer>
    </>
  );
}
