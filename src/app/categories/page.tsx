import type { Metadata } from "next";
import { CategoryCard } from "@/components/data/category-card";
import { PageHeader } from "@/components/layout/page-header";
import { DemoNotice } from "@/components/ui/demo-notice";
import { PageContainer } from "@/components/ui/section";
import { categories, categoryGroups } from "@/config/categories";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "The twenty planned thematic categories for Indian public data, from agriculture and health to transport and public finance.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        title="Categories"
        description="IndiaData is organised around twenty themes. One catalogue-listed dataset has an OGD connection configured; the remaining category entries are navigation previews."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Categories" },
        ]}
        badge="Navigation preview"
      />

      <PageContainer className="py-10 sm:py-12">
        <DemoNotice>
          Category names are real navigation labels. Most records they currently
          lead to are demonstration placeholders, not verified datasets. The one
          OGD-connected dataset is labelled separately in Explore.
        </DemoNotice>

        <div className="mt-10 space-y-10">
          {categoryGroups.map((group) => {
            const groupCategories = categories.filter(
              (category) => category.group === group,
            );
            return (
              <section key={group} aria-labelledby={`group-${group}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <h2
                    id={`group-${group}`}
                    className="text-lg font-semibold text-ink-900"
                  >
                    {group}
                  </h2>
                  <p className="text-xs text-muted-500">
                    {groupCategories.length} categories
                  </p>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {groupCategories.map((category) => (
                    <li key={category.slug}>
                      <CategoryCard category={category} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
