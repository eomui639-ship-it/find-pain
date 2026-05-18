export type Question = {
  id: string;
  label: string;
};

export const answerLabels: Record<string, string> = {
  startedAt: "언제부터",
  painLevel: "통증 강도",
  sudden: "갑자기 심해짐",
  injury: "다친 적",
  fever: "열",
  vomit: "구토나 설사",
  bleeding: "출혈이나 혈변",
  numbness: "팔이나 손 저림",
  neckPain: "목 움직임 통증",
  chestPain: "가슴 통증이나 숨참"
};

const commonQuestions: Question[] = [
  { id: "startedAt", label: "언제부터 아팠나요?" },
  { id: "painLevel", label: "통증 강도는 1~10 중 어느 정도인가요?" },
  { id: "sudden", label: "갑자기 심하게 아파졌나요?" },
  { id: "injury", label: "다친 적이 있나요?" }
];

export function getQuestions(detailPartId: string): Question[] {
  if (detailPartId.startsWith("abdomen")) {
    return [
      ...commonQuestions,
      { id: "fever", label: "열이 있나요?" },
      { id: "vomit", label: "구토나 설사가 있나요?" },
      { id: "bleeding", label: "출혈이나 혈변이 있나요?" }
    ];
  }

  if (detailPartId.startsWith("trapezius") || detailPartId.startsWith("back_")) {
    return [
      ...commonQuestions,
      { id: "numbness", label: "팔이나 손 저림이 있나요?" },
      { id: "neckPain", label: "목을 움직이면 더 아픈가요?" },
      { id: "chestPain", label: "가슴 통증이나 숨참이 있나요?" }
    ];
  }

  return commonQuestions;
}

