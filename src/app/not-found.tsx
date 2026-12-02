import Link from "next/link";
import { EmptyState } from "@/components/ui/states";
import { PageContainer } from "@/components/ui/section";

export default function NotFound() {
  return (
    <PageContainer className="py-16 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-blue-700">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-900">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-600">
          The page you requested does not exist in this preview. It may be
          planned for a later phase.
        </p>
        <div className="mt-8">
          <EmptyState
            title="Nothing to show here"
            description="No data has been substituted for this missing page. Use the links below to continue."
            action={
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                Back to the homepage
              </Link>
            }
          />
        </div>
      </div>
    </PageContainer>
  );
}
