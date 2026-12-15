// NOTE: provisional — there's no cleaner pay endpoint yet, so these shapes
// come from the design and need confirming once the API has one.

export interface PayDeduction {
  label: string;
  amount: number;
}

// The cleaner's payout account.
export interface BankAccount {
  bank_name: string;
  // Already masked, e.g. "1234********23" — the full number never reaches the UI.
  account_number: string;
  account_name: string;
  is_verified: boolean;
}

// The pay period still in progress (the Earning Summary + breakdown).
export interface CurrentPayPeriod {
  // e.g. "Apr 2026 - Week 3"
  label: string;
  gross_pay: number;
  net_pay: number;
  hours_worked: number;
  deductions: PayDeduction[];
  // ISO date of the next payout.
  next_payment_date: string;
}

// A finished, paid period: a row in Pay History and its Payslip Info modal.
export interface PayHistoryItem {
  pay_id: number;
  // e.g. "Apr 2026 — Wk 2"
  label: string;
  // ISO date the period starts; used by the month filter.
  period_start: string;
  // ISO date the payslip was issued.
  issued_date: string;
  hours_worked: number;
  gross_pay: number;
  deductions: PayDeduction[];
  net_pay: number;
  // ISO date-time the payout was sent.
  paid_at: string;
  payout_account: Omit<BankAccount, "is_verified">;
}

export type BankAccountModalMode = "add" | "change";
