import { Container, Text } from "@resonance/ui";
import { InfoIcon } from "@resonance/ui/icons";
import { ScoreSummary } from "../types/score.type";
import { ScoreBars } from "./score-bar";

interface ScoreBreakdownProps {
  summary: ScoreSummary;
  onExplain: () => void;
}

export const ScoreBreakdown = ({ summary, onExplain }: ScoreBreakdownProps) => (
  <Container>
    <Container className="flex items-center justify-between mb-2">
      <Text variant="bodySmall" tone="primary">
        Score Breakdown
      </Text>
      <Container
        as="button"
        type="button"
        aria-label="How is my score worked out?"
        onClick={onExplain}
        className="text-secondary flex items-center cursor-pointer"
      >
        <InfoIcon size={16} />
      </Container>
    </Container>
    <ScoreBars
      checklistCompletion={summary.checklist_completion}
      ontimeArrival={summary.ontime_arrival}
      clientRating={summary.client_rating}
    />
  </Container>
);
