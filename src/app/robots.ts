import type { MetadataRoute } from "next";

/**
 * The preview must not be indexed: most of it is demonstration content that could
 * otherwise be mistaken for real statistics. Revisit before public launch.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
