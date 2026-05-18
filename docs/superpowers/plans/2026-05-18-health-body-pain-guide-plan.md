# Health Body Pain Guide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a web MVP where users select pain locations step-by-step on body diagrams, answer symptom questions, and receive safe guidance for danger signs, related medical departments, nearby hospital search, and a pharmacy consultation summary.

**Architecture:** Use a small React + Vite app. Keep body-location data, symptom questions, and result rules in separate data files so the first MVP can grow without rewriting the UI.

**Tech Stack:** React, Vite, TypeScript, plain CSS, browser clipboard API, external map search links.

---

## File Structure

- `package.json`: project scripts and dependencies.
- `index.html`: Vite entry HTML.
- `src/main.tsx`: React app entry point.
- `src/App.tsx`: app state and screen flow.
- `src/styles.css`: all MVP styling.
- `src/data/bodyParts.ts`: front/side/back body regions and detail regions.
- `src/data/questions.ts`: symptom questions by selected detail part.
- `src/data/results.ts`: danger signs, medical departments, and hospital search terms.
- `src/components/ViewTabs.tsx`: front/side/back selector.
- `src/components/BodyMap.tsx`: first-stage body diagram selection.
- `src/components/DetailMap.tsx`: second-stage detailed pain location selection.
- `src/components/SymptomQuestions.tsx`: symptom questionnaire.
- `src/components/ResultPanel.tsx`: safe result guidance.
- `src/utils/summary.ts`: pharmacy consultation text builder.

---

### Task 1: Scaffold the Web App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`

- [ ] **Step 1: Create `package.json`**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "typescript": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {}
}
```

- [ ] **Step 2: Create `index.html`**

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>통증 위치 안내 MVP</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Create `src/main.tsx`**

```tsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 4: Create a minimal `src/App.tsx`**

```tsx
export default function App() {
  return (
    <main className="app-shell">
      <h1>통증 위치 안내</h1>
      <p>몸 그림에서 아픈 위치를 선택해 주세요.</p>
    </main>
  );
}
```

- [ ] **Step 5: Create `src/styles.css`**

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #f6f7f9;
  color: #17202a;
}

.app-shell {
  max-width: 1180px;
  margin: 0 auto;
  padding: 28px 18px;
}

button {
  font: inherit;
}
```

- [ ] **Step 6: Install and run**

Run:

```bash
npm install
npm run dev
```

Expected: Vite shows a local URL and the browser displays “통증 위치 안내”.

---

### Task 2: Add Body Part Data

**Files:**
- Create: `src/data/bodyParts.ts`

- [ ] **Step 1: Create body part data**

```ts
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

export const bodyParts: BodyPart[] = [
  { id: "front_head", view: "front", label: "머리/얼굴", detailTitle: "머리와 얼굴" },
  { id: "front_chest", view: "front", label: "가슴", detailTitle: "가슴" },
  { id: "front_abdomen", view: "front", label: "복부", detailTitle: "복부" },
  { id: "front_pelvis", view: "front", label: "골반", detailTitle: "골반" },
  { id: "front_left_arm", view: "front", label: "왼팔", detailTitle: "왼팔" },
  { id: "front_right_arm", view: "front", label: "오른팔", detailTitle: "오른팔" },
  { id: "front_left_leg", view: "front", label: "왼다리", detailTitle: "왼다리" },
  { id: "front_right_leg", view: "front", label: "오른다리", detailTitle: "오른다리" },
  { id: "back_neck", view: "back", label: "뒷목", detailTitle: "뒷목" },
  { id: "back_shoulder", view: "back", label: "어깨/등", detailTitle: "어깨와 등" },
  { id: "back_lower_back", view: "back", label: "허리", detailTitle: "허리" }
];

export const detailParts: DetailPart[] = [
  { id: "abdomen_upper_right", parentId: "front_abdomen", label: "오른쪽 윗배" },
  { id: "abdomen_upper_center", parentId: "front_abdomen", label: "가운데 윗배" },
  { id: "abdomen_upper_left", parentId: "front_abdomen", label: "왼쪽 윗배" },
  { id: "abdomen_middle_right", parentId: "front_abdomen", label: "오른쪽 옆배" },
  { id: "abdomen_navel", parentId: "front_abdomen", label: "배꼽 주변" },
  { id: "abdomen_middle_left", parentId: "front_abdomen", label: "왼쪽 옆배" },
  { id: "abdomen_lower_right", parentId: "front_abdomen", label: "오른쪽 아랫배" },
  { id: "abdomen_lower_center", parentId: "front_abdomen", label: "가운데 아랫배" },
  { id: "abdomen_lower_left", parentId: "front_abdomen", label: "왼쪽 아랫배" },
  { id: "trapezius_upper", parentId: "back_shoulder", label: "상부 승모근 주변" },
  { id: "trapezius_middle", parentId: "back_shoulder", label: "중부 승모근 주변" },
  { id: "trapezius_lower", parentId: "back_shoulder", label: "하부 승모근 주변" }
];
```

- [ ] **Step 2: Verify TypeScript**

Run:

```bash
npm run build
```

Expected: Build succeeds.

---

### Task 3: Build First-Stage Body Diagram

**Files:**
- Create: `src/components/ViewTabs.tsx`
- Create: `src/components/BodyMap.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Create `ViewTabs.tsx`**

```tsx
import type { BodyView } from "../data/bodyParts";

type Props = {
  view: BodyView;
  onChange: (view: BodyView) => void;
};

const labels: Record<BodyView, string> = {
  front: "앞면",
  side: "옆면",
  back: "뒷면"
};

export function ViewTabs({ view, onChange }: Props) {
  return (
    <div className="view-tabs">
      {(["front", "side", "back"] as BodyView[]).map((item) => (
        <button
          key={item}
          className={view === item ? "tab active" : "tab"}
          onClick={() => onChange(item)}
        >
          {labels[item]}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `BodyMap.tsx`**

```tsx
import type { BodyPart, BodyView } from "../data/bodyParts";
import { bodyParts } from "../data/bodyParts";

type Props = {
  view: BodyView;
  selectedPartId?: string;
  onSelect: (part: BodyPart) => void;
};

export function BodyMap({ view, selectedPartId, onSelect }: Props) {
  const visibleParts = bodyParts.filter((part) => part.view === view);

  return (
    <section className="panel">
      <h2>1단계: 몸 그림에서 아픈 부위 선택</h2>
      <div className={`body-map body-map-${view}`}>
        {visibleParts.map((part) => (
          <button
            key={part.id}
            className={`body-hotspot ${part.id} ${selectedPartId === part.id ? "selected" : ""}`}
            onClick={() => onSelect(part)}
          >
            {part.label}
          </button>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Modify `App.tsx`**

```tsx
import { useState } from "react";
import { BodyMap } from "./components/BodyMap";
import { ViewTabs } from "./components/ViewTabs";
import type { BodyPart, BodyView } from "./data/bodyParts";

export default function App() {
  const [view, setView] = useState<BodyView>("front");
  const [selectedPart, setSelectedPart] = useState<BodyPart | undefined>();

  return (
    <main className="app-shell">
      <header className="hero">
        <h1>통증 위치 안내</h1>
        <p>몸 그림에서 아픈 위치를 단계적으로 선택해 주세요.</p>
      </header>

      <ViewTabs view={view} onChange={setView} />
      <BodyMap view={view} selectedPartId={selectedPart?.id} onSelect={setSelectedPart} />
    </main>
  );
}
```

- [ ] **Step 4: Add body diagram styles**

Append to `src/styles.css`:

```css
.hero {
  margin-bottom: 18px;
}

.hero h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.hero p {
  margin: 0;
  color: #536171;
}

.view-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.tab {
  border: 1px solid #d8e0ea;
  background: #fff;
  color: #344256;
  border-radius: 999px;
  padding: 9px 13px;
  font-weight: 700;
  cursor: pointer;
}

.tab.active {
  background: #235aa6;
  border-color: #235aa6;
  color: #fff;
}

.panel {
  background: #fff;
  border: 1px solid #dce3eb;
  border-radius: 8px;
  padding: 18px;
  box-shadow: 0 8px 24px rgba(23, 32, 42, 0.06);
}

.panel h2 {
  margin: 0 0 14px;
  font-size: 20px;
}

.body-map {
  position: relative;
  width: min(320px, 100%);
  height: 560px;
  margin: 0 auto;
  background: #f8ddba;
  border: 1px solid #e7bd88;
  border-radius: 90px 90px 34px 34px;
}

.body-hotspot {
  position: absolute;
  border: 1px solid #d99b5b;
  background: rgba(255, 255, 255, 0.65);
  color: #17202a;
  border-radius: 999px;
  padding: 8px 10px;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.body-hotspot.selected {
  background: #ef4444;
  border-color: #ef4444;
  color: #fff;
}

.front_head { left: 112px; top: 24px; }
.front_chest { left: 116px; top: 150px; }
.front_abdomen { left: 116px; top: 235px; }
.front_pelvis { left: 116px; top: 320px; }
.front_left_arm { left: 34px; top: 220px; }
.front_right_arm { right: 34px; top: 220px; }
.front_left_leg { left: 86px; top: 410px; }
.front_right_leg { right: 86px; top: 410px; }
.back_neck { left: 122px; top: 100px; }
.back_shoulder { left: 105px; top: 160px; }
.back_lower_back { left: 120px; top: 285px; }
```

- [ ] **Step 5: Run build**

Run:

```bash
npm run build
```

Expected: Build succeeds and body hotspots render.

---

### Task 4: Build Detail Selection Screen

**Files:**
- Create: `src/components/DetailMap.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Create `DetailMap.tsx`**

```tsx
import type { BodyPart, DetailPart } from "../data/bodyParts";
import { detailParts } from "../data/bodyParts";

type Props = {
  selectedPart: BodyPart;
  selectedDetailId?: string;
  onSelect: (detail: DetailPart) => void;
  onBack: () => void;
};

export function DetailMap({ selectedPart, selectedDetailId, onSelect, onBack }: Props) {
  const details = detailParts.filter((detail) => detail.parentId === selectedPart.id);

  return (
    <section className="panel">
      <button className="text-button" onClick={onBack}>이전으로</button>
      <h2>2단계: {selectedPart.detailTitle} 세부 위치 선택</h2>
      <div className="detail-grid">
        {details.map((detail) => (
          <button
            key={detail.id}
            className={selectedDetailId === detail.id ? "detail-cell selected" : "detail-cell"}
            onClick={() => onSelect(detail)}
          >
            {detail.label}
          </button>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Modify `App.tsx`**

```tsx
import { useState } from "react";
import { BodyMap } from "./components/BodyMap";
import { DetailMap } from "./components/DetailMap";
import { ViewTabs } from "./components/ViewTabs";
import type { BodyPart, BodyView, DetailPart } from "./data/bodyParts";

export default function App() {
  const [view, setView] = useState<BodyView>("front");
  const [selectedPart, setSelectedPart] = useState<BodyPart | undefined>();
  const [selectedDetail, setSelectedDetail] = useState<DetailPart | undefined>();

  return (
    <main className="app-shell">
      <header className="hero">
        <h1>통증 위치 안내</h1>
        <p>몸 그림에서 아픈 위치를 단계적으로 선택해 주세요.</p>
      </header>

      {!selectedPart && (
        <>
          <ViewTabs view={view} onChange={setView} />
          <BodyMap view={view} selectedPartId={selectedPart?.id} onSelect={setSelectedPart} />
        </>
      )}

      {selectedPart && (
        <DetailMap
          selectedPart={selectedPart}
          selectedDetailId={selectedDetail?.id}
          onSelect={setSelectedDetail}
          onBack={() => {
            setSelectedPart(undefined);
            setSelectedDetail(undefined);
          }}
        />
      )}
    </main>
  );
}
```

- [ ] **Step 3: Add detail styles**

Append to `src/styles.css`:

```css
.text-button {
  border: 0;
  background: transparent;
  color: #235aa6;
  font-weight: 800;
  padding: 0;
  margin-bottom: 12px;
  cursor: pointer;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.detail-cell {
  min-height: 86px;
  border: 1px solid #d8e0ea;
  background: #fff;
  color: #344256;
  border-radius: 8px;
  padding: 12px;
  font-weight: 800;
  cursor: pointer;
}

.detail-cell.selected {
  background: #ef4444;
  border-color: #ef4444;
  color: #fff;
}

@media (max-width: 720px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Run build**

Run:

```bash
npm run build
```

Expected: User can select a body part and then a detail part.

---

### Task 5: Add Symptom Questions

**Files:**
- Create: `src/data/questions.ts`
- Create: `src/components/SymptomQuestions.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create `questions.ts`**

```ts
export type Question = {
  id: string;
  label: string;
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

  if (detailPartId.startsWith("trapezius")) {
    return [
      ...commonQuestions,
      { id: "numbness", label: "팔이나 손 저림이 있나요?" },
      { id: "neckPain", label: "목을 움직이면 더 아픈가요?" },
      { id: "chestPain", label: "가슴 통증이나 숨참이 있나요?" }
    ];
  }

  return commonQuestions;
}
```

- [ ] **Step 2: Create `SymptomQuestions.tsx`**

```tsx
import { getQuestions } from "../data/questions";

export type SymptomAnswers = Record<string, string>;

type Props = {
  detailPartId: string;
  answers: SymptomAnswers;
  onChange: (answers: SymptomAnswers) => void;
  onComplete: () => void;
};

export function SymptomQuestions({ detailPartId, answers, onChange, onComplete }: Props) {
  const questions = getQuestions(detailPartId);

  return (
    <section className="panel">
      <h2>3단계: 증상 질문</h2>
      <div className="question-list">
        {questions.map((question) => (
          <label key={question.id} className="question">
            <span>{question.label}</span>
            <input
              value={answers[question.id] ?? ""}
              onChange={(event) =>
                onChange({ ...answers, [question.id]: event.target.value })
              }
              placeholder="직접 입력"
            />
          </label>
        ))}
      </div>
      <button className="primary-button" onClick={onComplete}>결과 보기</button>
    </section>
  );
}
```

- [ ] **Step 3: Add to `App.tsx`**

Use screen state: `"body" | "detail" | "questions" | "result"`.

```tsx
import { useState } from "react";
import { BodyMap } from "./components/BodyMap";
import { DetailMap } from "./components/DetailMap";
import { SymptomQuestions, type SymptomAnswers } from "./components/SymptomQuestions";
import { ViewTabs } from "./components/ViewTabs";
import type { BodyPart, BodyView, DetailPart } from "./data/bodyParts";

type Screen = "body" | "detail" | "questions" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("body");
  const [view, setView] = useState<BodyView>("front");
  const [selectedPart, setSelectedPart] = useState<BodyPart | undefined>();
  const [selectedDetail, setSelectedDetail] = useState<DetailPart | undefined>();
  const [answers, setAnswers] = useState<SymptomAnswers>({});

  return (
    <main className="app-shell">
      <header className="hero">
        <h1>통증 위치 안내</h1>
        <p>몸 그림에서 아픈 위치를 단계적으로 선택해 주세요.</p>
      </header>

      {screen === "body" && (
        <>
          <ViewTabs view={view} onChange={setView} />
          <BodyMap
            view={view}
            selectedPartId={selectedPart?.id}
            onSelect={(part) => {
              setSelectedPart(part);
              setScreen("detail");
            }}
          />
        </>
      )}

      {screen === "detail" && selectedPart && (
        <DetailMap
          selectedPart={selectedPart}
          selectedDetailId={selectedDetail?.id}
          onSelect={(detail) => {
            setSelectedDetail(detail);
            setScreen("questions");
          }}
          onBack={() => {
            setSelectedPart(undefined);
            setSelectedDetail(undefined);
            setScreen("body");
          }}
        />
      )}

      {screen === "questions" && selectedDetail && (
        <SymptomQuestions
          detailPartId={selectedDetail.id}
          answers={answers}
          onChange={setAnswers}
          onComplete={() => setScreen("result")}
        />
      )}
    </main>
  );
}
```

- [ ] **Step 4: Add question styles**

Append to `src/styles.css`:

```css
.question-list {
  display: grid;
  gap: 12px;
}

.question {
  display: grid;
  gap: 8px;
  font-weight: 800;
}

.question input {
  border: 1px solid #d8e0ea;
  border-radius: 8px;
  padding: 12px;
  font: inherit;
}

.primary-button {
  margin-top: 16px;
  width: 100%;
  border: 0;
  border-radius: 8px;
  padding: 13px;
  background: #235aa6;
  color: #fff;
  font-weight: 900;
  cursor: pointer;
}
```

- [ ] **Step 5: Run build**

Run:

```bash
npm run build
```

Expected: Detail selection opens symptom questions.

---

### Task 6: Add Result Guidance and Pharmacy Summary

**Files:**
- Create: `src/data/results.ts`
- Create: `src/utils/summary.ts`
- Create: `src/components/ResultPanel.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create `results.ts`**

```ts
export type Guidance = {
  dangerSignals: string[];
  departments: string[];
  hospitalSearch: string;
};

export function getGuidance(detailPartId: string): Guidance {
  if (detailPartId.startsWith("abdomen")) {
    return {
      dangerSignals: ["갑작스러운 심한 통증", "고열", "반복 구토", "출혈 또는 혈변"],
      departments: ["내과", "소화기내과", "응급의학과"],
      hospitalSearch: "내 주변 내과"
    };
  }

  if (detailPartId.startsWith("trapezius")) {
    return {
      dangerSignals: ["팔이나 손의 힘 빠짐", "가슴 통증", "숨참", "갑작스러운 심한 통증"],
      departments: ["정형외과", "재활의학과", "신경과"],
      hospitalSearch: "내 주변 정형외과"
    };
  }

  return {
    dangerSignals: ["갑작스러운 심한 통증", "마비", "출혈", "의식 저하"],
    departments: ["가정의학과", "내과"],
    hospitalSearch: "내 주변 병원"
  };
}
```

- [ ] **Step 2: Create `summary.ts`**

```ts
import type { BodyPart, DetailPart } from "../data/bodyParts";
import type { SymptomAnswers } from "../components/SymptomQuestions";

export function buildPharmacySummary(
  selectedPart: BodyPart,
  selectedDetail: DetailPart,
  answers: SymptomAnswers
) {
  const answerLines = Object.entries(answers)
    .filter(([, value]) => value.trim().length > 0)
    .map(([key, value]) => `- ${key}: ${value}`);

  return [
    `아픈 위치: ${selectedPart.detailTitle} > ${selectedDetail.label}`,
    "증상 답변:",
    answerLines.length > 0 ? answerLines.join("\n") : "- 입력된 답변 없음",
    "상담 요청: 약을 사도 되는지, 병원에 먼저 가야 하는지 확인하고 싶습니다."
  ].join("\n");
}
```

- [ ] **Step 3: Create `ResultPanel.tsx`**

```tsx
import type { BodyPart, DetailPart } from "../data/bodyParts";
import { getGuidance } from "../data/results";
import type { SymptomAnswers } from "./SymptomQuestions";
import { buildPharmacySummary } from "../utils/summary";

type Props = {
  selectedPart: BodyPart;
  selectedDetail: DetailPart;
  answers: SymptomAnswers;
  onRestart: () => void;
};

export function ResultPanel({ selectedPart, selectedDetail, answers, onRestart }: Props) {
  const guidance = getGuidance(selectedDetail.id);
  const summary = buildPharmacySummary(selectedPart, selectedDetail, answers);
  const hospitalUrl = `https://map.naver.com/p/search/${encodeURIComponent(guidance.hospitalSearch)}`;

  async function copySummary() {
    await navigator.clipboard.writeText(summary);
    alert("약사 상담용 증상 정리를 복사했습니다.");
  }

  return (
    <section className="panel">
      <h2>안내 결과</h2>
      <div className="result-box">
        <strong>선택 위치</strong>
        <p>{selectedPart.detailTitle} &gt; {selectedDetail.label}</p>
      </div>

      <div className="result-box warning">
        <strong>위험 신호</strong>
        <ul>
          {guidance.dangerSignals.map((signal) => <li key={signal}>{signal}</li>)}
        </ul>
      </div>

      <div className="result-box">
        <strong>관련 진료과</strong>
        <p>{guidance.departments.join(", ")}</p>
      </div>

      <a className="primary-link" href={hospitalUrl} target="_blank" rel="noreferrer">
        근처 병원 찾기
      </a>

      <button className="secondary-button" onClick={copySummary}>
        약사 상담용 증상 정리 복사
      </button>

      <p className="safety-note">
        이 앱은 진단을 제공하지 않습니다. 증상이 심하거나 갑자기 발생했다면 119 또는 응급실을 이용하세요.
      </p>

      <button className="text-button" onClick={onRestart}>처음부터 다시 선택</button>
    </section>
  );
}
```

- [ ] **Step 4: Modify `App.tsx` to render result**

Add import:

```tsx
import { ResultPanel } from "./components/ResultPanel";
```

Add inside `<main>`:

```tsx
{screen === "result" && selectedPart && selectedDetail && (
  <ResultPanel
    selectedPart={selectedPart}
    selectedDetail={selectedDetail}
    answers={answers}
    onRestart={() => {
      setScreen("body");
      setSelectedPart(undefined);
      setSelectedDetail(undefined);
      setAnswers({});
    }}
  />
)}
```

- [ ] **Step 5: Add result styles**

Append to `src/styles.css`:

```css
.result-box {
  border: 1px solid #d8e0ea;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  background: #fff;
}

.result-box p {
  margin: 6px 0 0;
  color: #344256;
}

.result-box.warning {
  background: #fff7ed;
  border-color: #fed7aa;
  color: #9a3412;
}

.primary-link,
.secondary-button {
  display: block;
  width: 100%;
  text-align: center;
  border-radius: 8px;
  padding: 13px;
  font-weight: 900;
  text-decoration: none;
  margin-bottom: 10px;
}

.primary-link {
  background: #235aa6;
  color: #fff;
}

.secondary-button {
  border: 1px solid #235aa6;
  background: #fff;
  color: #235aa6;
  cursor: pointer;
}

.safety-note {
  color: #64748b;
  line-height: 1.55;
  margin: 12px 0;
}
```

- [ ] **Step 6: Run build**

Run:

```bash
npm run build
```

Expected: Result screen shows danger signs, departments, hospital link, and copy button.

---

### Task 7: Manual MVP Verification

**Files:**
- No file changes.

- [ ] **Step 1: Run the app**

Run:

```bash
npm run dev
```

Expected: Vite local URL opens.

- [ ] **Step 2: Verify front abdomen flow**

Manual steps:

1. Select `앞면`.
2. Click `복부`.
3. Click `오른쪽 아랫배`.
4. Fill symptom questions.
5. Click `결과 보기`.

Expected:

- Result shows selected location.
- Result shows abdomen-related danger signs.
- Result shows 내과, 소화기내과, 응급의학과.
- Hospital search opens Naver Map search.
- Pharmacy summary copy button works.

- [ ] **Step 3: Verify back shoulder flow**

Manual steps:

1. Return to start.
2. Select `뒷면`.
3. Click `어깨/등`.
4. Click `중부 승모근 주변`.
5. Fill symptom questions.
6. Click `결과 보기`.

Expected:

- Result shows selected location.
- Result shows shoulder/back-related danger signs.
- Result shows 정형외과, 재활의학과, 신경과.
- Pharmacy summary copy button works.

- [ ] **Step 4: Production build**

Run:

```bash
npm run build
```

Expected: Build succeeds without TypeScript errors.

---

## Self-Review

Spec coverage:

- 그림 기반 단계형 선택: covered by Tasks 2, 3, 4.
- 앞면/옆면/뒷면 구조: covered by Task 3, with side data expandable after MVP.
- 세부 위치 선택: covered by Task 4.
- 증상 질문: covered by Task 5.
- 위험 신호 and 진료과 안내: covered by Task 6.
- 근처 병원 찾기: covered by Task 6.
- 약사 상담용 정리: covered by Task 6.
- 병명 확정 and 약 이름 추천 제외: reflected in result copy and safety note.

Known MVP limitation:

- The first build uses simplified CSS body shapes. Later versions can replace these with detailed SVG body illustrations while keeping the same data and click flow.

