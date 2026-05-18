import type { BodyPart, DetailPart } from "../data/bodyParts";
import { getGuidance } from "../data/results";
import { buildPainInfoList } from "../utils/painInfoList";
import { buildPainSearchLinks } from "../utils/searchLinks";
import { buildPharmacySummary } from "../utils/summary";
import type { SymptomAnswers } from "./SymptomQuestions";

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
  const searchLinks = buildPainSearchLinks(selectedPart.detailTitle, selectedDetail.label);
  const painInfoItems = buildPainInfoList(selectedDetail.id);

  async function copySummary() {
    await navigator.clipboard.writeText(summary);
    window.alert("약사 상담용 증상 정리를 복사했습니다.");
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <span>4단계</span>
        <h2>안내 결과</h2>
      </div>

      <div className="result-box">
        <strong>선택 위치</strong>
        <p>
          {selectedPart.detailTitle} &gt; {selectedDetail.label}
        </p>
      </div>

      <div className="result-box warning">
        <strong>위험 신호</strong>
        <ul>
          {guidance.dangerSignals.map((signal) => (
            <li key={signal}>{signal}</li>
          ))}
        </ul>
      </div>

      <div className="result-box">
        <strong>관련 진료과</strong>
        <p>{guidance.departments.join(", ")}</p>
      </div>

      <a className="primary-link" href={hospitalUrl} target="_blank" rel="noreferrer">
        근처 병원 찾기
      </a>

      <div className="result-box">
        <strong>통증 정보 바로 보기</strong>
        <p>선택한 위치 기준으로 네이버와 구글 검색을 바로 열 수 있습니다.</p>
        <div className="search-link-grid">
          {searchLinks.map((link) => (
            <a key={link.label} className="search-link-card" href={link.url} target="_blank" rel="noreferrer">
              <span>{link.label}</span>
              <small>{link.description}</small>
            </a>
          ))}
        </div>
      </div>

      <div className="result-box">
        <strong>통증 관련 확인 리스트</strong>
        <ul className="pain-info-list">
          {painInfoItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <button className="secondary-button" onClick={copySummary} type="button">
        약사 상담용 증상 정리 복사
      </button>

      <pre className="summary-preview">{summary}</pre>

      <p className="safety-note">
        이 앱은 진단을 제공하지 않습니다. 증상이 심하거나 갑자기 발생했거나 생명에 위협이 될 수 있다고 느껴지면
        119 또는 응급실을 이용하세요.
      </p>

      <button className="text-button" onClick={onRestart} type="button">
        처음부터 다시 선택
      </button>
    </section>
  );
}
