import clsx from "clsx";
import styles from "./scoreChart.module.css";

function getScoreColor(score) {
  if (!score) return "#FFF";
  if (score >= 80) return "#4ABB8A";
  if (score >= 60) return "#8CB96A";
  if (score >= 40) return "#CDB64B";
  if (score >= 20) return "#E87336";
  return "#E23131";
}

export default function ScoreChart({
  score,
  size = "60px",
  borderSize = "4px",
  background = "#081c22",
  color,
  className,
  textClassName,
}) {
  const numericScore = Number(score);
  const value = Number.isFinite(numericScore)
    ? Math.min(100, Math.max(0, Math.trunc(numericScore)))
    : 0;

  return (
    <div
      className={clsx(styles.scoreChart, className)}
      style={{
        "--p": value,
        "--w": size,
        "--b": borderSize,
        "--bg": background,
        "--c": color || getScoreColor(value),
      }}
    >
      <div className={textClassName}>
        {value || "N/A"}
        <span className="ml-px align-super text-[8px] lg:text-[11px]">
          {value ? "%" : ""}
        </span>
      </div>
    </div>
  );
}
