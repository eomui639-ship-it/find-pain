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
    <section className="panel map-panel">
      <div className="panel-heading">
        <span>1단계</span>
        <h2>몸 그림에서 아픈 부위를 누르세요</h2>
      </div>
      <div className={`body-map body-map-${view}`} aria-label={`${view} body map`}>
        <div className="three-d-badge">3D 스타일 보기</div>
        <svg className="human-svg" viewBox="0 0 240 560" role="img" aria-label="사람 몸 그림">
          <path
            className="human-silhouette"
            d="M120 17
            C93 17 79 38 83 63
            C84 73 90 82 99 88
            L99 106
            C76 113 57 128 49 154
            C43 175 39 199 34 225
            C30 247 25 271 18 292
            C14 306 17 322 27 328
            C37 334 48 326 52 312
            C57 294 61 276 65 257
            C68 241 71 225 76 210
            L76 276
            C76 301 70 331 61 362
            C53 391 50 426 55 468
            C58 496 58 522 51 540
            C47 551 55 558 66 550
            C83 539 93 519 95 489
            C98 449 102 408 111 370
            C113 361 127 361 129 370
            C138 408 142 449 145 489
            C147 519 157 539 174 550
            C185 558 193 551 189 540
            C182 522 182 496 185 468
            C190 426 187 391 179 362
            C170 331 164 301 164 276
            L164 210
            C169 225 172 241 175 257
            C179 276 183 294 188 312
            C192 326 203 334 213 328
            C223 322 226 306 222 292
            C215 271 210 247 206 225
            C201 199 197 175 191 154
            C183 128 164 113 141 106
            L141 88
            C150 82 156 73 157 63
            C161 38 147 17 120 17Z"
          />
          <path className="human-line" d="M101 109 C110 119 130 119 139 109" />
          <path className="human-line" d="M78 184 C100 199 140 199 162 184" />
          <path className="human-line" d="M82 276 C103 287 137 287 158 276" />
          <path className="human-line" d="M120 292 L120 352" />
        </svg>
        {visibleParts.map((part) => (
          <button
            key={part.id}
            className={`body-hotspot ${part.id} ${selectedPartId === part.id ? "selected" : ""}`}
            onClick={() => onSelect(part)}
            type="button"
          >
            {part.label}
          </button>
        ))}
      </div>
      <p className="helper-text">앞면, 옆면, 뒷면을 바꿔 실제 아픈 쪽과 가까운 위치를 먼저 고릅니다.</p>
    </section>
  );
}
