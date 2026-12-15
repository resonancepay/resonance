export const formatPounds = (amount: number) =>
  `£${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

// Date-only ISO strings parse as UTC midnight, which shows the day before
// west of the UK; read them as local dates instead.
const toDate = (iso: string) =>
  new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);

// "2026-06-19" → "19 Jun 2026"
export const formatShortDate = (iso: string) =>
  toDate(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// "2026-06-26" → "Fri 26, Jun 2026", as in the design.
export const formatLongDate = (iso: string) => {
  const date = toDate(iso);
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  const monthYear = date.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
  return `${weekday} ${date.getDate()}, ${monthYear}`;
};

// "2026-06-19T08:00:00" → "08:00"
export const formatTime = (iso: string) =>
  toDate(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

// "Apr 2026 — Wk 2" → "Apr 2026 - Wk 2", as the payslip modal shows it.
export const formatPeriodLabel = (label: string) => label.replace(" — ", " - ");
