// NOTE: provisional — there's no billing endpoint yet, so this shape comes
// from the design and needs confirming once it exists.

export type BillingPlan = "Starters" | "Growth" | "Business";

export type BillingStatus = "Completed" | "Pending" | "Failed";

export interface CurrentSubscription {
  // Plan names now come from the subscriptions API, so any string.
  plan: string;
  is_trial: boolean;
  amount: number;
  occurrence: string;
  next_payment: string;
  // Date the agency keeps access until if it cancels now.
  access_until: string;
  is_cancelled: boolean;
}

// What a plan card needs, built from a subscriptions API plan.
export interface PlanCardOption {
  plan: string;
  amount: number;
  occurrence: string;
  features: string[];
  free_trial?: string;
}

export interface BillingHistoryItem {
  billing_id: number;
  date: string;
  time: string;
  invoice: string;
  plan: BillingPlan;
  is_trial: boolean;
  amount: number;
  status: BillingStatus;
  description: string;
  // Only set when a payment failed.
  reason?: string;
}
