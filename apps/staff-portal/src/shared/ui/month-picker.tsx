"use client";

import { Container, Text } from "@resonance/ui";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DateIcon,
} from "@resonance/ui/icons";
import { Popover } from "antd";
import { useState } from "react";

// "2026-04" → "Apr 2026"
export const formatMonth = (month: string) =>
  new Date(`${month}-01T00:00:00`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const toKey = (year: number, month: number) =>
  `${year}-${String(month + 1).padStart(2, "0")}`;

interface MonthPickerProps {
  // "YYYY-MM" or null.
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  // Months outside min/max ("YYYY-MM") can't be picked.
  min?: string | null;
  max?: string | null;
}

export const MonthPicker = ({
  value,
  onChange,
  placeholder = "Select month",
  min,
  max,
}: MonthPickerProps) => {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(() =>
    value ? Number(value.slice(0, 4)) : new Date().getFullYear(),
  );

  const content = (
    <Container className="p-3 w-64">
      <Container className="flex items-center justify-between mb-3">
        <Container
          as="button"
          type="button"
          aria-label="Previous year"
          onClick={() => setYear((y) => y - 1)}
          className="p-1.5 rounded-lg hover:bg-muted"
        >
          <ChevronLeftIcon size={16} className="text-primary" />
        </Container>
        <Text variant="bodySmall" tone="primary">
          {year}
        </Text>
        <Container
          as="button"
          type="button"
          aria-label="Next year"
          onClick={() => setYear((y) => y + 1)}
          className="p-1.5 rounded-lg hover:bg-muted"
        >
          <ChevronRightIcon size={16} className="text-primary" />
        </Container>
      </Container>
      <Container className="grid grid-cols-3 gap-1.5">
        {MONTHS.map((name, index) => {
          const key = toKey(year, index);
          const selected = key === value;
          const disabled = (!!min && key < min) || (!!max && key > max);
          return (
            <Container
              key={name}
              as="button"
              type="button"
              disabled={disabled}
              onClick={() => {
                onChange(key);
                setOpen(false);
              }}
              className={`py-2 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed ${
                selected ? "bg-brand-secondary-bg-bold" : "hover:bg-muted"
              }`}
            >
              <Text
                variant="bodyXSmall"
                tone={selected ? "inverted" : "primary"}
              >
                {name}
              </Text>
            </Container>
          );
        })}
      </Container>
    </Container>
  );

  return (
    <Popover
      trigger="click"
      open={open}
      onOpenChange={(next) => {
        // Reopen on the chosen month's year.
        if (next && value) setYear(Number(value.slice(0, 4)));
        setOpen(next);
      }}
      placement="bottomLeft"
      arrow={false}
      content={content}
      classNames={{
        root: "!p-0 !z-[1100]",
        container:
          "!p-0 !rounded-2xl !shadow-lg !bg-surface border border-border overflow-hidden",
      }}
    >
      <Container
        as="button"
        type="button"
        className="w-full h-10 px-4 rounded-xl bg-muted border border-transparent focus:border-brand-border flex items-center justify-between text-left"
      >
        <Text variant="bodyXSmall" tone={value ? "primary" : "secondary"}>
          {value ? formatMonth(value) : placeholder}
        </Text>
        <DateIcon size={16} className="text-secondary" />
      </Container>
    </Popover>
  );
};
