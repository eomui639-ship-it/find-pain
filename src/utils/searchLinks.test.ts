import { describe, expect, it } from "vitest";
import { buildPainSearchLinks } from "./searchLinks";

describe("buildPainSearchLinks", () => {
  it("builds Naver and Google pain information links from a selected pain location", () => {
    const links = buildPainSearchLinks("어깨와 등", "중부 승모근 주변");

    expect(links[0].label).toBe("네이버 통증 정보");
    expect(links[0].url).toContain(encodeURIComponent("중부 승모근 주변 통증 원인"));
    expect(links[1].label).toBe("구글 통증 정보");
    expect(links[1].url).toContain(encodeURIComponent("중부 승모근 주변 통증 원인"));
    expect(links[2].label).toBe("네이버 이미지");
    expect(links[3].label).toBe("구글 이미지");
  });
});
