import type { Category, CategoryGroup, CategorySlug } from "@/types";

/**
 * The twenty planned thematic categories. These are navigation labels, not claims
 * about data coverage. Coverage is only stated after verification in a later phase.
 */
export const categories: Category[] = [
  {
    slug: "agriculture",
    name: "Agriculture and Farmers",
    shortName: "Agriculture",
    description: "Crops, cultivation, irrigation, and farmer welfare.",
    group: "Economy and livelihood",
    icon: "sprout",
    featured: true,
  },
  {
    slug: "economy",
    name: "Economy and Finance",
    shortName: "Economy",
    description: "Output, prices, public finance, and investment.",
    group: "Economy and livelihood",
    icon: "coins",
    featured: true,
  },
  {
    slug: "education",
    name: "Education",
    shortName: "Education",
    description: "Enrolment, literacy, schools, and learning outcomes.",
    group: "People and society",
    icon: "book",
    featured: true,
  },
  {
    slug: "health",
    name: "Health and Family Welfare",
    shortName: "Health",
    description: "Health facilities, workforce, and public health programmes.",
    group: "People and society",
    icon: "heart",
    featured: true,
  },
  {
    slug: "environment",
    name: "Environment and Forest",
    shortName: "Environment",
    description: "Forest cover, air and water quality, and climate indicators.",
    group: "Environment and infrastructure",
    icon: "tree",
    featured: true,
  },
  {
    slug: "transport",
    name: "Transport and Infrastructure",
    shortName: "Transport",
    description: "Roads, railways, ports, and connectivity.",
    group: "Environment and infrastructure",
    icon: "train",
    featured: true,
  },
  {
    slug: "energy",
    name: "Power and Energy",
    shortName: "Energy",
    description: "Generation, access, consumption, and renewables.",
    group: "Environment and infrastructure",
    icon: "bolt",
    featured: true,
  },
  {
    slug: "water",
    name: "Water and Sanitation",
    shortName: "Water",
    description: "Supply, groundwater, and sanitation coverage.",
    group: "Environment and infrastructure",
    icon: "droplet",
    featured: true,
  },
  {
    slug: "housing",
    name: "Housing and Urban Development",
    shortName: "Housing",
    description: "Housing stock, urban services, and civic amenities.",
    group: "Environment and infrastructure",
    icon: "home",
    featured: false,
  },
  {
    slug: "rural-development",
    name: "Rural Development",
    shortName: "Rural development",
    description: "Village infrastructure, employment, and rural programmes.",
    group: "Economy and livelihood",
    icon: "sprout",
    featured: false,
  },
  {
    slug: "labour",
    name: "Labour and Employment",
    shortName: "Labour",
    description: "Workforce participation, wages, and employment schemes.",
    group: "Economy and livelihood",
    icon: "briefcase",
    featured: false,
  },
  {
    slug: "food",
    name: "Food and Consumer Affairs",
    shortName: "Food",
    description: "Food supply, distribution, and consumer prices.",
    group: "Economy and livelihood",
    icon: "basket",
    featured: false,
  },
  {
    slug: "safety",
    name: "Crime and Public Safety",
    shortName: "Public safety",
    description: "Recorded crime, road safety, and disaster response.",
    group: "Governance and public services",
    icon: "shield",
    featured: false,
  },
  {
    slug: "tourism",
    name: "Tourism and Culture",
    shortName: "Tourism",
    description: "Visitor flows, heritage sites, and cultural institutions.",
    group: "People and society",
    icon: "compass",
    featured: false,
  },
  {
    slug: "sports",
    name: "Sports and Youth",
    shortName: "Sports",
    description: "Participation, facilities, and youth programmes.",
    group: "People and society",
    icon: "users",
    featured: false,
  },
  {
    slug: "governance",
    name: "Governance and Administration",
    shortName: "Governance",
    description: "Public administration, service delivery, and budgets.",
    group: "Governance and public services",
    icon: "landmark",
    featured: false,
  },
  {
    slug: "population",
    name: "Population and Census",
    shortName: "Population",
    description: "Population structure, households, and migration.",
    group: "People and society",
    icon: "users",
    featured: false,
  },
  {
    slug: "science",
    name: "Science and Technology",
    shortName: "Science",
    description: "Research, innovation, and digital infrastructure.",
    group: "Governance and public services",
    icon: "flask",
    featured: false,
  },
  {
    slug: "welfare",
    name: "Social Welfare",
    shortName: "Welfare",
    description: "Pensions, disability support, and social protection.",
    group: "People and society",
    icon: "handshake",
    featured: false,
  },
  {
    slug: "banking",
    name: "Banking and Financial Inclusion",
    shortName: "Banking",
    description: "Branches, credit, deposits, and inclusion schemes.",
    group: "Economy and livelihood",
    icon: "bank",
    featured: false,
  },
];

export const categoryGroups: CategoryGroup[] = [
  "Economy and livelihood",
  "People and society",
  "Environment and infrastructure",
  "Governance and public services",
];

export const featuredCategories = categories.filter(
  (category) => category.featured,
);

const categoryBySlug = new Map<CategorySlug, Category>(
  categories.map((category) => [category.slug, category]),
);

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug as CategorySlug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categoryBySlug.has(value as CategorySlug);
}
