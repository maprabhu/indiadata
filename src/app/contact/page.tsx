import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "How to reach the IndiaData project. Contact details are not published during the Phase 1 preview.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Project contact details are not published during the Phase 1 preview."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Contact" },
        ]}
        badge="Not yet available"
      />

      <PageContainer className="py-10 sm:py-12">
        <Prose>
          <h2>Why there is no contact form yet</h2>
          <p>
            A contact form would need a server endpoint, input validation, abuse
            protection, and a stated retention policy. None of that exists in
            Phase 1, so this page does not pretend to offer a channel that would
            not work.
          </p>

          <h2>What will be added</h2>
          <p>
            Before a public launch, this page will list a monitored contact
            address and a route for reporting a data or attribution problem.
            Corrections will be handled at the source metadata level so the fix
            is visible to every reader.
          </p>

          <h2>Reporting a problem</h2>
          <p>
            If you are reviewing the project repository, use its issue tracker to
            report a problem. Do not include secrets, API keys, or personal data
            in an issue.
          </p>
        </Prose>
      </PageContainer>
    </>
  );
}
