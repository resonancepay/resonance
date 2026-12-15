"use client";

import { Button, Container, Text } from "@resonance/ui";
import { FilterIcon } from "@resonance/ui/icons";
import { Col, Row } from "antd";
import { MonthRangeFilterModal } from "@/shared/ui/month-range-filter-modal";
import { Pagination } from "@/shared/ui/pagination";
import { JobPerformanceModal } from "../components/modal/job-performance-modal";
import { ScoreBreakdownModal } from "../components/modal/score-breakdown-modal";
import { ScoreBreakdown } from "../components/score-breakdown";
import { ScoreJobItem } from "../components/score-job-item";
import { ScoreStatCards } from "../components/score-stat-cards";
import { ScoreTrendChart } from "../components/score-trend-chart";
import { YearSelect } from "../components/year-select";
import { useScoreScreen } from "../hooks/useScoreScreen";

export const ScoreScreen = () => {
  const score = useScoreScreen();

  return (
    <Container>
      <Container className="mb-7">
        <Text variant="h3" tone="primary">
          Score
        </Text>
      </Container>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Container className="flex items-center justify-between gap-3 mb-3">
            <Text variant="h5" tone="primary">
              Your Performance
            </Text>
            <YearSelect
              value={score.year}
              years={score.years}
              onChange={score.setYear}
            />
          </Container>

          <ScoreStatCards summary={score.summary} />

          <Container className="mt-3">
            <ScoreTrendChart trend={score.trend} />
          </Container>

          <Container className="mt-6 flex items-center justify-between gap-3">
            <Container className="flex items-center gap-2">
              <Text variant="h5" tone="primary">
                Score Per Job
              </Text>
              <Container className="rounded-md bg-brand-secondary-bg-light px-1.5 py-0.5">
                <Text
                  variant="bodyXSmall"
                  className="text-brand-secondary-text-icons"
                >
                  {String(score.count).padStart(2, "0")}
                </Text>
              </Container>
            </Container>
            <Button
              size="small"
              variant="neutral"
              leftIcon={<FilterIcon size={16} />}
              onClick={score.openFilter}
            >
              Filter
            </Button>
          </Container>

          <Container className="mt-3 mb-3 flex items-center gap-1">
            <Text variant="bodyXSmall" tone="secondary">
              Showing for :
            </Text>
            <Text variant="bodyXSmall" tone="primary">
              {score.filterLabel}
            </Text>
          </Container>

          <Container className="flex flex-col gap-2">
            {score.pageItems.map((job) => (
              <ScoreJobItem
                key={job.job_id}
                job={job}
                onClick={() => score.openJob(job)}
              />
            ))}
            {score.pageItems.length === 0 && (
              <Text
                variant="bodySmall"
                tone="secondary"
                className="text-center py-8"
              >
                No scored jobs for {score.filterLabel}.
              </Text>
            )}
          </Container>

          {score.totalPages > 1 && (
            <Container className="mt-6">
              <Pagination
                page={score.page}
                totalPages={score.totalPages}
                onPageChange={score.setPage}
              />
            </Container>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <ScoreBreakdown
            summary={score.summary}
            onExplain={score.openExplainer}
          />
        </Col>
      </Row>

      <MonthRangeFilterModal
        isOpen={score.isFilterOpen}
        value={score.filter}
        onClose={score.closeFilter}
        onSave={score.applyFilter}
      />
      <JobPerformanceModal job={score.selectedJob} onClose={score.closeJob} />
      <ScoreBreakdownModal
        isOpen={score.isExplainerOpen}
        onClose={score.closeExplainer}
      />
    </Container>
  );
};
