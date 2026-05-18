import { useState } from "react";
import { BodyMap } from "./components/BodyMap";
import { DetailMap } from "./components/DetailMap";
import { ResultPanel } from "./components/ResultPanel";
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
        <p className="eyebrow">MVP</p>
        <h1>통증 위치 안내</h1>
        <p>몸 그림에서 아픈 위치를 누르고, 필요한 병원/약국 상담 정보를 정리하세요.</p>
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
          onBack={() => setScreen("detail")}
          onComplete={() => setScreen("result")}
        />
      )}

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
    </main>
  );
}

