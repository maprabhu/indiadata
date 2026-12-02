import { CategoryCard } from "@/components/data/category-card";
import { PageContainer, SectionHeading } from "@/components/ui/section";
import { featuredCategories } from "@/config/categories";

export function CategorySection() {
  return (
    <section aria-labelledby="categories-heading">
      <PageContainer className="py-14 sm:py-16">
        <SectionHeading
          title="Browse by category"
          description="Twenty planned themes, from agriculture and health to transport and public finance. Eight are shown here."
          action={{ href: "/categories", label: "All categories" }}
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((category) => (
            <li key={category.slug}>
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
