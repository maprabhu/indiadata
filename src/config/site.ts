import type { NavItem } from "@/types";

export const site = {
  name: "IndiaData",
  tagline: "Discover India through numbers.",
  description:
    "IndiaData is an independent platform for discovering, exploring, and comparing Indian public datasets across states, sectors, and time periods.",
  /** The intended primary source. Phase 2 requests one catalogue-listed resource. */
  source: {
    name: "Open Government Data (OGD) Platform India",
    shortName: "OGD Platform India",
    url: "https://data.gov.in/",
    apiUrl: "https://api.data.gov.in/",
  },
  independence:
    "IndiaData is an independent project. It is not affiliated with, endorsed by, or operated by the Government of India.",
  phaseNote:
    "Phase 1 established the frontend foundation. Phase 2 adds one source-attributed OGD connection; the rest of the catalogue remains demonstration content.",
} as const;

export const primaryNav: NavItem[] = [
  { href: "/explore", label: "Explore" },
  { href: "/states", label: "States" },
  { href: "/categories", label: "Categories" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

export const footerGroups: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Explore",
    items: [
      { href: "/explore", label: "Datasets" },
      { href: "/datasets/mandi-prices", label: "Daily mandi prices (OGD)" },
      { href: "/states", label: "States" },
      { href: "/categories", label: "Categories" },
      { href: "/insights", label: "Insights" },
    ],
  },
  {
    title: "Project",
    items: [
      { href: "/about", label: "About IndiaData" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/sources", label: "Sources and attribution" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export const demoLabel = "Demonstration data — not a real statistic";

export const demoNotice =
  "This is a demonstration catalogue created to preview the interface. The records are illustrative placeholders, not verified OGD datasets, and contain no real statistics.";
