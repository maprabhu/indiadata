import { LoadingState } from "@/components/ui/states";
import { PageContainer } from "@/components/ui/section";

export default function Loading() {
  return (
    <PageContainer className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="h-8 w-2/3 animate-pulse rounded bg-border" />
        <div className="h-4 w-full animate-pulse rounded bg-border/70" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-border/70" />
        <div className="pt-6">
          <LoadingState label="Loading page" rows={4} />
        </div>
      </div>
    </PageContainer>
  );
}
