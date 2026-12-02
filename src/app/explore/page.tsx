import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { DatasetSearch } from "@/components/search/dataset-search";
import { DemoNotice } from "@/components/ui/demo-notice";
import { PageContainer } from "@/components/ui/section";
import { categories, isCategorySlug } from "@/config/categories";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Explore datasets",
  description:
    "Search the Phase 1 demonstration catalogue by dataset, state, or category. No live OGD connection is active yet.",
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
  const requestedCategory =
    typeof params.category === "string" ? params.category : undefined;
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
        description="Search the Phase 1 demonstration catalogue. Every record is an illustrative placeholder: no statistics, publishers, or source identifiers are shown."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Explore" },
        ]}
        badge="Phase 1 preview"
      />

      <PageContainer className="py-10 sm:py-12">
        <DemoNotice />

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
            The category “{requestedCategory}” is not recognised, so all
            demonstration records are shown.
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
