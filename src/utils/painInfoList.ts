export function buildPainInfoList(detailPartId: string): string[] {
  if (detailPartId.startsWith("abdomen")) {
    return [
      "통증 위치가 오른쪽/왼쪽/윗배/아랫배 중 어디인지 확인",
      "구토, 설사, 열, 혈변 동반 여부 확인",
      "갑자기 심해졌거나 움직이기 힘든 통증인지 확인",
      "식사, 배변, 소변과 통증이 관련 있는지 확인"
    ];
  }

  if (detailPartId.startsWith("trapezius") || detailPartId.startsWith("back_")) {
    return [
      "목, 어깨, 팔로 통증이 퍼지는지 확인",
      "팔이나 손 저림, 힘 빠짐 여부 확인",
      "움직일 때 심해지는지, 가만히 있어도 아픈지 확인",
      "가슴 통증이나 숨참이 같이 있는지 확인"
    ];
  }

  if (detailPartId.includes("head") || detailPartId.includes("neck")) {
    return [
      "어지러움, 시야 이상, 말이 어눌함 여부 확인",
      "갑자기 시작된 심한 두통인지 확인",
      "열, 목 뻣뻣함, 구토 동반 여부 확인"
    ];
  }

  return [
    "언제부터 아팠는지 확인",
    "통증 강도와 갑자기 심해졌는지 확인",
    "붓기, 저림, 출혈, 움직임 제한 여부 확인"
  ];
}
