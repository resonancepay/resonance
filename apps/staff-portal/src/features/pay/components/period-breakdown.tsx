import { Container } from "@resonance/ui";
import { CurrentPayPeriod } from "../types/pay.type";
import { PayBreakdownRows } from "./pay-breakdown-rows";

interface PeriodBreakdownProps {
  period: CurrentPayPeriod;
}

export const PeriodBreakdown = ({ period }: PeriodBreakdownProps) => (
  <Container className="bg-surface border-[0.5px] border-border rounded-xl px-3 py-1">
    <PayBreakdownRows
      grossPay={period.gross_pay}
      hoursWorked={period.hours_worked}
      deductions={period.deductions}
      netPay={period.net_pay}
    />
  </Container>
);
