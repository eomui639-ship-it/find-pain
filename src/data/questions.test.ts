import { describe, expect, it } from "vitest";
import { getQuestions } from "./questions";

describe("getQuestions", () => {
  it("adds abdomen-specific questions for abdomen detail parts", () => {
    const ids = getQuestions("abdomen_lower_right").map((question) => question.id);

    expect(ids).toContain("vomit");
    expect(ids).toContain("bleeding");
  });

  it("adds shoulder and back questions for trapezius detail parts", () => {
    const ids = getQuestions("trapezius_middle").map((question) => question.id);

    expect(ids).toContain("numbness");
    expect(ids).toContain("chestPain");
  });
});
