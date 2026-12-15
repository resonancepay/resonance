import { Container, Text } from "@resonance/ui";
import { FlagIcon, JobIcon, ScoreIcon } from "@resonance/ui/icons";
import { ReactNode } from "react";
import { ScoreSummary } from "../types/score.type";

const StatCard = ({
  label,
  value,
  icon,
  badge,
  highlight,
}: {
  label: string;
  value: string;
  icon: ReactNode;
  badge?: ReactNode;
  highlight?: boolean;
}) => (
  <Container
    className={`rounded-xl p-3 min-h-20 flex items-center justify-between gap-3 ${
      highlight ? "bg-brand-bg-bold" : "bg-surface border-[0.5px] border-border"
    }`}
  >
    <Container>
      <Text
        variant="bodyXSmall"
        tone={highlight ? undefined : "secondary"}
        className={highlight ? "text-white/80" : undefined}
      >
        {label}
      </Text>
      <Container className="flex items-center gap-1.5 mt-2">
        <Text
          variant="h4"
          tone={highlight ? undefined : "primary"}
          className={highlight ? "text-white" : undefined}
        >
          {value}
        </Text>
        {badge}
      </Container>
    </Container>
    {icon}
  </Container>
);

interface ScoreStatCardsProps {
  summary: ScoreSummary;
}

export const ScoreStatCards = ({ summary }: ScoreStatCardsProps) => (
  <Container className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr_1fr] gap-3">
    <StatCard
      highlight
      label="Overall Score"
      value={summary.total_jobs ? `${summary.overall}%` : "–"}
      icon={<ScoreIcon size={26} className="text-white/40" />}
      badge={
        summary.change !== null && summary.change !== 0 ? (
          <Container
            className={`rounded px-1 py-0.5 ${
              summary.change > 0 ? "bg-success-bg-light" : "bg-danger-bg-light"
            }`}
          >
            <Text
              variant="bodyXSmall"
              tone={summary.change > 0 ? "success" : "danger"}
            >
              {summary.change > 0 ? "+" : ""}
              {summary.change}
            </Text>
          </Container>
        ) : null
      }
    />
    <StatCard
      label="Total Jobs"
      value={String(summary.total_jobs)}
      icon={<JobIcon size={26} className="text-brand-secondary-text-icons" />}
    />
    <StatCard
      label="Flagged Jobs"
      value={String(summary.flagged_jobs).padStart(2, "0")}
      icon={<FlagIcon size={26} className="text-danger-text-icons" />}
    />
  </Container>
);
