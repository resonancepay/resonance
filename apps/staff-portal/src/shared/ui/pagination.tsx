"use client";

import { Container, Text } from "@resonance/ui";
import { ChevronLeftIcon, ChevronRightIcon } from "@resonance/ui/icons";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// Up to 4 page numbers around the current one, like the admin tables.
const getPageWindow = (current: number, total: number, size = 4) => {
  if (total <= size) return Array.from({ length: total }, (_, i) => i + 1);
  let start = Math.max(1, current - Math.floor(size / 2));
  const end = Math.min(total, start + size - 1);
  start = Math.max(1, end - size + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

const ArrowButton = ({
  disabled,
  onClick,
  label,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) => (
  <Container
    as="button"
    type="button"
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className="p-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted flex items-center -space-x-2"
  >
    {children}
  </Container>
);

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const isFirst = page <= 1;
  const isLast = page >= totalPages;
  const icon = "text-brand-secondary-text-icons";

  return (
    <Container className="flex items-center justify-center gap-1">
      <ArrowButton
        disabled={isFirst}
        onClick={() => onPageChange(1)}
        label="First page"
      >
        <ChevronLeftIcon size={16} className={icon} />
        <ChevronLeftIcon size={16} className={icon} />
      </ArrowButton>
      <ArrowButton
        disabled={isFirst}
        onClick={() => onPageChange(page - 1)}
        label="Previous page"
      >
        <ChevronLeftIcon size={16} className={icon} />
      </ArrowButton>

      {getPageWindow(page, totalPages).map((number) => (
        <Container
          key={number}
          as="button"
          type="button"
          aria-current={number === page ? "page" : undefined}
          onClick={() => onPageChange(number)}
          className={`size-8 rounded-full flex items-center justify-center ${
            number === page ? "bg-brand-secondary-bg-bold" : "hover:bg-muted"
          }`}
        >
          <Text
            variant="bodySmall"
            tone={number === page ? "inverted" : "primary"}
          >
            {number}
          </Text>
        </Container>
      ))}

      <ArrowButton
        disabled={isLast}
        onClick={() => onPageChange(page + 1)}
        label="Next page"
      >
        <ChevronRightIcon size={16} className={icon} />
      </ArrowButton>
      <ArrowButton
        disabled={isLast}
        onClick={() => onPageChange(totalPages)}
        label="Last page"
      >
        <ChevronRightIcon size={16} className={icon} />
        <ChevronRightIcon size={16} className={icon} />
      </ArrowButton>
    </Container>
  );
};
