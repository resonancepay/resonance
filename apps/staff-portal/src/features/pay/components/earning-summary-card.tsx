import { Container, Text } from "@resonance/ui";
import { DateIcon, WalletIcon } from "@resonance/ui/icons";
import Image from "next/image";
import { CurrentPayPeriod } from "../types/pay.type";
import { formatLongDate, formatPounds } from "../utils/pay-format";

interface EarningSummaryCardProps {
  period: CurrentPayPeriod;
}

export const EarningSummaryCard = ({ period }: EarningSummaryCardProps) => (
  <Container className="relative overflow-hidden rounded-xl bg-brand-bg-bold min-h-33.5 p-3 flex flex-col justify-between gap-6">
    {/* Faded street photo behind the figures, as in the design. */}
    <Image
      src="/assets/images/Frame 2087326797.png"
      alt=""
      fill
      sizes="(min-width: 992px) 66vw, 100vw"
      className="object-cover object-bottom opacity-25 mix-blend-luminosity pointer-events-none"
    />

    <Container className="relative flex items-start justify-between gap-3">
      <Container>
        <Text variant="bodySmall" className="text-white/80">
          Earning Summary
        </Text>
        <Text variant="h2" className="text-white mt-1">
          {formatPounds(period.net_pay)}
        </Text>
      </Container>
      <Container className="flex items-center gap-1 shrink-0">
        <DateIcon size={14} className="text-white/80" />
        <Text variant="bodyXSmall" className="text-white/80">
          {period.label}
        </Text>
      </Container>
    </Container>

    <Container className="relative flex flex-wrap items-center justify-between gap-2">
      <Container className="flex items-center gap-1">
        <WalletIcon size={14} className="text-white/80" />
        <Text variant="bodyXSmall" className="text-white/80">
          Gross {formatPounds(period.gross_pay)} | Net Pay{" "}
          {formatPounds(period.net_pay)}
        </Text>
      </Container>
      <Container className="rounded-md bg-surface px-2 py-1">
        <Text variant="bodyXSmall" tone="primary">
          Next payment: {formatLongDate(period.next_payment_date)}
        </Text>
      </Container>
    </Container>
  </Container>
);
