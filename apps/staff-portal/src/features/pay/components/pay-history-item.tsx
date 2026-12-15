import { Container, Text } from "@resonance/ui";
import { NextIcon, WalletIcon } from "@resonance/ui/icons";
import { PayHistoryItem as PayHistoryItemType } from "../types/pay.type";
import { formatPounds, formatShortDate } from "../utils/pay-format";

interface PayHistoryItemProps {
  item: PayHistoryItemType;
  onClick: () => void;
}

export const PayHistoryItem = ({ item, onClick }: PayHistoryItemProps) => (
  <Container
    as="button"
    type="button"
    onClick={onClick}
    className="w-full text-left cursor-pointer hover:bg-muted transition-colors flex items-center gap-3 bg-surface border-[0.5px] border-border rounded-xl p-2 pr-4"
  >
    <Container className="size-10 shrink-0 rounded-lg bg-brand-secondary-bg-light flex items-center justify-center">
      <WalletIcon size={18} className="text-brand-secondary-text-icons" />
    </Container>
    <Container className="flex-1 min-w-0">
      <Text variant="bodySmall" tone="primary" className="truncate">
        {item.label}
      </Text>
      <Text variant="bodyXSmall" tone="secondary">
        Issued {formatShortDate(item.issued_date)} · {item.hours_worked} hrs
      </Text>
    </Container>
    <Text variant="button" tone="primary" className="shrink-0">
      {formatPounds(item.net_pay)}
    </Text>
    <NextIcon size={18} className="text-primary shrink-0" />
  </Container>
);
