import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { DatasetSearch } from "@/components/search/dataset-search";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { DemoNotice } from "@/components/ui/demo-notice";
import { PageContainer } from "@/components/ui/section";
import { categories, isCategorySlug } from "@/config/categories";
import { mandiPriceDataset } from "@/data/catalogue/ogd-resources";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Explore datasets",
  description:
    "Search the demonstration catalogue by dataset, state, or category. One separately labelled dataset is requested from the OGD Platform India through a server-side route; its authenticated response was observed on 2026-12-04.",
  alternates: { canonical: "/explore" },
};

type ExploreSearchParams = {
  q?: string;
  category?: string;
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<ExploreSearchParams>;
}) {
  const params = await searchParams;
  const query =
    typeof params.q === "string" ? params.q.slice(0, 120) : "";
  // Cap the parameter and never echo the raw value back into the page.
  const requestedCategory =
    typeof params.category === "string"
      ? params.category.slice(0, 64)
      : undefined;
  const category =
    requestedCategory && isCategorySlug(requestedCategory)
      ? requestedCategory
      : undefined;
  const invalidCategory =
    requestedCategory !== undefined && category === undefined;

  function filterHref(slug?: string) {
    const search = new URLSearchParams();
    if (query.trim()) search.set("q", query.trim());
    if (slug) search.set("category", slug);
    const suffix = search.toString();
    return suffix ? `/explore?${suffix}` : "/explore";
  }

  return (
    <>
      <PageHeader
        title="Explore datasets"
        description="Search the demonstration catalogue, or open the one dataset with an OGD connection configured. Demonstration records are illustrative placeholders: no statistics, publishers, or source identifiers are shown for them."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Explore" },
        ]}
        badge="Demo catalogue + OGD connection"
      />

      <PageContainer className="py-10 sm:py-12">
        <section className="rounded-card border border-blue-200 bg-blue-50 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="info">OGD API — authenticated</Badge>
            <span className="text-xs font-medium text-muted-600">
              Authenticated response observed 4 Dec 2026
            </span>
          </div>
          <h2 className="mt-3 text-lg font-semibold text-ink-900">
            {mandiPriceDataset.datasetTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-600">
            {mandiPriceDataset.description} The records are requested on demand
            through IndiaData&rsquo;s server and are not stored. The source does
            not promise newest-first ordering, so check the dates shown with each
            page of records.
          </p>
          <p className="mt-2 text-xs text-muted-500">
            Source: {mandiPriceDataset.source.name}. This is a source-data
            connection, not a demonstration record.
          </p>
          <div className="mt-4">
            <ButtonLink href="/datasets/mandi-prices" size="sm">
              View OGD records
            </ButtonLink>
          </div>
        </section>

        <div className="mt-8">
          <DemoNotice />
        </div>

        <div className="mt-8">
          <h2 className="text-sm font-semibold text-ink-900">Filter by category</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            <li>
              <Link
                href={filterHref()}
                aria-current={category ? undefined : "true"}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-sm font-medium",
                  category
                    ? "border-border bg-white text-ink-700 hover:border-blue-500 hover:text-blue-700"
                    : "border-blue-600 bg-blue-600 text-white",
                )}
              >
                All categories
              </Link>
            </li>
            {categories.map((item) => {
              const active = item.slug === category;
              return (
                <li key={item.slug}>
                  <Link
                    href={filterHref(item.slug)}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-sm font-medium",
                      active
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-border bg-white text-ink-700 hover:border-blue-500 hover:text-blue-700",
                    )}
                  >
                    {item.shortName}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {invalidCategory ? (
          <p
            role="status"
            className="mt-6 rounded-lg border border-amber-600/30 bg-amber-100/60 px-4 py-3 text-sm text-ink-700"
          >
            The category is not recognised, so all demonstration records are
            shown.
          </p>
        ) : null}

        <div className="mt-8">
          <DatasetSearch
            key={`${query}-${category ?? "all"}`}
            variant="page"
            initialQuery={query}
            category={category}
          />
        </div>
      </PageContainer>
    </>
  );
}
