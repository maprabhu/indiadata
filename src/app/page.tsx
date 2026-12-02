import type { Metadata } from "next";
import Link from "next/link";
import { CategorySection } from "@/components/home/category-section";
import { DatasetsSection } from "@/components/home/datasets-section";
import { Hero } from "@/components/home/hero";
import { InsightsSection } from "@/components/home/insights-section";
import { MapSection } from "@/components/home/map-section";
import { StatesSection } from "@/components/home/states-section";
import { VisualizationSection } from "@/components/home/visualization-section";
import { Icon } from "@/components/ui/icon";
import { PageContainer } from "@/components/ui/section";

export const metadata: Metadata = {
  title: { absolute: "IndiaData — Discover India through numbers." },
  description:
    "Explore Indian public data across states, sectors, and datasets. IndiaData is an independent platform that keeps sources, units, and periods visible beside every figure.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="border-b border-border bg-white">
        <PageContainer className="flex flex-col gap-2 py-3 text-xs text-muted-600 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2">
            <Icon name="info" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <strong className="font-semibold text-ink-700">
                Independent project.
              </strong>{" "}
              IndiaData is not a government website and has no official
              affiliation.
            </span>
          </p>
          <Link
            href="/disclaimer"
            className="inline-flex min-h-8 shrink-0 items-center rounded font-medium text-blue-700 hover:underline"
          >
            Read the disclaimer
          </Link>
        </PageContainer>
      </div>

      <CategorySection />
      <MapSection />
      <VisualizationSection />
      <StatesSection />
      <DatasetsSection />
      <InsightsSection />
    </>
  );
}
