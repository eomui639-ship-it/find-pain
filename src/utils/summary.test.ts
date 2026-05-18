import { describe, expect, it } from "vitest";
import { buildPharmacySummary } from "./summary";

describe("buildPharmacySummary", () => {
  it("builds a pharmacy consultation summary from selected location and answers", () => {
    const summary = buildPharmacySummary(
      { id: "back_shoulder", view: "back", label: "Shoulder/back", detailTitle: "Shoulder and back" },
      { id: "trapezius_middle", parentId: "back_shoulder", label: "Middle trapezius" },
      { startedAt: "today morning", painLevel: "6", numbness: "yes" }
    );

    expect(summary).toContain("Shoulder and back > Middle trapezius");
    expect(summary).toContain("today morning");
    expect(summary).toContain("6");
    expect(summary).toContain("yes");
    expect(summary).toContain("병원에 먼저 가야 하는지");
  });
});
