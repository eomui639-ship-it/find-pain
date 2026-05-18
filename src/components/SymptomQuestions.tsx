import { getQuestions } from "../data/questions";

export type SymptomAnswers = Record<string, string>;

type Props = {
  detailPartId: string;
  answers: SymptomAnswers;
  onChange: (answers: SymptomAnswers) => void;
  onBack: () => void;
  onComplete: () => void;
};

export function SymptomQuestions({ detailPartId, answers, onChange, onBack, onComplete }: Props) {
  const questions = getQuestions(detailPartId);

  return (
    <section className="panel">
      <button className="text-button" onClick={onBack} type="button">
        이전으로
      </button>
      <div className="panel-heading">
        <span>3단계</span>
        <h2>증상을 간단히 입력하세요</h2>
      </div>
      <div className="question-list">
        {questions.map((question) => (
          <label key={question.id} className="question">
            <span>{question.label}</span>
            <input
              value={answers[question.id] ?? ""}
              onChange={(event) => onChange({ ...answers, [question.id]: event.target.value })}
              placeholder="직접 입력"
            />
          </label>
        ))}
      </div>
      <button className="primary-button" onClick={onComplete} type="button">
        결과 보기
      </button>
    </section>
  );
}

