"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/states";
import { PageContainer } from "@/components/ui/section";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Diagnostic detail stays out of the UI. The digest is safe to show and useful for
  // server-side correlation; the message may contain internals, so it is not rendered.
  return (
    <PageContainer className="py-16 sm:py-20">
      <div className="mx-auto max-w-xl">
        <ErrorState
          title="Something went wrong"
          description="This page could not be rendered. No data has been substituted. You can try again, or return to the homepage."
          action={
            <Button onClick={reset} variant="primary">
              Try again
            </Button>
          }
        />
        {error.digest ? (
          <p className="mt-4 text-center text-xs text-muted-500">
            Reference: {error.digest}
          </p>
        ) : null}
      </div>
    </PageContainer>
  );
}
