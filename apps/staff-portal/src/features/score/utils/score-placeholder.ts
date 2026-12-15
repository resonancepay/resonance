import { ScoredJob } from "../types/score.type";
import { calculateScore } from "./score-stats";

// Placeholder jobs until there's a scored-jobs endpoint. Generated from a
// fixed seed so the page looks the same on every load. Each job's score is
// worked out from its checklist, on-time and rating values, so the job
// breakdown modal always adds up.

const SITES = [
  { site_name: "Northgate Offices", address: "12 Northgate Rd, London EC1" },
  { site_name: "Riverside House", address: "4 Riverside Walk, London SE1" },
  { site_name: "Kingsway Plaza", address: "88 Kingsway, London WC2B" },
  { site_name: "The Old Mill", address: "3 Mill Lane, London E3" },
  { site_name: "Canary Point", address: "20 Bank St, London E14" },
  { site_name: "Victoria Chambers", address: "55 Victoria St, London SW1H" },
];

const START_TIMES = ["07:00", "08:00", "09:30", "13:00", "18:00"];

// Average score per month, Jan → Dec, shaped like the design's trend line.
const MONTHLY_TARGETS: Record<number, number[]> = {
  2025: [84, 85, 83, 86, 88, 87, 85, 84, 86, 88, 89, 90],
  2026: [96, 94, 90, 72, 68, 97, 80, 72, 74, 79, 87, 97],
};

const FLAG_REASON =
  "Job was flagged for a missed area. Re-check the SOP before sign-off to avoid call-backs on future jobs.";

// Small deterministic random number generator (0 ≤ n < 1).
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

// Picks checklist, rating and on-time values that land near the target.
const componentsFor = (target: number, random: () => number) => {
  const checklist = clamp(
    Math.round(target + 2 + (random() - 0.5) * 6),
    0,
    100,
  );
  const rating = clamp(
    Math.round((target / 20 + (random() - 0.6)) * 10) / 10,
    1,
    5,
  );
  const ontime = clamp(
    Math.round((target - checklist * 0.4 - rating * 4) / 0.4 / 5) * 5,
    0,
    100,
  );
  return { checklist, rating, ontime };
};

const buildJobs = () => {
  const random = seeded(42);
  const jobs: ScoredJob[] = [];
  let id = 1000;

  for (const [year, targets] of Object.entries(MONTHLY_TARGETS)) {
    targets.forEach((target, monthIndex) => {
      // 4 jobs a month, 5 in a couple of months.
      const count = monthIndex === 5 || monthIndex === 11 ? 5 : 4;
      for (let i = 0; i < count; i++) {
        const day = 3 + i * 6 + Math.floor(random() * 4);
        const jobTarget = target + (random() - 0.5) * 8;
        const { checklist, rating, ontime } = componentsFor(jobTarget, random);
        jobs.push({
          job_id: id++,
          ...SITES[Math.floor(random() * SITES.length)],
          date: `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
          start_time: START_TIMES[Math.floor(random() * START_TIMES.length)],
          score: calculateScore(checklist, ontime, rating),
          flagged: false,
          flag_reason: "",
          checklist_completion: checklist,
          ontime_arrival: ontime,
          client_rating: rating,
        });
      }
    });
  }

  // Two flagged jobs in 2026, like the design's flagged example.
  for (const month of ["2026-04", "2026-08"]) {
    const job = jobs.find((j) => j.date.startsWith(month));
    if (job)
      Object.assign(job, {
        flagged: true,
        flag_reason: FLAG_REASON,
        checklist_completion: 98,
        ontime_arrival: 45,
        client_rating: 2,
        score: calculateScore(98, 45, 2),
      });
  }

  // Only jobs that have happened can have a score; newest first.
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return jobs
    .filter((job) => job.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date));
};

export const PLACEHOLDER_SCORED_JOBS = buildJobs();
