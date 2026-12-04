import type { Metadata } from "next";
import Link from "next/link";
import { LiveMandiExplorer } from "@/components/data/live-mandi-explorer";
import { PageHeader } from "@/components/layout/page-header";
import { PageContainer } from "@/components/ui/section";
import { mandiPriceDataset } from "@/data/catalogue/ogd-resources";

export const metadata: Metadata = {
  title: "Daily mandi prices",
  description:
    "Wholesale mandi price records requested from the Open Government Data Platform India through IndiaData's server-side API. Source, fields, limitations, retrieval time, and the date range of the returned rows are shown with the data.",
  alternates: { canonical: "/datasets/mandi-prices" },
};

export default function MandiPricesPage() {
  return (
    <>
      <PageHeader
        title="Daily mandi prices"
        description="One catalogue-listed OGD resource, requested on demand through IndiaData's server. It is source data, not a demonstration record. The source does not promise newest-first ordering, so check the dates shown with each page; if the server cannot authenticate, the page shows an error rather than substituting data."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/explore", label: "Explore" },
          { label: "Daily mandi prices" },
        ]}
        badge="OGD API — authenticated"
      />

      <PageContainer className="py-10 sm:py-12">
        <p className="mb-6 text-sm text-muted-600">
          <Link
            href="/explore"
            className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-600"
          >
            Back to the demonstration catalogue
          </Link>{" "}
          — the records on that page remain illustrative placeholders.
        </p>

        <LiveMandiExplorer resource={mandiPriceDataset} />
      </PageContainer>
    </>
  );
}
