import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { site } from "@/config/site";
import "./globals.css";

/**
 * Canonical/Open Graph URLs must not silently point at localhost in a deployed
 * environment. An explicit `NEXT_PUBLIC_APP_URL` wins; otherwise Vercel's
 * system-provided deployment domain is used. A local build falls back to
 * localhost.
 */
function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();

  if (configured) {
    try {
      new URL(configured);
    } catch {
      throw new Error(
        "NEXT_PUBLIC_APP_URL must be an absolute URL when it is set.",
      );
    }
    return configured;
  }

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost.replace(/^https?:\/\//, "")}`;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "A canonical URL is required for a deployed build: set NEXT_PUBLIC_APP_URL or provide VERCEL_PROJECT_PRODUCTION_URL.",
    );
  }

  return "http://localhost:3000";
}

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "IndiaData" }],
  keywords: [
    "India data",
    "Indian public data",
    "open government data",
    "data visualization",
    "states",
    "statistics",
  ],
  // The preview must not be indexed as if it were a complete source of real
  // statistics. Revisit when the verified catalogue is large enough to index.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e2a47",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col bg-bg-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-blue-700 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
