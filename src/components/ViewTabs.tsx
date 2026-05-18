import type { BodyView } from "../data/bodyParts";
import { viewLabels } from "../data/bodyParts";

type Props = {
  view: BodyView;
  onChange: (view: BodyView) => void;
};

export function ViewTabs({ view, onChange }: Props) {
  return (
    <div className="view-tabs" aria-label="몸 방향 선택">
      {(["front", "side", "back"] as BodyView[]).map((item) => (
        <button
          key={item}
          className={view === item ? "tab active" : "tab"}
          onClick={() => onChange(item)}
          type="button"
        >
          {viewLabels[item]}
        </button>
      ))}
    </div>
  );
}

