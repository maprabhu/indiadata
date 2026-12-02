import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "IndiaData is an independent project, not a government website. Phase 1 contains demonstration content only.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        title="Disclaimer"
        description="Independence, demonstration content, and the limits of what this site currently shows."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Disclaimer" },
        ]}
      />

      <PageContainer className="py-10 sm:py-12">
        <Prose>
          <h2>No official affiliation</h2>
          <p>{site.independence}</p>
          <p>
            IndiaData does not use government emblems, seals, or insignia, and it
            does not imitate the official OGD portal.
          </p>

          <h2>Demonstration content</h2>
          <p>
            Phase 1 contains a demonstration catalogue and synthetic chart
            values. These are labelled in the interface. They are not real
            statistics, not real datasets, and must not be cited, quoted, or used
            for any decision.
          </p>

          <h2>No advice</h2>
          <p>
            Nothing on IndiaData is financial, legal, medical, or policy advice.
            The platform presents public data for exploration and does not
            recommend a course of action.
          </p>

          <h2>Source data</h2>
          <p>
            When datasets are connected, the data will remain the property of its
            original publishers. IndiaData will attribute each source and follow
            its licence and terms. IndiaData does not warrant that source data is
            accurate, complete, or current.
          </p>

          <h2>No warranty</h2>
          <p>
            This preview is provided as-is. Features may change or be removed
            before a public launch.
          </p>
        </Prose>
      </PageContainer>
    </>
  );
}
