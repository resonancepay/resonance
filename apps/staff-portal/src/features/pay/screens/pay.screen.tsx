"use client";

import { Button, Container, Text } from "@resonance/ui";
import { FilterIcon } from "@resonance/ui/icons";
import { Col, Row } from "antd";
import { CollapsibleSection } from "../components/collapsible-section";
import { EarningSummaryCard } from "../components/earning-summary-card";
import { BankAccountModal } from "../components/modal/bank-account-modal";
import { PayslipInfoModal } from "../components/modal/payslip-info-modal";
import { PayHistoryItem } from "../components/pay-history-item";
import { PaymentMethodCard } from "../components/payment-method-card";
import { PeriodBreakdown } from "../components/period-breakdown";
import { usePayScreen } from "../hooks/usePayScreen";
import { MonthRangeFilterModal } from "@/shared/ui/month-range-filter-modal";
import { Pagination } from "@/shared/ui/pagination";

export const PayScreen = () => {
  const pay = usePayScreen();

  return (
    <Container>
      <Container className="mb-7">
        <Text variant="h3" tone="primary">
          Pay
        </Text>
      </Container>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <EarningSummaryCard period={pay.currentPeriod} />

          <Container className="mt-6 flex items-center justify-between gap-3">
            <Container className="flex items-center gap-2">
              <Text variant="h5" tone="primary">
                Pay History
              </Text>
              <Container className="rounded-md bg-brand-secondary-bg-light px-1.5 py-0.5">
                <Text
                  variant="bodyXSmall"
                  className="text-brand-secondary-text-icons"
                >
                  {String(pay.count).padStart(2, "0")}
                </Text>
              </Container>
            </Container>
            <Button
              size="small"
              variant="neutral"
              leftIcon={<FilterIcon size={16} />}
              onClick={pay.openFilter}
            >
              Filter
            </Button>
          </Container>

          <Container className="mt-3 mb-3 flex items-center gap-1">
            <Text variant="bodyXSmall" tone="secondary">
              Showing for :
            </Text>
            <Text variant="bodyXSmall" tone="primary">
              {pay.filterLabel}
            </Text>
          </Container>

          <Container className="flex flex-col gap-2">
            {pay.pageItems.map((item) => (
              <PayHistoryItem
                key={item.pay_id}
                item={item}
                onClick={() => pay.openPayslip(item)}
              />
            ))}
            {pay.pageItems.length === 0 && (
              <Text
                variant="bodySmall"
                tone="secondary"
                className="text-center py-8"
              >
                No payslips for {pay.filterLabel}.
              </Text>
            )}
          </Container>

          {pay.totalPages > 1 && (
            <Container className="mt-6">
              <Pagination
                page={pay.page}
                totalPages={pay.totalPages}
                onPageChange={pay.setPage}
              />
            </Container>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <Container className="flex flex-col gap-4">
            <CollapsibleSection title="Current Period Breakdown">
              <PeriodBreakdown period={pay.currentPeriod} />
            </CollapsibleSection>
            <CollapsibleSection title="Payment Method">
              <PaymentMethodCard
                account={pay.bankAccount}
                onAddAccount={pay.openAddAccount}
                onChangeAccount={pay.openChangeAccount}
              />
            </CollapsibleSection>
          </Container>
        </Col>
      </Row>

      <PayslipInfoModal
        payslip={pay.selectedPayslip}
        onClose={pay.closePayslip}
        onDownload={pay.handleDownloadPayslip}
      />
      <MonthRangeFilterModal
        isOpen={pay.isFilterOpen}
        value={pay.filter}
        onClose={pay.closeFilter}
        onSave={pay.applyFilter}
      />
      <BankAccountModal
        mode={pay.bankModalMode}
        onClose={pay.closeBankModal}
        onVerify={pay.verifyAccount}
        onSave={pay.saveAccount}
      />
    </Container>
  );
};
