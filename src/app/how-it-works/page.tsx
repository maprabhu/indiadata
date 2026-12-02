import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How IndiaData discovers, verifies, and presents Indian public datasets, and what Phase 1 currently includes.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        title="How it works"
        description="From discovery to display: the four steps every dataset goes through before it is shown as connected."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
          { label: "How it works" },
        ]}
      />

      <PageContainer className="py-10 sm:py-12">
        <ol className="space-y-4">
          {[
            {
              title: "1. Discover",
              body: "A dataset is located on the OGD Platform India. Its title, identifier, coverage, and available resources are noted — without assuming the API is available.",
            },
            {
              title: "2. Verify",
              body: "The endpoint and response shape are checked against the source. Fields, units, periods, and geography are recorded. A dataset that cannot be verified stays unconnected.",
            },
            {
              title: "3. Present",
              body: "Verified values are fetched on demand through the server-side API layer. Provenance, units, and limitations are shown beside the figure. Missing values are never converted to zero.",
            },
            {
              title: "4. Cite",
              body: "Every data surface links to its source dataset and records the retrieval time and licence where available. IndiaData never claims ownership of source data.",
            },
          ].map((step) => (
            <li
              key={step.title}
              className="rounded-card border border-border bg-white p-5 sm:p-6"
            >
              <h2 className="text-base font-semibold text-ink-900">
                {step.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-600">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-card border border-border bg-white p-6">
          <Prose>
            <h2>What Phase 1 includes</h2>
            <ul>
              <li>The application shell, design tokens, and responsive layout.</li>
              <li>Navigation, route shells, and reusable components.</li>
              <li>A labelled demonstration catalogue and local search.</li>
              <li>Automated browser tests and accessibility basics.</li>
            </ul>
            <h2>What Phase 1 does not include</h2>
            <ul>
              <li>No live OGD API connection and no API key.</li>
              <li>No database and no stored dataset records.</li>
              <li>No state dashboards, comparisons, rankings, or real charts.</li>
              <li>No claim that any dataset is live or verified.</li>
            </ul>
            <p>
              Source data, when connected, will come from the{" "}
              <a href={site.source.url} target="_blank" rel="noreferrer noopener">
                {site.source.name}
              </a>
              .
            </p>
          </Prose>
        </div>
      </PageContainer>
    </>
  );
}
