export type PlanDefinition = {
  id: string;
  name: string;
  monthlyPriceUsd: number;
  annualPriceUsd: number | null;
  maximumBusinesses: number;
  maximumSeats: number;
  serverEnforcedCapabilities: number;
  summary: string;
  includedFeatures: string[];
};

export const planCatalog: PlanDefinition[] = [
  {
    id: "solo",
    name: "Solo",
    monthlyPriceUsd: 19,
    annualPriceUsd: null,
    maximumBusinesses: 1,
    maximumSeats: 1,
    serverEnforcedCapabilities: 6,
    summary: "Single-business deterministic accounting, banking, invoicing, expenses & tax.",
    includedFeatures: ["Core Accounting", "Banking", "Invoicing & Tax"],
  },
  {
    id: "small-business",
    name: "Small Business",
    monthlyPriceUsd: 49,
    annualPriceUsd: null,
    maximumBusinesses: 3,
    maximumSeats: 5,
    serverEnforcedCapabilities: 11,
    summary: "Multi-entity operations with inventory, fixed assets, FX & budget planning.",
    includedFeatures: ["Inventory", "Fixed Assets", "FX & BI"],
  },
  {
    id: "growth",
    name: "Growth",
    monthlyPriceUsd: 99,
    annualPriceUsd: null,
    maximumBusinesses: 10,
    maximumSeats: 15,
    serverEnforcedCapabilities: 14,
    summary: "Full operational finance, projects, beneficiary distributions & internal audit.",
    includedFeatures: ["Internal Audit", "Projects", "Distributions"],
  },
  {
    id: "practice-assurance",
    name: "Practice & Assurance",
    monthlyPriceUsd: 249,
    annualPriceUsd: null,
    maximumBusinesses: 50,
    maximumSeats: 50,
    serverEnforcedCapabilities: 16,
    summary: "Audit firms & enterprise finance teams with External Audit and Forensic workspaces.",
    includedFeatures: ["External Audit", "Forensic Accounting"],
  },
];