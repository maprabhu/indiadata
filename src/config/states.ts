import type { IndianState } from "@/types";

/**
 * The 28 states and 8 union territories, used only as navigation labels.
 *
 * No state-level statistic, ranking, or dashboard exists in Phase 1. The list is
 * included so the interface can preview state-based exploration honestly, without
 * inventing geographic boundaries or values.
 */
export const indianStates: IndianState[] = [
  { slug: "andhra-pradesh", name: "Andhra Pradesh", type: "State", region: "South" },
  { slug: "arunachal-pradesh", name: "Arunachal Pradesh", type: "State", region: "Northeast" },
  { slug: "assam", name: "Assam", type: "State", region: "Northeast" },
  { slug: "bihar", name: "Bihar", type: "State", region: "East" },
  { slug: "chhattisgarh", name: "Chhattisgarh", type: "State", region: "Central" },
  { slug: "goa", name: "Goa", type: "State", region: "West" },
  { slug: "gujarat", name: "Gujarat", type: "State", region: "West" },
  { slug: "haryana", name: "Haryana", type: "State", region: "North" },
  { slug: "himachal-pradesh", name: "Himachal Pradesh", type: "State", region: "North" },
  { slug: "jharkhand", name: "Jharkhand", type: "State", region: "East" },
  { slug: "karnataka", name: "Karnataka", type: "State", region: "South" },
  { slug: "kerala", name: "Kerala", type: "State", region: "South" },
  { slug: "madhya-pradesh", name: "Madhya Pradesh", type: "State", region: "Central" },
  { slug: "maharashtra", name: "Maharashtra", type: "State", region: "West" },
  { slug: "manipur", name: "Manipur", type: "State", region: "Northeast" },
  { slug: "meghalaya", name: "Meghalaya", type: "State", region: "Northeast" },
  { slug: "mizoram", name: "Mizoram", type: "State", region: "Northeast" },
  { slug: "nagaland", name: "Nagaland", type: "State", region: "Northeast" },
  { slug: "odisha", name: "Odisha", type: "State", region: "East" },
  { slug: "punjab", name: "Punjab", type: "State", region: "North" },
  { slug: "rajasthan", name: "Rajasthan", type: "State", region: "North" },
  { slug: "sikkim", name: "Sikkim", type: "State", region: "Northeast" },
  { slug: "tamil-nadu", name: "Tamil Nadu", type: "State", region: "South" },
  { slug: "telangana", name: "Telangana", type: "State", region: "South" },
  { slug: "tripura", name: "Tripura", type: "State", region: "Northeast" },
  { slug: "uttar-pradesh", name: "Uttar Pradesh", type: "State", region: "Central" },
  { slug: "uttarakhand", name: "Uttarakhand", type: "State", region: "North" },
  { slug: "west-bengal", name: "West Bengal", type: "State", region: "East" },
  { slug: "andaman-and-nicobar-islands", name: "Andaman and Nicobar Islands", type: "Union Territory", region: "South" },
  { slug: "chandigarh", name: "Chandigarh", type: "Union Territory", region: "North" },
  { slug: "dadra-and-nagar-haveli-and-daman-and-diu", name: "Dadra and Nagar Haveli and Daman and Diu", type: "Union Territory", region: "West" },
  { slug: "delhi", name: "Delhi", type: "Union Territory", region: "North" },
  { slug: "jammu-and-kashmir", name: "Jammu and Kashmir", type: "Union Territory", region: "North" },
  { slug: "ladakh", name: "Ladakh", type: "Union Territory", region: "North" },
  { slug: "lakshadweep", name: "Lakshadweep", type: "Union Territory", region: "South" },
  { slug: "puducherry", name: "Puducherry", type: "Union Territory", region: "South" },
];

export const regions = [
  "North",
  "West",
  "South",
  "East",
  "Central",
  "Northeast",
] as const;

export type Region = (typeof regions)[number];

/** Six states used for the homepage preview. Selection is illustrative, not ranked. */
export const previewStateSlugs = [
  "maharashtra",
  "tamil-nadu",
  "west-bengal",
  "rajasthan",
  "kerala",
  "assam",
];

export const previewStates = previewStateSlugs
  .map((slug) => indianStates.find((state) => state.slug === slug))
  .filter((state): state is IndianState => state !== undefined);
