"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import { DownloadIcon } from "@resonance/ui/icons";
import { useState } from "react";
import { PayHistoryItem } from "../../types/pay.type";
import {
  formatLongDate,
  formatPeriodLabel,
  formatTime,
} from "../../utils/pay-format";
import { BreakdownRow, PayBreakdownRows } from "../pay-breakdown-rows";

interface PayslipInfoModalProps {
  payslip: PayHistoryItem | null;
  onClose: () => void;
  onDownload: (payslip: PayHistoryItem) => void;
}

export const PayslipInfoModal = ({
  payslip,
  onClose,
  onDownload,
}: PayslipInfoModalProps) => {
  // Keep showing the last payslip while the modal fades out.
  const [shown, setShown] = useState(payslip);
  if (payslip && payslip !== shown) setShown(payslip);
  if (!shown) return null;

  return (
    <Modal isOpen={!!payslip} onClose={onClose} width={420}>
      <PayslipBody payslip={shown} onClose={onClose} onDownload={onDownload} />
    </Modal>
  );
};

const PayslipBody = ({
  payslip,
  onClose,
  onDownload,
}: Omit<PayslipInfoModalProps, "payslip"> & { payslip: PayHistoryItem }) => {
  const account = payslip.payout_account;

  return (
    <>
      <Container className="px-3 pt-3">
        <Text variant="h5" tone="primary" className="mb-2">
          Pay Information
        </Text>
        <PayBreakdownRows
          grossPay={payslip.gross_pay}
          payPeriod={formatPeriodLabel(payslip.label)}
          hoursWorked={payslip.hours_worked}
          deductions={payslip.deductions}
          netPay={payslip.net_pay}
        />
      </Container>

      <Container className="px-3 pt-5 mt-2 border-t border-border">
        <Text variant="h5" tone="primary" className="mb-2">
          Payout Information
        </Text>
        <BreakdownRow
          label="Time:"
          value={
            <>
              <Text variant="bodyXSmall" tone="primary">
                {formatLongDate(payslip.paid_at)}
              </Text>
              <Text variant="bodyXSmall" tone="secondary">
                {formatTime(payslip.paid_at)}
              </Text>
            </>
          }
        />
        <BreakdownRow
          label="Bank:"
          bordered={false}
          value={
            <>
              <Text variant="bodyXSmall" tone="primary">
                {account.bank_name} • {account.account_number}
              </Text>
              <Text variant="bodyXSmall" tone="secondary">
                {account.account_name}
              </Text>
            </>
          }
        />
      </Container>

      <Container className="border-t-[0.5px] border-border mt-4 pt-4 px-2 pb-2 flex gap-2.5">
        <Button className="w-full" variant="neutral" onClick={onClose}>
          Cancel
        </Button>
        <Button
          className="w-full"
          variant="primary"
          rightIcon={<DownloadIcon size={16} />}
          onClick={() => onDownload(payslip)}
        >
          Download PDF
        </Button>
      </Container>
    </>
  );
};
