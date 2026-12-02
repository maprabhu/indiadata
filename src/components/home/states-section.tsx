import { StateCard } from "@/components/data/state-card";
import { PageContainer, SectionHeading } from "@/components/ui/section";
import { previewStates } from "@/config/states";

export function StatesSection() {
  return (
    <section
      aria-labelledby="states-heading"
      className="border-y border-border bg-white"
    >
      <PageContainer className="py-14 sm:py-16">
        <SectionHeading
          title="Explore states"
          description="A preview of state-based navigation. No state-level statistics are shown until a dataset has been verified against its source."
          action={{ href: "/states", label: "All states and union territories" }}
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewStates.map((state) => (
            <li key={state.slug}>
              <StateCard state={state} />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
