"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import { FlagIcon } from "@resonance/ui/icons";
import { useState } from "react";
import { ScoredJob } from "../../types/score.type";
import { formatLongDate } from "../../utils/score-format";
import { ScoreBars } from "../score-bar";

const InfoRow = ({
  label,
  primary,
  secondary,
  bordered,
}: {
  label: string;
  primary: string;
  secondary: string;
  bordered?: boolean;
}) => (
  <Container
    className={`flex items-start justify-between gap-4 py-3 ${bordered ? "border-b border-border" : ""}`}
  >
    <Text variant="bodyXSmall" tone="secondary" className="shrink-0">
      {label}
    </Text>
    <Container className="text-right">
      <Text variant="bodyXSmall" tone="primary">
        {primary}
      </Text>
      <Text variant="bodyXSmall" tone="secondary">
        {secondary}
      </Text>
    </Container>
  </Container>
);

interface JobPerformanceModalProps {
  job: ScoredJob | null;
  onClose: () => void;
}

export const JobPerformanceModal = ({
  job,
  onClose,
}: JobPerformanceModalProps) => {
  // Keep showing the last job while the modal fades out.
  const [shown, setShown] = useState(job);
  if (job && job !== shown) setShown(job);
  if (!shown) return null;

  return (
    <Modal isOpen={!!job} onClose={onClose} width={420}>
      <Container className="px-3 pt-3 pb-4">
        <Text variant="h5" tone="primary" className="mb-4">
          Job Performance Breakdown
        </Text>
        <ScoreBars
          variant="plain"
          checklistCompletion={shown.checklist_completion}
          ontimeArrival={shown.ontime_arrival}
          clientRating={shown.client_rating}
        />

        {shown.flagged && (
          <Container className="mt-5 rounded-xl bg-warning-bg-light px-3 py-3">
            <Container className="flex items-center gap-1.5 mb-1">
              <FlagIcon size={14} className="text-warning-text-icons" />
              <Text variant="bodyXSmall" tone="warning">
                This job was flagged
              </Text>
            </Container>
            <Text variant="bodyXSmall" tone="primary">
              {shown.flag_reason || "No reason was given."}
            </Text>
          </Container>
        )}
      </Container>

      <Container className="px-3 pt-4 border-t border-border">
        <Text variant="h5" tone="primary" className="mb-1">
          Job Information
        </Text>
        <InfoRow
          bordered
          label="Job Place:"
          primary={shown.site_name}
          secondary={shown.address}
        />
        <InfoRow
          label="Time:"
          primary={formatLongDate(shown.date)}
          secondary={shown.start_time}
        />
      </Container>

      <Container className="border-t-[0.5px] border-border mt-2 pt-4 px-2 pb-2">
        <Button className="w-full" variant="neutral" onClick={onClose}>
          Cancel
        </Button>
      </Container>
    </Modal>
  );
};
