import { DatasetCard } from "@/components/data/dataset-card";
import { PageContainer, SectionHeading } from "@/components/ui/section";
import { DemoNotice } from "@/components/ui/demo-notice";
import { featuredDemoDatasets } from "@/data/demo/datasets";

export function DatasetsSection() {
  return (
    <section aria-labelledby="datasets-heading">
      <PageContainer className="py-14 sm:py-16">
        <SectionHeading
          title="Featured datasets"
          description="Dataset cards preview the fields that will travel with every record: category, geography, granularity, and provenance."
          action={{ href: "/explore", label: "Browse the catalogue" }}
        />

        <DemoNotice className="mt-6" />

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDemoDatasets.map((dataset) => (
            <li key={dataset.id}>
              <DatasetCard dataset={dataset} />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
