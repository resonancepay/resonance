import { useAuthStore } from "@/shared/store/auth.store";
import { useToast } from "@/shared/toast";
import { useState } from "react";
import {
  BankAccount,
  BankAccountModalMode,
  PayHistoryItem,
} from "../types/pay.type";
import {
  PLACEHOLDER_BANK_ACCOUNT,
  PLACEHOLDER_CURRENT_PERIOD,
  PLACEHOLDER_PAY_HISTORY,
  placeholderVerifyAccount,
} from "../utils/pay-placeholder";
import {
  describeMonthRange,
  isInMonthRange,
  MonthRange,
  NO_MONTH_RANGE,
} from "@/shared/ui/month-range-filter-modal";

const PAGE_SIZE = 7;
// Placeholder until there are cleaner pay and bank-account endpoints: swap
// the PLACEHOLDER_* values and placeholderVerifyAccount for query/mutation
// hooks; the filtering, paging and modal state stay as they are.
export const usePayScreen = () => {
  const { addToast } = useToast();
  const profile = useAuthStore((state) => state.user?.userInfo);
  const currentPeriod = PLACEHOLDER_CURRENT_PERIOD;
  const history = PLACEHOLDER_PAY_HISTORY;

  const [bankAccount, setBankAccount] = useState<BankAccount | null>(
    PLACEHOLDER_BANK_ACCOUNT,
  );
  const [filter, setFilter] = useState<MonthRange>(NO_MONTH_RANGE);
  const [page, setPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState<PayHistoryItem | null>(
    null,
  );
  const [bankModalMode, setBankModalMode] =
    useState<BankAccountModalMode | null>(null);

  const filtered = history.filter((item) =>
    isInMonthRange(item.period_start, filter),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return {
    currentPeriod,
    bankAccount,
    pageItems,
    count: filtered.length,
    page,
    totalPages,
    setPage,

    filterLabel: describeMonthRange(filter),
    filter,
    isFilterOpen,
    openFilter: () => setIsFilterOpen(true),
    closeFilter: () => setIsFilterOpen(false),
    applyFilter: (value: MonthRange) => {
      setFilter(value);
      setPage(1);
      setIsFilterOpen(false);
    },

    selectedPayslip,
    openPayslip: setSelectedPayslip,
    closePayslip: () => setSelectedPayslip(null),
    // No payslip PDF endpoint yet.
    handleDownloadPayslip: () =>
      addToast({
        variant: "info",
        title: "Coming soon",
        description: "Payslip downloads will be available soon.",
      }),

    bankModalMode,
    openAddAccount: () => setBankModalMode("add"),
    openChangeAccount: () => setBankModalMode("change"),
    closeBankModal: () => setBankModalMode(null),
    verifyAccount: (_bankName: string, accountNumber: string) =>
      placeholderVerifyAccount(
        accountNumber,
        [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") ||
          "Account holder",
      ),
    saveAccount: (account: BankAccount) => {
      // Local only until there's a bank-account endpoint.
      setBankAccount(account);
      setBankModalMode(null);
      addToast({
        variant: "success",
        title: "Bank account saved",
        description: "Your payouts will be sent to this account.",
      });
    },
  };
};
