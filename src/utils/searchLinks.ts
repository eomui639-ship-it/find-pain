export type PainSearchLink = {
  label: string;
  description: string;
  url: string;
};

export function buildPainSearchLinks(partTitle: string, detailLabel: string): PainSearchLink[] {
  const baseQuery = `${detailLabel} 통증 원인`;
  const departmentQuery = `${partTitle} ${detailLabel} 통증 병원`;

  return [
    {
      label: "네이버 통증 정보",
      description: "네이버에서 원인, 증상, 진료 정보를 찾아봅니다.",
      url: `https://search.naver.com/search.naver?query=${encodeURIComponent(baseQuery)}`
    },
    {
      label: "구글 통증 정보",
      description: "구글에서 다양한 건강 정보 출처를 확인합니다.",
      url: `https://www.google.com/search?q=${encodeURIComponent(baseQuery)}`
    },
    {
      label: "네이버 이미지",
      description: "통증 위치와 관련된 이미지 자료를 확인합니다.",
      url: `https://search.naver.com/search.naver?where=image&query=${encodeURIComponent(baseQuery)}`
    },
    {
      label: "구글 이미지",
      description: "부위별 통증 위치 이미지를 함께 찾아봅니다.",
      url: `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(baseQuery)}`
    },
    {
      label: "관련 병원 검색",
      description: "선택 위치와 관련된 병원 검색어로 찾아봅니다.",
      url: `https://search.naver.com/search.naver?query=${encodeURIComponent(departmentQuery)}`
    }
  ];
}
