import { PlanCardOption } from "@/features/settings/types/billing.type";
import { SubscriptionPlan } from "../types/auth.type";

// TODO(trial length): the plans API has no trial info yet, so every plan
// gets the design's 7-day trial. Read it from the plan once the API has it.
export const TRIAL_DAYS = 7;

// "Monthly" → "month", so the card reads "£99.99/month".
const toPeriod = (occurence: string) => {
  const key = occurence.trim().toLowerCase();
  if (key.startsWith("month")) return "month";
  if (key.startsWith("year") || key.startsWith("annual")) return "year";
  if (key.startsWith("week")) return "week";
  return key;
};

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

// Wording for the meta_data keys we know about. Numbers are limits; booleans
// are features, listed only when the plan includes them.
const NUMBER_LABELS: Record<string, (value: number) => string> = {
  active_cleaners: (value) => `Up to ${plural(value, "active cleaner")}`,
  admin_account: (value) => plural(value, "admin account"),
};

const BOOLEAN_LABELS: Record<string, string> = {
  assign_job: "Assign jobs directly",
  publish_job: "Publish jobs for cleaners to claim",
};

// Card order follows the design: cleaners, assign, publish, admins.
const KEY_ORDER = [
  "active_cleaners",
  "assign_job",
  "publish_job",
  "admin_account",
];

// "max_sites" → "Max sites", for keys added after this was written.
const humanise = (key: string) => {
  const words = key.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const toPlanCard = (plan: SubscriptionPlan): PlanCardOption => {
  const features: string[] = [];

  const keys = [
    ...KEY_ORDER.filter((key) => key in plan.meta_data),
    ...Object.keys(plan.meta_data).filter((key) => !KEY_ORDER.includes(key)),
  ];

  keys.forEach((key) => {
    const value = plan.meta_data[key];
    if (value === null || value === undefined || value === "") return;

    if (typeof value === "boolean") {
      if (value) features.push(BOOLEAN_LABELS[key] ?? humanise(key));
    } else if (typeof value === "number" && NUMBER_LABELS[key]) {
      features.push(NUMBER_LABELS[key](value));
    } else {
      features.push(`${humanise(key)}: ${value}`);
    }
  });

  return {
    plan: plan.name,
    amount: plan.amount,
    occurrence: toPeriod(plan.occurence),
    features,
    free_trial: `${TRIAL_DAYS} days free trial`,
  };
};
