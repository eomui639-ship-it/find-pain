import { describe, expect, it } from "vitest";
import { buildPainInfoList } from "./painInfoList";

describe("buildPainInfoList", () => {
  it("returns abdomen-specific pain information items", () => {
    const items = buildPainInfoList("abdomen_lower_right");

    expect(items).toContain("통증 위치가 오른쪽/왼쪽/윗배/아랫배 중 어디인지 확인");
    expect(items).toContain("구토, 설사, 열, 혈변 동반 여부 확인");
  });

  it("returns shoulder-specific pain information items", () => {
    const items = buildPainInfoList("trapezius_middle");

    expect(items).toContain("목, 어깨, 팔로 통증이 퍼지는지 확인");
    expect(items).toContain("팔이나 손 저림, 힘 빠짐 여부 확인");
  });
});
