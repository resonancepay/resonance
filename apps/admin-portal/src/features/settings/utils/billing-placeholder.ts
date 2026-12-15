import { TagVariant } from "@resonance/ui";
import {
  BillingHistoryItem,
  BillingPlan,
  BillingStatus,
  CurrentSubscription,
} from "../types/billing.type";

// Same plan colours as the internal admin's agencies table.
export const PLAN_TAG_VARIANT: Record<BillingPlan, TagVariant> = {
  Starters: "purple",
  Growth: "persian-red",
  Business: "moss-green",
};

// For plan names that come from the API ("Starter Plan", "Growth", …).
export const getPlanTagVariant = (name: string): TagVariant => {
  const key = name.toLowerCase();
  if (key.includes("growth")) return PLAN_TAG_VARIANT.Growth;
  if (key.includes("business")) return PLAN_TAG_VARIANT.Business;
  return PLAN_TAG_VARIANT.Starters;
};

export const formatPounds = (amount: number, decimals = 2) =>
  `£${amount.toLocaleString("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;

// Placeholder data matching the design — replace with a service and query
// hook once the API has a billing endpoint.

export const PLACEHOLDER_SUBSCRIPTION: CurrentSubscription = {
  plan: "Starters",
  is_trial: true,
  amount: 49,
  occurrence: "month",
  next_payment: "05/10/26",
  access_until: "16 October 2026",
  is_cancelled: false,
};

const ROWS: [BillingPlan, boolean, number, BillingStatus][] = [
  ["Starters", true, 0, "Completed"],
  ["Starters", false, 49, "Completed"],
  ["Growth", false, 99, "Pending"],
  ["Business", false, 199, "Failed"],
  ["Starters", false, 49, "Completed"],
  ["Starters", false, 49, "Completed"],
  ["Starters", false, 49, "Completed"],
  ["Growth", false, 99, "Completed"],
  ["Growth", false, 99, "Completed"],
  ["Business", false, 199, "Completed"],
  ["Starters", false, 49, "Completed"],
  ["Starters", false, 49, "Completed"],
];

export const PLACEHOLDER_BILLING_HISTORY: BillingHistoryItem[] = ROWS.map(
  ([plan, is_trial, amount, status], index) => ({
    billing_id: index + 1,
    date: "11 July 2026",
    time: "05:55 PM",
    invoice: "Sub-1234",
    plan,
    is_trial,
    amount,
    status,
    description: "Bill for 6 Oct, 2026",
    reason: status === "Failed" ? "Unable to process card" : undefined,
  }),
);
