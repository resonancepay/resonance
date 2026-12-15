import { Container, Text } from "@resonance/ui";
import { getScoreTone, SCORE_BAR_COLOUR } from "../utils/score-stats";

interface ScoreBarProps {
  label: string;
  value: string;
  // 0–100, for the bar width and colour.
  percent: number;
  // "card" for the sidebar, "plain" inside modals.
  variant?: "card" | "plain";
}

export const ScoreBar = ({
  label,
  value,
  percent,
  variant = "card",
}: ScoreBarProps) => (
  <Container
    className={
      variant === "card"
        ? "bg-surface border-[0.5px] border-border rounded-xl px-3 py-3"
        : "py-1"
    }
  >
    <Container className="flex items-center justify-between gap-3">
      <Text variant="bodyXSmall" tone="secondary">
        {label}
      </Text>
      <Text variant={variant === "card" ? "bodySmall" : "h5"} tone="primary">
        {value}
      </Text>
    </Container>
    <Container
      className="mt-2.5 h-1 rounded-full bg-muted overflow-hidden"
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <Container
        className={`h-full rounded-full ${SCORE_BAR_COLOUR[getScoreTone(percent)]}`}
        style={{ width: `${percent}%` }}
      />
    </Container>
  </Container>
);

// The three parts of a score, shared by the sidebar and the job modal.
export const ScoreBars = ({
  checklistCompletion,
  ontimeArrival,
  clientRating,
  variant,
}: {
  checklistCompletion: number;
  ontimeArrival: number;
  clientRating: number;
  variant?: "card" | "plain";
}) => (
  <Container
    className={`flex flex-col ${variant === "plain" ? "gap-4" : "gap-2"}`}
  >
    <ScoreBar
      variant={variant}
      label="Checklist Completion"
      value={`${checklistCompletion}%`}
      percent={checklistCompletion}
    />
    <ScoreBar
      variant={variant}
      label="On-Time Arrival"
      value={`${ontimeArrival}%`}
      percent={ontimeArrival}
    />
    <ScoreBar
      variant={variant}
      label="Client Rating"
      value={`${clientRating.toFixed(1)}/5.0`}
      percent={(clientRating / 5) * 100}
    />
  </Container>
);
