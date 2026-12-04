import type { DemoDataset } from "@/types";

/**
 * DEMONSTRATION CATALOGUE — NOT REAL DATA.
 *
 * Every record below is an illustrative placeholder written to exercise the Phase 1
 * interface. None of them is a verified OGD dataset, and none carries a real
 * statistic, publisher, resource identifier, update date, or API claim. The UI must
 * label these records visibly and must never merge them into a production catalogue.
 *
 * Real records arrive only after verification in a later, authorized phase
 * (see AGENTS.md §4 and §5).
 */
export const demoDatasets: DemoDataset[] = [
  {
    id: "demo-literacy",
    title: "Literacy rates by state",
    summary:
      "An illustrative record used to preview a state-level education dataset page.",
    category: "education",
    geography: "All states and union territories",
    granularity: "State",
    tags: ["literacy", "education", "state"],
    isDemo: true,
  },
  {
    id: "demo-rainfall",
    title: "Monthly rainfall by district",
    summary:
      "An illustrative record used to preview a district-level environment dataset page.",
    category: "environment",
    geography: "All districts",
    granularity: "District",
    tags: ["rainfall", "monsoon", "district", "climate"],
    isDemo: true,
  },
  {
    id: "demo-crops",
    title: "Crop production by season",
    summary:
      "An illustrative record used to preview an agriculture dataset with seasonal coverage.",
    category: "agriculture",
    geography: "All states",
    granularity: "State",
    tags: ["crops", "kharif", "rabi", "production"],
    isDemo: true,
  },
  {
    id: "demo-health-centres",
    title: "Primary health centres by district",
    summary:
      "An illustrative record used to preview a health facility dataset at district level.",
    category: "health",
    geography: "All districts",
    granularity: "District",
    tags: ["health", "facilities", "district"],
    isDemo: true,
  },
  {
    id: "demo-electricity",
    title: "Household electricity access",
    summary:
      "An illustrative record used to preview an energy access dataset by state.",
    category: "energy",
    geography: "All states",
    granularity: "State",
    tags: ["electricity", "households", "access"],
    isDemo: true,
  },
  {
    id: "demo-roads",
    title: "Road network length by state",
    summary:
      "An illustrative record used to preview a transport infrastructure dataset.",
    category: "transport",
    geography: "All states",
    granularity: "State",
    tags: ["roads", "infrastructure", "connectivity"],
    isDemo: true,
  },
  {
    id: "demo-rural-employment",
    title: "Rural employment participation",
    summary:
      "An illustrative record used to preview a labour and rural livelihoods dataset.",
    category: "labour",
    geography: "All states",
    granularity: "State",
    tags: ["employment", "rural", "workforce"],
    isDemo: true,
  },
  {
    id: "demo-housing",
    title: "Urban housing completions",
    summary:
      "An illustrative record used to preview a housing and urban development dataset.",
    category: "housing",
    geography: "Selected states",
    granularity: "State",
    tags: ["housing", "urban", "construction"],
    isDemo: true,
  },
  {
    id: "demo-bank-branches",
    title: "Bank branch density by district",
    summary:
      "An illustrative record used to preview a financial inclusion dataset.",
    category: "banking",
    geography: "All districts",
    granularity: "District",
    tags: ["banking", "branches", "inclusion"],
    isDemo: true,
  },
  {
    id: "demo-tourism",
    title: "Tourist arrivals by state",
    summary:
      "An illustrative record used to preview a tourism and culture dataset.",
    category: "tourism",
    geography: "All states",
    granularity: "State",
    tags: ["tourism", "visitors", "culture"],
    isDemo: true,
  },
];

/** Three records surfaced on the homepage. */
export const featuredDemoDatasets = demoDatasets.slice(0, 3);

export function getDemoDataset(id: string): DemoDataset | undefined {
  return demoDatasets.find((dataset) => dataset.id === id);
}
