import { describe, expect, it } from "vitest";
import { getGuidance } from "./results";

describe("getGuidance", () => {
  it("returns abdomen guidance for abdomen detail parts", () => {
    const guidance = getGuidance("abdomen_navel");

    expect(guidance.departmentIds).toContain("gastroenterology");
    expect(guidance.dangerSignalIds).toContain("repeatedVomiting");
    expect(guidance.hospitalSearch).toBe("내 주변 내과");
  });

  it("returns shoulder guidance for trapezius detail parts", () => {
    const guidance = getGuidance("trapezius_upper");

    expect(guidance.departmentIds).toContain("orthopedics");
    expect(guidance.dangerSignalIds).toContain("armWeakness");
  });
});
