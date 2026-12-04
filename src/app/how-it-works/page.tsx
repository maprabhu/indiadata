import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How IndiaData discovers, verifies, and presents Indian public datasets, and what is currently implemented.",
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
              body: "Once a dataset is verified, its values are requested on demand through the server-side API layer. Provenance, units, and limitations are shown beside the figure. Missing values are never converted to zero.",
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
            <h2>What is implemented now</h2>
            <ul>
              <li>The application shell, design tokens, and responsive layout.</li>
              <li>Navigation, route shells, and reusable components.</li>
              <li>A labelled demonstration catalogue and local search.</li>
              <li>
                One catalogue-listed OGD resource requested on demand through a
                server-side route, with source attribution, limitations, the date
                range of the returned rows, and an explicit ordering caveat.
              </li>
              <li>Automated browser tests, API tests, and accessibility basics.</li>
            </ul>
            <h2>What is not included yet</h2>
            <ul>
              <li>
                Only one OGD-connected dataset; the rest of the catalogue remains
                demonstration content.
              </li>
              <li>No database and no stored or historical dataset records.</li>
              <li>No state dashboards, comparisons, rankings, or real charts.</li>
              <li>
                No production-grade rate limiting; that needs an external
                service and is documented as a limitation.
              </li>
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
