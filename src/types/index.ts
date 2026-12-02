/**
 * Shared Phase 1 types.
 *
 * These describe the demonstration catalogue and UI configuration only. No type here
 * represents a verified OGD resource; that arrives with the metadata catalogue in a
 * later, authorized phase.
 */

export type CategorySlug =
  | "agriculture"
  | "economy"
  | "education"
  | "health"
  | "environment"
  | "transport"
  | "energy"
  | "water"
  | "housing"
  | "rural-development"
  | "labour"
  | "food"
  | "safety"
  | "tourism"
  | "sports"
  | "governance"
  | "population"
  | "science"
  | "welfare"
  | "banking";

export type CategoryGroup =
  | "Economy and livelihood"
  | "People and society"
  | "Environment and infrastructure"
  | "Governance and public services";

export type IconName =
  | "leaf"
  | "coins"
  | "book"
  | "heart"
  | "tree"
  | "train"
  | "bolt"
  | "droplet"
  | "home"
  | "sprout"
  | "briefcase"
  | "basket"
  | "shield"
  | "landmark"
  | "users"
  | "flask"
  | "handshake"
  | "bank"
  | "compass"
  | "chart"
  | "search"
  | "arrow-right"
  | "arrow-up-right"
  | "menu"
  | "close"
  | "check"
  | "map-pin"
  | "layers"
  | "database"
  | "info"
  | "alert"
  | "lock"
  | "scale"
  | "mail"
  | "sparkle"
  | "grid";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  group: CategoryGroup;
  icon: IconName;
  /** Marks the eight categories surfaced on the homepage. */
  featured: boolean;
};

export type IndianState = {
  slug: string;
  name: string;
  type: "State" | "Union Territory";
  region: "North" | "West" | "South" | "East" | "Central" | "Northeast";
};

/**
 * A demonstration catalogue record. It exists only to preview the interface and is
 * never presented as a real dataset. There is deliberately no publisher date, source
 * identifier, or statistic field: those require verified OGD metadata.
 */
export type DemoDataset = {
  id: string;
  title: string;
  summary: string;
  category: CategorySlug;
  geography: string;
  granularity: "National" | "State" | "District";
  tags: string[];
  isDemo: true;
};

export type NavItem = {
  href: string;
  label: string;
};
