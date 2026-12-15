import {
  describeMonthRange,
  isInMonthRange,
  MonthRange,
  NO_MONTH_RANGE,
} from "@/shared/ui/month-range-filter-modal";
import { useMemo, useState } from "react";
import { ScoredJob, ScoreYear } from "../types/score.type";
import { PLACEHOLDER_SCORED_JOBS } from "../utils/score-placeholder";
import {
  ALL_YEARS,
  getSummary,
  getTrend,
  getYears,
  jobsForYear,
} from "../utils/score-stats";

const PAGE_SIZE = 7;

// Placeholder until there's a scored-jobs endpoint: swap
// PLACEHOLDER_SCORED_JOBS for a query hook; the stats below are all worked
// out from that one list.
export const useScoreScreen = () => {
  const jobs = PLACEHOLDER_SCORED_JOBS;

  // "Your Performance" year — drives the cards, trend and breakdown.
  const [year, setYear] = useState<ScoreYear>(ALL_YEARS);
  // "Score Per Job" has its own month filter, like Pay History.
  const [filter, setFilter] = useState<MonthRange>(NO_MONTH_RANGE);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<ScoredJob | null>(null);
  const [isExplainerOpen, setIsExplainerOpen] = useState(false);

  const years = useMemo(() => getYears(jobs), [jobs]);
  const { trend, summary } = useMemo(() => {
    const yearJobs = jobsForYear(jobs, year);
    const trend = getTrend(yearJobs, year);
    return { trend, summary: getSummary(yearJobs, trend) };
  }, [jobs, year]);

  const filtered = jobs.filter((job) => isInMonthRange(job.date, filter));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return {
    year,
    years,
    setYear,
    trend,
    summary,

    pageItems,
    count: filtered.length,
    page,
    totalPages,
    setPage,

    filter,
    filterLabel: describeMonthRange(filter),
    isFilterOpen,
    openFilter: () => setIsFilterOpen(true),
    closeFilter: () => setIsFilterOpen(false),
    applyFilter: (value: MonthRange) => {
      setFilter(value);
      setPage(1);
      setIsFilterOpen(false);
    },

    selectedJob,
    openJob: setSelectedJob,
    closeJob: () => setSelectedJob(null),

    isExplainerOpen,
    openExplainer: () => setIsExplainerOpen(true),
    closeExplainer: () => setIsExplainerOpen(false),
  };
};
