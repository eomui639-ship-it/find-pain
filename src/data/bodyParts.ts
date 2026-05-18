export type BodyView = "front" | "side" | "back";

export type BodyPart = {
  id: string;
  view: BodyView;
  label: string;
  detailTitle: string;
};

export type DetailPart = {
  id: string;
  parentId: string;
  label: string;
};

export const viewLabels: Record<BodyView, string> = {
  front: "앞면",
  side: "옆면",
  back: "뒷면"
};

export const bodyParts: BodyPart[] = [
  { id: "front_head", view: "front", label: "머리/얼굴", detailTitle: "머리와 얼굴" },
  { id: "front_neck", view: "front", label: "목", detailTitle: "목" },
  { id: "front_chest", view: "front", label: "가슴", detailTitle: "가슴" },
  { id: "front_abdomen", view: "front", label: "복부", detailTitle: "복부" },
  { id: "front_pelvis", view: "front", label: "골반", detailTitle: "골반" },
  { id: "front_left_arm", view: "front", label: "왼팔", detailTitle: "왼팔" },
  { id: "front_right_arm", view: "front", label: "오른팔", detailTitle: "오른팔" },
  { id: "front_left_hand", view: "front", label: "왼손", detailTitle: "왼손" },
  { id: "front_right_hand", view: "front", label: "오른손", detailTitle: "오른손" },
  { id: "front_left_leg", view: "front", label: "왼다리", detailTitle: "왼다리" },
  { id: "front_right_leg", view: "front", label: "오른다리", detailTitle: "오른다리" },
  { id: "side_head_neck", view: "side", label: "머리/목", detailTitle: "옆면 머리와 목" },
  { id: "side_chest_abdomen", view: "side", label: "가슴/복부", detailTitle: "옆면 가슴과 복부" },
  { id: "side_back_hip", view: "side", label: "등/엉덩이", detailTitle: "옆면 등과 엉덩이" },
  { id: "side_leg", view: "side", label: "다리", detailTitle: "옆면 다리" },
  { id: "back_head_neck", view: "back", label: "뒷머리/목", detailTitle: "뒷머리와 목" },
  { id: "back_shoulder", view: "back", label: "어깨/등", detailTitle: "어깨와 등" },
  { id: "back_lower_back", view: "back", label: "허리", detailTitle: "허리" },
  { id: "back_hip", view: "back", label: "엉덩이", detailTitle: "엉덩이" },
  { id: "back_left_leg", view: "back", label: "왼다리 뒤", detailTitle: "왼다리 뒤쪽" },
  { id: "back_right_leg", view: "back", label: "오른다리 뒤", detailTitle: "오른다리 뒤쪽" }
];

export const detailParts: DetailPart[] = [
  { id: "head_forehead", parentId: "front_head", label: "이마/관자놀이" },
  { id: "head_eye_nose_ear", parentId: "front_head", label: "눈/코/귀" },
  { id: "head_mouth_jaw", parentId: "front_head", label: "입/턱/치아" },
  { id: "neck_front", parentId: "front_neck", label: "앞목" },
  { id: "chest_center", parentId: "front_chest", label: "가슴 중앙" },
  { id: "chest_left", parentId: "front_chest", label: "왼쪽 가슴" },
  { id: "chest_right", parentId: "front_chest", label: "오른쪽 가슴" },
  { id: "abdomen_upper_right", parentId: "front_abdomen", label: "오른쪽 윗배" },
  { id: "abdomen_upper_center", parentId: "front_abdomen", label: "가운데 윗배" },
  { id: "abdomen_upper_left", parentId: "front_abdomen", label: "왼쪽 윗배" },
  { id: "abdomen_middle_right", parentId: "front_abdomen", label: "오른쪽 옆배" },
  { id: "abdomen_navel", parentId: "front_abdomen", label: "배꼽 주변" },
  { id: "abdomen_middle_left", parentId: "front_abdomen", label: "왼쪽 옆배" },
  { id: "abdomen_lower_right", parentId: "front_abdomen", label: "오른쪽 아랫배" },
  { id: "abdomen_lower_center", parentId: "front_abdomen", label: "가운데 아랫배" },
  { id: "abdomen_lower_left", parentId: "front_abdomen", label: "왼쪽 아랫배" },
  { id: "pelvis_center", parentId: "front_pelvis", label: "골반 중앙" },
  { id: "arm_upper", parentId: "front_left_arm", label: "위팔" },
  { id: "arm_elbow", parentId: "front_left_arm", label: "팔꿈치" },
  { id: "arm_forearm", parentId: "front_left_arm", label: "아래팔" },
  { id: "arm_upper_right", parentId: "front_right_arm", label: "위팔" },
  { id: "arm_elbow_right", parentId: "front_right_arm", label: "팔꿈치" },
  { id: "arm_forearm_right", parentId: "front_right_arm", label: "아래팔" },
  { id: "hand_palm", parentId: "front_left_hand", label: "손바닥/손등" },
  { id: "hand_fingers", parentId: "front_left_hand", label: "손가락" },
  { id: "hand_palm_right", parentId: "front_right_hand", label: "손바닥/손등" },
  { id: "hand_fingers_right", parentId: "front_right_hand", label: "손가락" },
  { id: "leg_thigh", parentId: "front_left_leg", label: "허벅지" },
  { id: "leg_knee", parentId: "front_left_leg", label: "무릎" },
  { id: "leg_ankle", parentId: "front_left_leg", label: "발목/발" },
  { id: "leg_thigh_right", parentId: "front_right_leg", label: "허벅지" },
  { id: "leg_knee_right", parentId: "front_right_leg", label: "무릎" },
  { id: "leg_ankle_right", parentId: "front_right_leg", label: "발목/발" },
  { id: "trapezius_upper", parentId: "back_shoulder", label: "상부 승모근 주변" },
  { id: "trapezius_middle", parentId: "back_shoulder", label: "중부 승모근 주변" },
  { id: "trapezius_lower", parentId: "back_shoulder", label: "하부 승모근 주변" },
  { id: "back_spine_left", parentId: "back_shoulder", label: "척추 왼쪽 등" },
  { id: "back_spine_right", parentId: "back_shoulder", label: "척추 오른쪽 등" },
  { id: "lower_back_left", parentId: "back_lower_back", label: "왼쪽 허리" },
  { id: "lower_back_center", parentId: "back_lower_back", label: "허리 중앙" },
  { id: "lower_back_right", parentId: "back_lower_back", label: "오른쪽 허리" },
  { id: "side_rib", parentId: "side_chest_abdomen", label: "옆구리/갈비뼈" },
  { id: "side_abdomen", parentId: "side_chest_abdomen", label: "옆배" },
  { id: "side_hip", parentId: "side_back_hip", label: "엉덩이 옆" },
  { id: "side_leg_knee", parentId: "side_leg", label: "무릎 옆" }
];

