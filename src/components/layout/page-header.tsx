import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { PageContainer } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

export function PageHeader({
  title,
  description,
  breadcrumbs,
  aside,
  badge,
}: {
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  aside?: ReactNode;
  badge?: string;
}) {
  return (
    <div className="border-b border-border bg-white">
      <PageContainer className="py-10 sm:py-12">
        <Breadcrumbs items={breadcrumbs} className="mb-5" />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {badge ? (
              <Badge tone="planned" className="mb-3">
                {badge}
              </Badge>
            ) : null}
            <h1 className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-600">
              {description}
            </p>
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </div>
      </PageContainer>
    </div>
  );
}
