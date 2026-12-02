import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PageContainer } from "@/components/ui/section";
import { regions } from "@/config/states";

export function MapSection() {
  return (
    <section
      aria-labelledby="map-heading"
      className="border-y border-border bg-white"
    >
      <PageContainer className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2
              id="map-heading"
              className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl"
            >
              Explore India state by state
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-600">
              State and district dashboards are a core part of IndiaData. They
              depend on verified boundary data and compatible state-level
              series, so Phase 1 shows the entry point rather than inventing a
              map.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {regions.map((region) => (
                <li key={region}>
                  <Link
                    href={`/states#${region.toLowerCase()}`}
                    className="inline-flex min-h-9 items-center rounded-full border border-border bg-bg-50 px-3 py-1.5 text-sm font-medium text-ink-700 hover:border-blue-500 hover:text-blue-700"
                  >
                    {region}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <ButtonLink href="/states" variant="secondary">
                Browse all states
                <Icon name="arrow-right" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-card border border-border bg-navy-800 p-6 text-white">
            <div
              className="dot-field absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div className="relative flex min-h-[280px] flex-col items-center justify-center rounded-lg border border-dashed border-white/20 px-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <Icon name="map-pin" className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-semibold">Interactive state map</p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-blue-100">
                Planned for Phase 5, after verified state and district boundary
                data is approved.
              </p>
              <span className="mt-4 rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] font-medium text-blue-100">
                Map preview — no boundaries drawn
              </span>
            </div>
            <p className="relative mt-4 text-[11px] leading-relaxed text-blue-100">
              This panel is a placeholder. It deliberately shows no geographic
              shape, so no incorrect boundary or fabricated value can be read
              from it.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
