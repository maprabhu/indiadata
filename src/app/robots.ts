import type { MetadataRoute } from "next";

/**
 * The Phase 1 preview must not be indexed: it contains demonstration records that
 * could otherwise be mistaken for real statistics. Revisit before public launch.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
