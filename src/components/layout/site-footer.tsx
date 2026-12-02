import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";
import { PageContainer } from "@/components/ui/section";
import { footerGroups, site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-white">
      <PageContainer className="py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark />
              <span className="text-base font-semibold text-ink-900">
                {site.name}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-600">
              {site.tagline} An independent platform for exploring Indian public
              data.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted-500">
              {site.independence}
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-700">
                {group.title}
              </h2>
              <ul className="mt-3 space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-8 items-center rounded text-sm text-muted-600 hover:text-blue-700 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted-600">
            Source data, when connected, will come from the{" "}
            <a
              href={site.source.url}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-600"
            >
              {site.source.name}
            </a>
            . IndiaData does not own or claim ownership of source data, and will
            preserve source attribution, units, and dates.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted-500">
            {site.phaseNote}
          </p>
          <p className="mt-3 text-xs text-muted-500">
            © {new Date().getFullYear()} IndiaData. Independent project.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
