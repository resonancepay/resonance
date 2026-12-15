import { Container, Text } from "@resonance/ui";
import { FlagIcon, JobIcon, NextIcon, ScoreIcon } from "@resonance/ui/icons";
import { ScoredJob } from "../types/score.type";
import { formatShortDate } from "../utils/score-format";

interface ScoreJobItemProps {
  job: ScoredJob;
  onClick: () => void;
}

export const ScoreJobItem = ({ job, onClick }: ScoreJobItemProps) => (
  <Container
    as="button"
    type="button"
    onClick={onClick}
    className="w-full text-left cursor-pointer hover:bg-muted transition-colors flex items-center gap-3 bg-surface border-[0.5px] border-border rounded-xl p-2 pr-4"
  >
    <Container className="size-10 shrink-0 rounded-lg bg-brand-secondary-bg-light flex items-center justify-center">
      <JobIcon size={18} className="text-brand-secondary-text-icons" />
    </Container>
    <Container className="flex-1 min-w-0">
      <Text variant="bodySmall" tone="primary" className="truncate">
        {job.site_name}
      </Text>
      <Text variant="bodyXSmall" tone="secondary">
        {formatShortDate(job.date)}
      </Text>
    </Container>
    {job.flagged && (
      <Container className="hidden sm:flex items-center gap-1 rounded-md bg-warning-bg-light px-2 py-1 shrink-0">
        <FlagIcon size={12} className="text-warning-text-icons" />
        <Text variant="bodyXSmall" tone="warning">
          Flagged Job
        </Text>
      </Container>
    )}
    <Container className="flex items-center gap-1 shrink-0 w-14 justify-end">
      {job.flagged && (
        <FlagIcon size={12} className="sm:hidden text-warning-text-icons" />
      )}
      <ScoreIcon size={16} className="text-brand-bg-bold" />
      <Text variant="buttonXS" tone="primary">
        {job.score}%
      </Text>
    </Container>
    <NextIcon size={18} className="text-primary shrink-0" />
  </Container>
);
