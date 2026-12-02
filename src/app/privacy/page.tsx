import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What the IndiaData Phase 1 preview does and does not collect. No accounts, no analytics, and local-only search.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy"
        description="The Phase 1 preview is built to collect as little as possible."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Privacy" },
        ]}
      />

      <PageContainer className="py-10 sm:py-12">
        <Prose>
          <h2>What this preview collects</h2>
          <p>
            The Phase 1 preview has no accounts, no sign-in, no contact forms, and
            no analytics or advertising scripts. It does not set application
            cookies.
          </p>

          <h2>Search</h2>
          <p>
            Dataset search runs entirely in your browser over a small static
            demonstration collection. Your query is not sent to an IndiaData
            server, and it is not logged by the application. The query may appear
            in the page URL when you submit a search, so treat that URL as
            shareable content.
          </p>

          <h2>Hosting</h2>
          <p>
            If this preview is deployed to a hosting provider, that provider may
            process standard technical request data such as IP address, browser
            type, and requested path in its server logs. This page will be
            updated with specifics before a public launch.
          </p>

          <h2>External links</h2>
          <p>
            Links to the OGD Platform India open an external site. That site has
            its own privacy practices, which IndiaData does not control.
          </p>

          <h2>Changes</h2>
          <p>
            This page will be revised when accounts, saved views, or server-side
            dataset requests are introduced.
          </p>
        </Prose>
      </PageContainer>
    </>
  );
}
