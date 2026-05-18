export type Guidance = {
  dangerSignalIds: string[];
  dangerSignals: string[];
  departmentIds: string[];
  departments: string[];
  hospitalSearch: string;
};

export function getGuidance(detailPartId: string): Guidance {
  if (detailPartId.startsWith("abdomen")) {
    return {
      dangerSignalIds: ["suddenSeverePain", "highFever", "repeatedVomiting", "bleeding"],
      dangerSignals: ["갑작스러운 심한 통증", "고열", "반복 구토", "출혈 또는 혈변"],
      departmentIds: ["internalMedicine", "gastroenterology", "emergencyMedicine"],
      departments: ["내과", "소화기내과", "응급의학과"],
      hospitalSearch: "내 주변 내과"
    };
  }

  if (detailPartId.startsWith("trapezius") || detailPartId.startsWith("back_")) {
    return {
      dangerSignalIds: ["armWeakness", "chestPain", "shortnessOfBreath", "suddenSeverePain"],
      dangerSignals: ["팔이나 손의 힘 빠짐", "가슴 통증", "숨참", "갑작스러운 심한 통증"],
      departmentIds: ["orthopedics", "rehabilitationMedicine", "neurology"],
      departments: ["정형외과", "재활의학과", "신경과"],
      hospitalSearch: "내 주변 정형외과"
    };
  }

  return {
    dangerSignalIds: ["suddenSeverePain", "paralysis", "bleeding", "lossOfConsciousness"],
    dangerSignals: ["갑작스러운 심한 통증", "마비", "출혈", "의식 저하"],
    departmentIds: ["familyMedicine", "internalMedicine"],
    departments: ["가정의학과", "내과"],
    hospitalSearch: "내 주변 병원"
  };
}

