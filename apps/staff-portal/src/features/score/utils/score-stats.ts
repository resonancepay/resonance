import {
  ScoredJob,
  ScoreSummary,
  ScoreYear,
  TrendPoint,
} from "../types/score.type";

export const ALL_YEARS: ScoreYear = "all";

const average = (values: number[]) =>
  values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : 0;

const monthKey = (year: number, monthIndex: number) =>
  `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

export const jobsForYear = (jobs: ScoredJob[], year: ScoreYear) =>
  year === ALL_YEARS ? jobs : jobs.filter((job) => job.date.startsWith(year));

// Years with jobs, newest first.
export const getYears = (jobs: ScoredJob[]) =>
  Array.from(new Set(jobs.map((job) => job.date.slice(0, 4)))).sort(
    (a, b) => Number(b) - Number(a),
  );

// Jan–Dec of the chosen year, or the 12 months up to the latest job.
export const getTrend = (jobs: ScoredJob[], year: ScoreYear): TrendPoint[] => {
  let months: string[];
  if (year === ALL_YEARS) {
    const latest = jobs.reduce(
      (max, job) => (job.date > max ? job.date : max),
      "",
    );
    const end = latest ? new Date(`${latest}T00:00:00`) : new Date();
    months = Array.from({ length: 12 }, (_, i) => {
      const d = new Date(end.getFullYear(), end.getMonth() - 11 + i, 1);
      return monthKey(d.getFullYear(), d.getMonth());
    });
  } else {
    months = Array.from({ length: 12 }, (_, i) => monthKey(Number(year), i));
  }

  return months.map((month) => {
    const scores = jobs
      .filter((job) => job.date.startsWith(month))
      .map((job) => job.score);
    return {
      month,
      value: scores.length ? Math.round(average(scores)) : null,
    };
  });
};

export const getSummary = (
  jobs: ScoredJob[],
  trend: TrendPoint[],
): ScoreSummary => {
  const withData = trend.filter((point) => point.value !== null);
  const [previous, latest] = withData.slice(-2);

  return {
    overall: Math.round(average(jobs.map((job) => job.score))),
    change:
      previous && latest ? (latest.value ?? 0) - (previous.value ?? 0) : null,
    total_jobs: jobs.length,
    flagged_jobs: jobs.filter((job) => job.flagged).length,
    checklist_completion: Math.round(
      average(jobs.map((job) => job.checklist_completion)),
    ),
    ontime_arrival: Math.round(average(jobs.map((job) => job.ontime_arrival))),
    client_rating:
      Math.round(average(jobs.map((job) => job.client_rating)) * 10) / 10,
  };
};

// How a job's score is made up (from the Score Breakdown design).
export const SCORE_WEIGHTS = {
  checklist_completion: 0.4,
  ontime_arrival: 0.4,
  client_rating: 0.2,
};

// Checklist and on-time are 0–100, rating is 0–5.
export const calculateScore = (
  checklistCompletion: number,
  ontimeArrival: number,
  clientRating: number,
) =>
  Math.round(
    checklistCompletion * SCORE_WEIGHTS.checklist_completion +
      ontimeArrival * SCORE_WEIGHTS.ontime_arrival +
      (clientRating / 5) * 100 * SCORE_WEIGHTS.client_rating,
  );

// Score levels from the design: Excellent 80–100, Average 60–79, Poor < 60.
export const SCORE_LEVELS = [
  { label: "Excellent", range: "80-100%", min: 80, tone: "success" },
  { label: "Average", range: "60-79%", min: 60, tone: "warning" },
  { label: "Poor", range: "Below 60%", min: 0, tone: "danger" },
] as const;

export type ScoreTone = (typeof SCORE_LEVELS)[number]["tone"];

// Bar colour for a 0–100 value.
export const getScoreTone = (percent: number): ScoreTone =>
  SCORE_LEVELS.find((level) => percent >= level.min)?.tone ?? "danger";

export const SCORE_BAR_COLOUR: Record<ScoreTone, string> = {
  success: "bg-success-text-icons",
  warning: "bg-warning-text-icons",
  danger: "bg-danger-text-icons",
};
