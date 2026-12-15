"use client";

import { Container, Text } from "@resonance/ui";
import { CheckIcon, ChevronDownIcon } from "@resonance/ui/icons";
import { Popover } from "antd";
import { useState } from "react";
import { ScoreYear } from "../types/score.type";
import { ALL_YEARS } from "../utils/score-stats";

const labelFor = (year: ScoreYear) => (year === ALL_YEARS ? "All Year" : year);

interface YearSelectProps {
  value: ScoreYear;
  years: string[];
  onChange: (year: ScoreYear) => void;
}

export const YearSelect = ({ value, years, onChange }: YearSelectProps) => {
  const [open, setOpen] = useState(false);

  const content = (
    <Container className="py-1 min-w-32">
      {[ALL_YEARS, ...years].map((year) => (
        <Container
          key={year}
          as="button"
          type="button"
          onClick={() => {
            onChange(year);
            setOpen(false);
          }}
          className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-muted"
        >
          <Text variant="bodySmall" tone="primary">
            {labelFor(year)}
          </Text>
          {year === value && (
            <CheckIcon size={14} className="text-brand-secondary-text-icons" />
          )}
        </Container>
      ))}
    </Container>
  );

  return (
    <Popover
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      placement="bottomRight"
      arrow={false}
      content={content}
      classNames={{
        root: "!p-0",
        container:
          "!p-0 !rounded-2xl !shadow-lg !bg-surface border border-border overflow-hidden",
      }}
    >
      <Container
        as="button"
        type="button"
        className="flex items-center gap-2 rounded-lg bg-surface border border-border px-3 py-2"
      >
        <Text variant="bodyXSmall" tone="primary">
          {labelFor(value)}
        </Text>
        <ChevronDownIcon size={14} className="text-secondary" />
      </Container>
    </Popover>
  );
};
