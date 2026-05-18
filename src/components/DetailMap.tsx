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
  const visualType = selectedPart.id === "front_abdomen"
    ? "abdomen"
    : selectedPart.id === "back_shoulder"
      ? "shoulder"
      : "generic";

  return (
    <section className="panel">
      <button className="text-button" onClick={onBack} type="button">
        이전으로
      </button>
      <div className="panel-heading">
        <span>2단계</span>
        <h2>{selectedPart.detailTitle}에서 더 자세한 위치를 누르세요</h2>
      </div>
      {details.length === 0 ? (
        <button
          className="detail-cell selected"
          onClick={() =>
            onSelect({
              id: `${selectedPart.id}_general`,
              parentId: selectedPart.id,
              label: `${selectedPart.label} 전체`
            })
          }
          type="button"
        >
          {selectedPart.label} 전체
        </button>
      ) : (
        <div className={`detail-visual detail-visual-${visualType}`}>
          <div className="detail-figure" aria-hidden="true">
            {visualType === "abdomen" && (
              <>
                <div className="abdomen-outline" />
                <div className="navel-dot" />
              </>
            )}
            {visualType === "shoulder" && (
              <>
                <div className="back-outline" />
                <div className="neck-column" />
                <div className="shoulder-band shoulder-upper" />
                <div className="shoulder-band shoulder-middle" />
                <div className="shoulder-band shoulder-lower" />
              </>
            )}
            {visualType === "generic" && <div className="generic-outline" />}
          </div>
          {details.map((detail) => (
            <button
              key={detail.id}
              className={
                selectedDetailId === detail.id
                  ? `detail-hotspot ${detail.id} selected`
                  : `detail-hotspot ${detail.id}`
              }
              onClick={() => onSelect(detail)}
              type="button"
            >
              {detail.label}
            </button>
          ))}
        </div>
      )}
      <p className="helper-text">복부, 어깨/등처럼 넓은 부위는 확대된 그림처럼 세부 위치를 다시 선택합니다.</p>
    </section>
  );
}
