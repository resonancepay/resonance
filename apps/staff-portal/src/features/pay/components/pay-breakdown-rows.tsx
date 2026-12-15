import { Container, Text } from "@resonance/ui";
import { PayDeduction } from "../types/pay.type";
import { formatPounds } from "../utils/pay-format";

export const BreakdownRow = ({
  label,
  value,
  bordered = true,
}: {
  label: string;
  value: React.ReactNode;
  bordered?: boolean;
}) => (
  <Container
    className={`flex items-start justify-between gap-4 py-2.5 ${bordered ? "border-b border-border" : ""}`}
  >
    <Text variant="bodyXSmall" tone="secondary" className="shrink-0">
      {label}
    </Text>
    <Container className="text-right">
      {typeof value === "string" ? (
        <Text variant="bodyXSmall" tone="primary">
          {value}
        </Text>
      ) : (
        value
      )}
    </Container>
  </Container>
);

interface PayBreakdownRowsProps {
  grossPay: number;
  hoursWorked: number;
  deductions: PayDeduction[];
  netPay: number;
  // Shown between gross pay and hours, e.g. on a payslip.
  payPeriod?: string;
}

// Gross → deductions → net, shared by the current-period card and payslips.
export const PayBreakdownRows = ({
  grossPay,
  hoursWorked,
  deductions,
  netPay,
  payPeriod,
}: PayBreakdownRowsProps) => (
  <Container>
    <BreakdownRow label="Gross Pay:" value={formatPounds(grossPay)} />
    {payPeriod && <BreakdownRow label="Pay Period:" value={payPeriod} />}
    <BreakdownRow label="Hours Worked:" value={`${hoursWorked}hrs`} />
    <Container className="py-2.5 border-b border-border">
      <Text variant="bodyXSmall" tone="primary">
        Deductions
      </Text>
    </Container>
    {deductions.map((deduction, index) => (
      <BreakdownRow
        key={deduction.label}
        label={`${deduction.label}:`}
        value={`- ${formatPounds(deduction.amount)}`}
        bordered={index === deductions.length - 1}
      />
    ))}
    <Container className="flex items-center justify-between py-3">
      <Text variant="bodyXSmall" tone="primary">
        Net Pay:
      </Text>
      <Text variant="h5" tone="primary">
        {formatPounds(netPay)}
      </Text>
    </Container>
  </Container>
);
