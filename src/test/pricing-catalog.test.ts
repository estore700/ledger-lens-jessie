import { describe, expect, it } from "vitest";

import { planCatalog } from "@/data/plan-catalog";

describe("iBia plan catalog", () => {
  it("keeps the four verified monthly prices", () => {
    expect(planCatalog.map(({ name, monthlyPriceUsd }) => [name, monthlyPriceUsd])).toEqual([
      ["Solo", 19],
      ["Small Business", 49],
      ["Growth", 99],
      ["Practice & Assurance", 249],
    ]);
  });

  it("keeps the verified business and seat allowances", () => {
    expect(
      planCatalog.map(({ name, maximumBusinesses, maximumSeats }) => [
        name,
        maximumBusinesses,
        maximumSeats,
      ]),
    ).toEqual([
      ["Solo", 1, 1],
      ["Small Business", 3, 5],
      ["Growth", 10, 15],
      ["Practice & Assurance", 50, 50],
    ]);
  });

  it("does not infer unverified annual rates", () => {
    expect(planCatalog.map(({ annualPriceUsd }) => annualPriceUsd)).toEqual([
      null,
      null,
      null,
      null,
    ]);
  });

  it("preserves each plan's verified capability count and inclusions", () => {
    expect(
      planCatalog.map(({ name, serverEnforcedCapabilities, includedFeatures }) => [
        name,
        serverEnforcedCapabilities,
        includedFeatures,
      ]),
    ).toEqual([
      ["Solo", 6, ["Core Accounting", "Banking", "Invoicing & Tax"]],
      ["Small Business", 11, ["Inventory", "Fixed Assets", "FX & BI"]],
      ["Growth", 14, ["Internal Audit", "Projects", "Distributions"]],
      ["Practice & Assurance", 16, ["External Audit", "Forensic Accounting"]],
    ]);
  });
});