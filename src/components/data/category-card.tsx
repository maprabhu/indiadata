import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/explore?category=${category.slug}`}
      className="group flex h-full flex-col rounded-card border border-border bg-surface p-4 transition-colors hover:border-blue-500 hover:bg-blue-50/40"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 group-hover:bg-blue-100">
        <Icon name={category.icon} />
      </span>
      <span className="mt-3 text-sm font-semibold leading-snug text-ink-900">
        {category.name}
      </span>
      <span className="mt-1 flex-1 text-xs leading-relaxed text-muted-600">
        {category.description}
      </span>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-700">
        View demo records
        <Icon
          name="arrow-right"
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
