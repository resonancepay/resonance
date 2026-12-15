const toDate = (iso: string) => new Date(`${iso}T00:00:00`);

// "2026-06-19" → "19 Jun 2026"
export const formatShortDate = (iso: string) =>
  toDate(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// "2026-06-19" → "Fri 19, Jun 2026", as in the designs.
export const formatLongDate = (iso: string) => {
  const date = toDate(iso);
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  const monthYear = date.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
  return `${weekday} ${date.getDate()}, ${monthYear}`;
};
