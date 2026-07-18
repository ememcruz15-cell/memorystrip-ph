import { frames } from "../data";
import type { FrameTheme } from "../types";

type Props = {
  selected?: FrameTheme;
  onSelect: (frame: FrameTheme) => void;
};

export default function FrameSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="selection-grid">
      {frames.map((frame: {
  id: string;
  name: string;
  description: string;
}) => (
        <button
          key={frame.id}
          className={`frame-card ${
  selected === frame.id ? "selected" : ""
}`}
          onClick={() => onSelect(frame.id as FrameTheme)}
        >
          <h3>{frame.name}</h3>
          <p>{frame.description}</p>
        </button>
      ))}
    </div>
  );
}