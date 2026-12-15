"use client";

import { Container, Text } from "@resonance/ui";
import { ChevronDownIcon } from "@resonance/ui/icons";
import { ReactNode, useState } from "react";

interface CollapsibleSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export const CollapsibleSection = ({
  title,
  children,
  defaultOpen = true,
}: CollapsibleSectionProps) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Container className="border-b border-border pb-4">
      <Container
        as="button"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between py-2"
      >
        <Text variant="bodySmall" tone="primary">
          {title}
        </Text>
        <ChevronDownIcon
          size={18}
          className={`text-primary transition-transform ${open ? "rotate-180" : ""}`}
        />
      </Container>
      {open && <Container className="mt-2">{children}</Container>}
    </Container>
  );
};
