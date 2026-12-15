"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import {
  SCORE_BAR_COLOUR,
  SCORE_LEVELS,
  SCORE_WEIGHTS,
} from "../../utils/score-stats";

// Each part of the score, its weight, and what full marks look like.
const PARTS = [
  {
    label: "Checklist Completion",
    max: "100/100",
    weight: SCORE_WEIGHTS.checklist_completion,
    colour: "var(--color-danger-text-icons)",
    swatch: "bg-danger-text-icons",
  },
  {
    label: "On-Time Arrival",
    max: "100/100",
    weight: SCORE_WEIGHTS.ontime_arrival,
    colour: "var(--color-blue-text-icons)",
    swatch: "bg-blue-text-icons",
  },
  {
    label: "Client Rating",
    max: "5.0/5.0",
    weight: SCORE_WEIGHTS.client_rating,
    colour: "var(--color-purple-text-icons)",
    swatch: "bg-purple-text-icons",
  },
];

// Bar width for each level, roughly where the level starts.
const LEVEL_WIDTH: Record<string, number> = {
  Excellent: 100,
  Average: 50,
  Poor: 28,
};

const SIZE = 120;
const STROKE = 22;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 3; // px between segments

// Fixed weights, so the segments are worked out once.
const SEGMENTS = PARTS.map((part, index) => {
  const start = PARTS.slice(0, index).reduce(
    (sum, p) => sum + p.weight * CIRCUMFERENCE,
    0,
  );
  const length = part.weight * CIRCUMFERENCE;
  // Label sits at the middle of the segment.
  const angle =
    ((start + length / 2) / CIRCUMFERENCE) * 2 * Math.PI - Math.PI / 2;
  return {
    ...part,
    start,
    length,
    labelX: SIZE / 2 + RADIUS * Math.cos(angle),
    labelY: SIZE / 2 + RADIUS * Math.sin(angle),
  };
});

const Donut = () => {
  return (
    <Container
      className="relative shrink-0"
      style={{ width: SIZE, height: SIZE }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        role="img"
        aria-label="Checklist completion 40%, on-time arrival 40%, client rating 20%"
      >
        {SEGMENTS.map((segment) => (
          <circle
            key={segment.label}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={segment.colour}
            strokeWidth={STROKE}
            strokeDasharray={`${segment.length - GAP} ${CIRCUMFERENCE}`}
            strokeDashoffset={-segment.start}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        ))}
      </svg>
      {SEGMENTS.map((segment) => (
        <Container
          key={segment.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface shadow-sm px-1.5 py-0.5"
          style={{ left: segment.labelX, top: segment.labelY }}
        >
          <Text variant="bodyXSmall" tone="primary">
            {Math.round(segment.weight * 100)}%
          </Text>
        </Container>
      ))}
    </Container>
  );
};

interface ScoreBreakdownModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScoreBreakdownModal = ({
  isOpen,
  onClose,
}: ScoreBreakdownModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose} width={400}>
    <Container className="px-3 pt-3 pb-4">
      <Text variant="h5" tone="primary">
        Score Breakdown
      </Text>
      <Text variant="bodyXSmall" tone="secondary" className="mt-1">
        This is how your overall performance score for a job is calculated
      </Text>

      <Container className="mt-4 rounded-xl bg-muted p-4 flex flex-col sm:flex-row items-center gap-4">
        <Donut />
        <Container className="flex flex-col gap-3">
          {PARTS.map((part) => (
            <Container key={part.label} className="flex items-center gap-2">
              <Container
                className={`size-3 rounded-sm shrink-0 ${part.swatch}`}
              />
              <Text variant="bodyXSmall" tone="primary">
                {part.label}{" "}
                <Text as="span" variant="bodyXSmall" tone="secondary">
                  ({part.max})
                </Text>
              </Text>
            </Container>
          ))}
        </Container>
      </Container>

      <Container className="mt-2 rounded-xl bg-muted p-4">
        <Text variant="bodySmall" tone="primary" className="mb-3">
          Score Levels
        </Text>
        <Container className="flex flex-col gap-3">
          {SCORE_LEVELS.map((level) => (
            <Container key={level.label}>
              <Container className="flex items-center justify-between">
                <Text variant="bodyXSmall" tone={level.tone}>
                  {level.label}
                </Text>
                <Text variant="bodyXSmall" tone="primary">
                  {level.range}
                </Text>
              </Container>
              <Container className="mt-1.5 h-1 rounded-full bg-surface overflow-hidden">
                <Container
                  className={`h-full rounded-full ${SCORE_BAR_COLOUR[level.tone]}`}
                  style={{ width: `${LEVEL_WIDTH[level.label]}%` }}
                />
              </Container>
            </Container>
          ))}
        </Container>
      </Container>
    </Container>

    <Container className="border-t-[0.5px] border-border pt-4 px-2 pb-2">
      <Button className="w-full" variant="neutral" onClick={onClose}>
        Cancel
      </Button>
    </Container>
  </Modal>
);
