import {
  BankAccount,
  CurrentPayPeriod,
  PayDeduction,
  PayHistoryItem,
} from "../types/pay.type";

// Placeholder data matching the design — replace with a service and query
// hooks once the API has cleaner pay and bank-account endpoints.

export const PLACEHOLDER_CURRENT_PERIOD: CurrentPayPeriod = {
  label: "Apr 2026 - Week 3",
  gross_pay: 315,
  net_pay: 270.11,
  hours_worked: 22.5,
  deductions: [
    { label: "Income Tax (PAYE)", amount: 31.5 },
    { label: "National Insurance", amount: 9.45 },
    { label: "Pension", amount: 3.94 },
  ],
  next_payment_date: "2026-06-26",
};

// Set to null to see the "Add your bank account details" empty state.
export const PLACEHOLDER_BANK_ACCOUNT: BankAccount | null = {
  bank_name: "Barclays Bank",
  account_number: "1234********23",
  account_name: "Sarah Micheal Doe",
  is_verified: true,
};

// No banks endpoint yet; the main UK high-street banks.
export const PLACEHOLDER_BANKS = [
  "Barclays Bank",
  "HSBC UK",
  "Lloyds Bank",
  "NatWest",
  "Santander UK",
  "Nationwide",
  "Halifax",
  "TSB",
  "Monzo",
  "Starling Bank",
];

const HISTORY_DEDUCTIONS: PayDeduction[] = [
  { label: "Income Tax (PAYE)", amount: 31.5 },
  { label: "National Insurance", amount: 9.45 },
  { label: "Pension", amount: 3.94 },
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// [year, month 1-12], newest first.
const MONTHS: [number, number][] = [
  [2026, 4],
  [2026, 3],
  [2026, 2],
  [2026, 1],
  [2025, 12],
  [2025, 11],
  [2025, 10],
];

// Weeks 4 → 1 of each month, newest first, from Apr 2026 Wk 2 (25 payslips).
export const PLACEHOLDER_PAY_HISTORY: PayHistoryItem[] = MONTHS.flatMap(
  ([year, month]) => [4, 3, 2, 1].map((week) => ({ year, month, week })),
)
  .slice(2, 27)
  .map(({ year, month, week }, index) => ({
    pay_id: index + 1,
    label: `${MONTH_NAMES[month - 1]} ${year} — Wk ${week}`,
    period_start: `${year}-${String(month).padStart(2, "0")}-${String(1 + (week - 1) * 7).padStart(2, "0")}`,
    issued_date: "2026-06-19",
    hours_worked: 38.5,
    gross_pay: 507.29,
    deductions: HISTORY_DEDUCTIONS,
    net_pay: 462.4,
    paid_at: "2026-06-19T08:00:00",
    payout_account: {
      bank_name: "Barclays Bank",
      account_number: "1234********23",
      account_name: "Sarah Micheal Doe",
    },
  }));

// Stand-in for the bank's account-name lookup: pretends any 8+ digit number
// belongs to the signed-in cleaner. Replace with the real verify endpoint.
export const placeholderVerifyAccount = (
  accountNumber: string,
  cleanerName: string,
) =>
  new Promise<string>((resolve, reject) =>
    setTimeout(
      () =>
        /^\d{8,}$/.test(accountNumber)
          ? resolve(cleanerName)
          : reject(new Error("We couldn't find that account number.")),
      800,
    ),
  );
