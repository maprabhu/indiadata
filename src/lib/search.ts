import { demoDatasets } from "@/data/demo/datasets";
import type { DemoDataset } from "@/types";

/**
 * Front-end search over the demonstration catalogue only.
 *
 * This is intentionally not an API client: it never contacts OGD and never leaves the
 * browser bundle. The dataset collection is static and clearly labelled as demo data.
 */
export function searchDemoDatasets(
  query: string,
  options: { category?: string; limit?: number } = {},
): DemoDataset[] {
  const { category, limit } = options;
  const normalized = query.trim().slice(0, 200).toLowerCase();
  const terms = normalized.split(/\s+/).filter(Boolean);

  const scoped = category
    ? demoDatasets.filter((dataset) => dataset.category === category)
    : demoDatasets;

  if (terms.length === 0) {
    return typeof limit === "number" ? scoped.slice(0, limit) : scoped;
  }

  const ranked = scoped
    .map((dataset) => {
      const title = dataset.title.toLowerCase();
      const haystack = [
        dataset.title,
        dataset.summary,
        dataset.category,
        dataset.geography,
        dataset.granularity,
        ...dataset.tags,
      ]
        .join(" ")
        .toLowerCase();

      const score = terms.reduce((total, term) => {
        if (!haystack.includes(term)) return total - 10;
        return total + (title.includes(term) ? 4 : 1);
      }, 0);

      return { dataset, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.dataset);

  return typeof limit === "number" ? ranked.slice(0, limit) : ranked;
}
