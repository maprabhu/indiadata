import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sources and attribution",
  description:
    "How IndiaData will record sources, attribution, units, and retrieval metadata for Indian public datasets.",
  alternates: { canonical: "/sources" },
};

export default function SourcesPage() {
  return (
    <>
      <PageHeader
        title="Sources and attribution"
        description="Where IndiaData's data will come from, and how each record will be attributed."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
          { label: "Sources" },
        ]}
      />

      <PageContainer className="py-10 sm:py-12">
        <Prose>
          <h2>Primary source</h2>
          <p>
            IndiaData is designed around the{" "}
            <a href={site.source.url} target="_blank" rel="noreferrer noopener">
              {site.source.name}
            </a>{" "}
            and its API platform at{" "}
            <a
              href={site.source.apiUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              {site.source.apiUrl}
            </a>
            . The source data remains the property of its publishers.
          </p>

          <h2>One OGD connection</h2>
          <p>
            Phase 2 connects one catalogue-listed OGD resource: daily mandi
            prices. The browser calls IndiaData&rsquo;s own server-side route; the
            server adds the API key and calls OGD. The key is never sent to the
            browser, the route accepts only that allow-listed resource, and
            fetched records are not stored. An authenticated response was observed
            on 4 December 2026; the page still states that the source does not
            promise newest-first ordering. The search on this site runs entirely
            in your browser over the demonstration collection.
          </p>

          <h2>What every record carries</h2>
          <p>Before a dataset is shown as connected, its catalogue entry records:</p>
          <ul>
            <li>Dataset and resource title, plus the source identifier.</li>
            <li>The source name and a link to the dataset page.</li>
            <li>The retrieval timestamp.</li>
            <li>Licence or terms, where the source states them.</li>
            <li>Fields, units, scale, and coverage.</li>
            <li>Update or revision information, where available.</li>
            <li>Known limitations and compatibility notes.</li>
          </ul>

          <h2>Verification status</h2>
          <p>
            A dataset is marked as API-connected only after its endpoint and
            response shape have been verified and recorded. Until then it is
            shown as planned or unavailable — never as live.
          </p>

          <h2>Corrections</h2>
          <p>
            If a source changes, a figure is revised, or an attribution is
            incomplete, the record should be corrected at the source metadata
            level rather than patched silently in the interface.
          </p>
        </Prose>
      </PageContainer>
    </>
  );
}
