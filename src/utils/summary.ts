import type { BodyPart, DetailPart } from "../data/bodyParts";
import { answerLabels } from "../data/questions";
import type { SymptomAnswers } from "../components/SymptomQuestions";

export function buildPharmacySummary(
  selectedPart: BodyPart,
  selectedDetail: DetailPart,
  answers: SymptomAnswers
) {
  const answerLines = Object.entries(answers)
    .filter(([, value]) => value.trim().length > 0)
    .map(([key, value]) => `- ${answerLabels[key] ?? key}: ${value}`);

  return [
    `아픈 위치: ${selectedPart.detailTitle} > ${selectedDetail.label}`,
    "증상 답변:",
    answerLines.length > 0 ? answerLines.join("\n") : "- 입력된 답변 없음",
    "상담 요청: 약을 사도 되는지, 병원에 먼저 가야 하는지 확인하고 싶습니다."
  ].join("\n");
}

