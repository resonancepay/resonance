"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import { useState } from "react";
import { formatMonth, MonthPicker } from "./month-picker";

// Month range as "YYYY-MM"; null = open-ended.
export interface MonthRange {
  from: string | null;
  to: string | null;
}

export const NO_MONTH_RANGE: MonthRange = { from: null, to: null };

// "All", "Mar 2026 - Apr 2026", "From Mar 2026" or "Up to Apr 2026".
export const describeMonthRange = ({ from, to }: MonthRange) => {
  if (from && to)
    return from === to
      ? formatMonth(from)
      : `${formatMonth(from)} - ${formatMonth(to)}`;
  if (from) return `From ${formatMonth(from)}`;
  if (to) return `Up to ${formatMonth(to)}`;
  return "All";
};

// Is "2026-04-08" inside the range?
export const isInMonthRange = (isoDate: string, { from, to }: MonthRange) => {
  const month = isoDate.slice(0, 7);
  return (!from || month >= from) && (!to || month <= to);
};

interface MonthRangeFilterModalProps {
  isOpen: boolean;
  value: MonthRange;
  onClose: () => void;
  onSave: (value: MonthRange) => void;
}

const Field = ({
  label,
  onClear,
  children,
}: {
  label: string;
  onClear: () => void;
  children: React.ReactNode;
}) => (
  <Container>
    <Container className="flex items-center justify-between mb-2">
      <Text variant="bodyXSmall" tone="primary">
        {label}
      </Text>
      <Container as="button" type="button" onClick={onClear}>
        <Text variant="bodyXSmall" tone="danger">
          Clear
        </Text>
      </Container>
    </Container>
    {children}
  </Container>
);

// The draft only reaches Pay History on Save; Cancel throws it away.
const FilterForm = ({
  value,
  onClose,
  onSave,
}: Omit<MonthRangeFilterModalProps, "isOpen">) => {
  const [draft, setDraft] = useState(value);

  return (
    <>
      <Container className="px-2 pt-2 pb-3 border-b border-border">
        <Text variant="bodySmall" tone="primary">
          Filter
        </Text>
      </Container>

      <Container className="px-2 py-4 flex flex-col gap-4">
        <Field
          label="From Date"
          onClear={() => setDraft((d) => ({ ...d, from: null }))}
        >
          <MonthPicker
            value={draft.from}
            max={draft.to}
            onChange={(from) => setDraft((d) => ({ ...d, from }))}
          />
        </Field>
        <Field
          label="To Date"
          onClear={() => setDraft((d) => ({ ...d, to: null }))}
        >
          <MonthPicker
            value={draft.to}
            min={draft.from}
            onChange={(to) => setDraft((d) => ({ ...d, to }))}
          />
        </Field>
      </Container>

      <Container className="border-t-[0.5px] border-border pt-3 px-2 pb-2 flex gap-2.5">
        <Button
          className="w-full"
          size="small"
          variant="neutral"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          className="w-full"
          size="small"
          variant="primary"
          onClick={() => onSave(draft)}
        >
          Save
        </Button>
      </Container>
    </>
  );
};

export const MonthRangeFilterModal = ({
  isOpen,
  ...props
}: MonthRangeFilterModalProps) => (
  <Modal isOpen={isOpen} onClose={props.onClose} width={300}>
    {/* Remounts on each open so the draft starts from the applied filter. */}
    <FilterForm key={String(isOpen)} {...props} />
  </Modal>
);
