import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "IndiaData is an independent public-data exploration platform. It is not a government website and has no official affiliation.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About IndiaData"
        description="An independent platform for discovering, exploring, and comparing Indian public datasets."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "About" },
        ]}
      />

      <PageContainer className="py-10 sm:py-12">
        <Prose>
          <h2>What IndiaData is</h2>
          <p>
            IndiaData is an independent project that makes Indian government
            datasets easier to discover, explore, compare, and understand. It is
            built around a simple idea: a number is only useful when you can see
            where it came from, what it measures, and what it leaves out.
          </p>
          <p>
            The intended primary source is the{" "}
            <a href={site.source.url} target="_blank" rel="noreferrer noopener">
              {site.source.name}
            </a>
            . IndiaData does not own or claim ownership of that data.
          </p>

          <h2>What IndiaData is not</h2>
          <ul>
            <li>
              It is not a government website, and it does not imply official
              affiliation or endorsement.
            </li>
            <li>
              It is not a data warehouse or a permanent archive of dataset
              records.
            </li>
            <li>
              It is not a general-purpose business-intelligence tool or a SQL
              workbench.
            </li>
            <li>
              It is not a source of financial, legal, medical, or policy advice.
            </li>
          </ul>

          <h2>Where the project is now</h2>
          <p>
            Phase 1 established the frontend foundation: the visual identity,
            navigation, reusable components, route structure, and testing setup.
            Phase 2 adds one catalogue-listed OGD resource, daily mandi prices,
            requested on demand through IndiaData&rsquo;s server; an authenticated
            response was observed on 4 December 2026. The page states that the
            source does not promise newest-first ordering. The catalogue you can
            search remains a clearly labelled demonstration collection.
          </p>
          <p>
            Demonstration records are not verified statistics. The OGD-connected
            dataset is labelled separately and carries its source name, source URL,
            resource identifier, fields, limitations, and retrieval time. Licence
            or terms are shown only where the source states them.
          </p>

          <h2>Principles</h2>
          <h3>Provenance travels with the data</h3>
          <p>
            Source metadata belongs next to the figure, not only in a footer.
            A citation that is hard to find is not a citation.
          </p>
          <h3>Missing is not zero</h3>
          <p>
            Missing, suppressed, not-applicable, and not-yet-retrieved values are
            shown distinctly. Charts skip missing points or show a gap rather
            than plotting them at zero.
          </p>
          <h3>Units and periods stay visible</h3>
          <p>
            Original units and scale are preserved. Any conversion is documented
            and reproducible.
          </p>
          <h3>Comparisons are checked first</h3>
          <p>
            Datasets are compared only when geography, period, unit, population
            basis, and field definitions match. Otherwise the limitation is
            explained in the interface.
          </p>

          <h2>Independence</h2>
          <p>{site.independence}</p>
        </Prose>
      </PageContainer>
    </>
  );
}
