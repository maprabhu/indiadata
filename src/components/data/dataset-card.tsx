import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { getCategory } from "@/config/categories";
import type { DemoDataset } from "@/types";

/**
 * Dataset card for the demonstration catalogue. It intentionally shows no publisher
 * date, statistic, or source identifier: those require verified OGD metadata.
 */
export function DatasetCard({ dataset }: { dataset: DemoDataset }) {
  const category = getCategory(dataset.category);

  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-surface p-5 transition-colors hover:border-border-strong">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="demo">Demo record</Badge>
        {category ? (
          <Link
            href={`/explore?category=${category.slug}`}
            className="inline-flex min-h-7 items-center rounded-full border border-border bg-bg-50 px-2.5 py-0.5 text-xs font-medium text-muted-600 hover:border-blue-500 hover:text-blue-700"
          >
            {category.shortName}
          </Link>
        ) : null}
      </div>

      <h3 className="mt-3 text-base font-semibold leading-snug text-ink-900">
        {dataset.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-600">
        {dataset.summary}
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
        <div>
          <dt className="text-muted-500">Geography</dt>
          <dd className="mt-0.5 font-medium text-ink-700">{dataset.geography}</dd>
        </div>
        <div>
          <dt className="text-muted-500">Granularity</dt>
          <dd className="mt-0.5 font-medium text-ink-700">
            {dataset.granularity}
          </dd>
        </div>
      </dl>

      <p className="mt-4 flex items-start gap-1.5 text-xs leading-relaxed text-muted-500">
        <Icon name="info" className="mt-0.5 h-3.5 w-3.5" />
        Demonstration record — not a real dataset. Only verified datasets have
        detail pages.
      </p>
    </article>
  );
}
