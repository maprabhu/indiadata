import { DatasetSearch } from "@/components/search/dataset-search";
import { Icon } from "@/components/ui/icon";
import { PageContainer } from "@/components/ui/section";
import { featuredDemoDatasets } from "@/data/demo/datasets";
import { getCategory } from "@/config/categories";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-800 text-white">
      <div className="dot-field absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"
        aria-hidden="true"
      />
      <PageContainer className="relative py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-100">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-saffron-500"
              />
              Independent public-data platform
            </p>

            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Discover India
              <br className="hidden sm:block" /> through numbers.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100">
              Explore Indian public data across states, sectors, and datasets.
              IndiaData keeps the source, unit, and period visible beside every
              figure, so you can check what you are reading.
            </p>

            <div className="mt-7">
              <DatasetSearch variant="hero" />
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-blue-100">
              <li className="flex items-center gap-1.5">
                <Icon name="check" className="h-3.5 w-3.5" />
                Demo catalogue plus one OGD connection
              </li>
              <li className="flex items-center gap-1.5">
                <Icon name="check" className="h-3.5 w-3.5" />
                Server-side OGD requests — auth pending
              </li>
              <li className="flex items-center gap-1.5">
                <Icon name="check" className="h-3.5 w-3.5" />
                Source attribution by design
              </li>
            </ul>
          </div>

          <div className="relative">
            <div className="rounded-card border border-white/15 bg-white/[0.06] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-blue-100">
                  Catalogue preview
                </span>
                <span className="rounded-full bg-saffron-100 px-2 py-0.5 text-[11px] font-semibold text-saffron-700">
                  Demo
                </span>
              </div>

              <ul className="mt-3 space-y-2">
                {featuredDemoDatasets.map((dataset) => {
                  const category = getCategory(dataset.category);
                  return (
                    <li
                      key={dataset.id}
                      className="rounded-lg bg-white p-3 text-ink-900"
                    >
                      <p className="text-sm font-medium leading-snug">
                        {dataset.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-600">
                        {category?.shortName ?? dataset.category} ·{" "}
                        {dataset.granularity}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-3 text-[11px] leading-relaxed text-blue-100">
                Illustrative records used to preview the interface. Not real
                datasets, and no statistics are shown.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
