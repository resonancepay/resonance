import { Container, Text } from "@resonance/ui";
import { ChevronDownIcon } from "@resonance/ui/icons";
import { JobRecords } from "../types/profile.type";

interface JobRecordProps {
  records?: JobRecords;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const ROWS: { label: string; key: keyof JobRecords }[] = [
  { label: "Total Assigned Jobs:", key: "assigned" },
  { label: "Completed Jobs:", key: "completed" },
  { label: "Released Jobs:", key: "released" },
];

export const JobRecord = ({
  records,
  isLoading,
  isError,
  onRetry,
}: JobRecordProps) => {
  return (
    <Container className="pb-2 border-b-[0.5px] border-border">
      <Container className="flex items-center justify-between mb-1.5 cursor-pointer">
        <Text className="text-primary">Job Records</Text>
        <ChevronDownIcon className="text-primary" />
      </Container>

      <Container className="bg-surface p-3.5 rounded-xl border-[0.5px] border-border">
        {ROWS.map((row, index) => (
          <Container
            key={row.key}
            className={`pb-1.5 flex items-center justify-between ${
              index < ROWS.length - 1 ? "border-b-[0.5px] border-border" : ""
            }`}
          >
            <Text variant="bodyXSmall" tone="secondary">
              {row.label}
            </Text>
            {isLoading ? (
              <Container
                aria-label="Loading"
                className="h-3 w-8 rounded bg-muted animate-pulse"
              />
            ) : (
              <Text variant="bodyXSmall" tone="primary">
                {records ? records[row.key] : "–"}
              </Text>
            )}
          </Container>
        ))}

        {isError && (
          <Container className="pt-2 flex items-center justify-between gap-2">
            <Text variant="bodyXSmall" tone="danger">
              Couldn&apos;t load your job records.
            </Text>
            <Container as="button" type="button" onClick={onRetry}>
              <Text variant="bodyXSmall" tone="brand-secondary">
                Try again
              </Text>
            </Container>
          </Container>
        )}
      </Container>
    </Container>
  );
};
