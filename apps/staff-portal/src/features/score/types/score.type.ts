// NOTE: provisional — the API only has per-job performance on the job
// detail (POST /cleaners/job → performance), with string values. There's no
// list of scored jobs yet, so this shape is a guess built from that block.
export interface ScoredJob {
  job_id: number;
  site_name: string;
  address: string;
  // ISO date of the job.
  date: string;
  // Scheduled start, "HH:MM".
  start_time: string;
  // 0–100; see SCORE_WEIGHTS for how it's made up.
  score: number;
  flagged: boolean;
  // Empty unless flagged.
  flag_reason: string;
  // 0–100
  checklist_completion: number;
  // 0–100
  ontime_arrival: number;
  // 0–5
  client_rating: number;
}

export interface ScoreSummary {
  overall: number;
  // Latest month's average minus the month before; null if not enough data.
  change: number | null;
  total_jobs: number;
  flagged_jobs: number;
  checklist_completion: number;
  ontime_arrival: number;
  client_rating: number;
}

export interface TrendPoint {
  // "YYYY-MM"
  month: string;
  // Average score that month; null if no jobs.
  value: number | null;
}

// "all" or a year such as "2026".
export type ScoreYear = string;
