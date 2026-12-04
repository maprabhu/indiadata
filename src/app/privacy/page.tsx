import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/ui/prose";
import { PageContainer } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What the IndiaData preview does and does not collect. No accounts, no analytics, a client-side demonstration search, and a server-side OGD data route.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy"
        description="The preview is built to collect as little as possible."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Privacy" },
        ]}
      />

      <PageContainer className="py-10 sm:py-12">
        <Prose>
          <h2>What this preview collects</h2>
          <p>
            The preview has no accounts, no sign-in, no contact forms, and no
            analytics or advertising scripts. It does not set application
            cookies.
          </p>

          <h2>Search</h2>
          <p>
            Dataset filtering runs in your browser over a small static
            demonstration collection; there is no server-side search service and
            IndiaData does not log or store your query. When you submit a search,
            the query is added to the page URL (for example
            <code>/explore?q=education</code>). That page is requested from the
            server, so a hosting provider may record the requested path, including
            the query, in standard technical request logs. Treat a search URL as
            shareable content.
          </p>

          <h2>OGD dataset requests</h2>
          <p>
            Opening the daily mandi price page sends a request from your browser
            to IndiaData&rsquo;s own <code>/api/ogd/</code> route with a resource
            identifier and pagination parameters. IndiaData&rsquo;s server adds
            the OGD API key and requests the allow-listed resource from the OGD
            Platform India. The key is not sent to your browser. The request does
            not include account, contact, or location data. Standard hosting logs
            may record the requested path and technical request data.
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
            This page will be revised when accounts, saved views, additional
            connected datasets, or other server-side data requests are introduced.
          </p>
        </Prose>
      </PageContainer>
    </>
  );
}
