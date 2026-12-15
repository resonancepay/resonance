"use client";

import { Container, Text } from "@resonance/ui";
import { useEffect, useId, useRef, useState } from "react";
import { TrendPoint } from "../types/score.type";

const HEIGHT = 190;
const PAD = { top: 12, right: 16, bottom: 28, left: 36 };
const TICKS = [25, 50, 75, 100];
const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const monthLabel = (month: string) =>
  MONTH_NAMES[Number(month.slice(5, 7)) - 1];

type Point = { x: number; y: number };

// Smooth line through the points that never overshoots them (monotone cubic
// / Fritsch–Carlson), so the curve can't poke above 100 or below 0.
const smoothPath = (points: Point[]) => {
  if (points.length < 2) return "";
  const n = points.length;
  const dx = points.slice(1).map((p, i) => p.x - points[i].x);
  const slope = points.slice(1).map((p, i) => (p.y - points[i].y) / dx[i]);
  const tangent = points.map((_, i) => {
    if (i === 0) return slope[0];
    if (i === n - 1) return slope[n - 2];
    if (slope[i - 1] * slope[i] <= 0) return 0;
    return (2 * slope[i - 1] * slope[i]) / (slope[i - 1] + slope[i]);
  });

  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const third = dx[i] / 3;
    d += ` C${points[i].x + third},${points[i].y + tangent[i] * third} ${points[i + 1].x - third},${points[i + 1].y - tangent[i + 1] * third} ${points[i + 1].x},${points[i + 1].y}`;
  }
  return d;
};

interface ScoreTrendChartProps {
  trend: TrendPoint[];
}

export const ScoreTrendChart = ({ trend }: ScoreTrendChartProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const gradientId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const plotWidth = Math.max(0, width - PAD.left - PAD.right);
  const plotHeight = HEIGHT - PAD.top - PAD.bottom;
  const xAt = (i: number) =>
    PAD.left + (trend.length > 1 ? (i / (trend.length - 1)) * plotWidth : 0);
  const yAt = (value: number) => PAD.top + (1 - value / 100) * plotHeight;

  // Months without jobs are skipped; the line joins the months either side.
  const points = trend
    .map((point, i) =>
      point.value === null ? null : { x: xAt(i), y: yAt(point.value), i },
    )
    .filter((p): p is Point & { i: number } => p !== null);

  const line = smoothPath(points);
  const baseline = yAt(0);
  const area =
    points.length > 1
      ? `${line} L${points[points.length - 1].x},${baseline} L${points[0].x},${baseline} Z`
      : "";
  const hoveredPoint = points.find((p) => p.i === hovered);
  const hasData = points.length > 0;

  return (
    <Container className="bg-surface border-[0.5px] border-border rounded-xl px-3 py-3">
      <Container className="pb-3 border-b border-border">
        <Text variant="bodySmall" tone="primary">
          Score Trend
        </Text>
      </Container>

      <Container ref={ref} className="relative mt-3" style={{ height: HEIGHT }}>
        {width > 0 && (
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label="Average score per month"
            onMouseLeave={() => setHovered(null)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-brand-bg-bold)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-brand-bg-bold)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            {TICKS.map((tick) => (
              <g key={tick}>
                <text
                  x={PAD.left - 10}
                  y={yAt(tick)}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="fill-secondary text-[10px]"
                >
                  {tick}
                </text>
                <line
                  x1={PAD.left - 6}
                  x2={PAD.left - 2}
                  y1={yAt(tick)}
                  y2={yAt(tick)}
                  className="stroke-border"
                />
              </g>
            ))}

            {trend.map((point, i) => (
              <g key={point.month}>
                <line
                  x1={xAt(i)}
                  x2={xAt(i)}
                  y1={baseline + 4}
                  y2={baseline + 8}
                  className="stroke-border"
                />
                <text
                  x={xAt(i)}
                  y={baseline + 20}
                  textAnchor="middle"
                  className="fill-secondary text-[10px]"
                >
                  {monthLabel(point.month)}
                </text>
                {/* Wide invisible strip per month for hover. */}
                <rect
                  x={xAt(i) - plotWidth / (trend.length - 1 || 1) / 2}
                  y={PAD.top}
                  width={plotWidth / (trend.length - 1 || 1)}
                  height={plotHeight}
                  fill="transparent"
                  onMouseEnter={() => setHovered(i)}
                />
              </g>
            ))}

            {area && (
              <path
                d={area}
                fill={`url(#${gradientId})`}
                pointerEvents="none"
              />
            )}
            {line && (
              <path
                d={line}
                fill="none"
                stroke="var(--color-brand-bg-bold)"
                strokeWidth={1.5}
                pointerEvents="none"
              />
            )}

            {hoveredPoint && (
              <g pointerEvents="none">
                <line
                  x1={hoveredPoint.x}
                  x2={hoveredPoint.x}
                  y1={PAD.top}
                  y2={baseline}
                  className="stroke-border"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={hoveredPoint.x}
                  cy={hoveredPoint.y}
                  r={4}
                  fill="var(--color-brand-bg-bold)"
                  className="stroke-surface"
                  strokeWidth={2}
                />
              </g>
            )}
          </svg>
        )}

        {hoveredPoint && (
          <Container
            className="absolute pointer-events-none -translate-x-1/2 -translate-y-full rounded-md bg-surface border border-border shadow-sm px-2 py-1 whitespace-nowrap"
            style={{ left: hoveredPoint.x, top: hoveredPoint.y - 8 }}
          >
            <Text variant="bodyXSmall" tone="primary">
              {monthLabel(trend[hoveredPoint.i].month)}{" "}
              {trend[hoveredPoint.i].month.slice(0, 4)}:{" "}
              {trend[hoveredPoint.i].value}%
            </Text>
          </Container>
        )}

        {!hasData && width > 0 && (
          <Container className="absolute inset-0 flex items-center justify-center">
            <Text variant="bodySmall" tone="secondary">
              No scored jobs in this period yet.
            </Text>
          </Container>
        )}
      </Container>
    </Container>
  );
};
