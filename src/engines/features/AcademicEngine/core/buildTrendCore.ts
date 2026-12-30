import type { AcademicMetrics } from "../types";
import type { TrendCore } from "./types";
import type { AcademicHistoryPoint } from "../../../../types/academicHistory";

export function buildTrendCore(
  metrics: AcademicMetrics,
  history: AcademicHistoryPoint[] = []
): TrendCore {

  const today = new Date();

  const todayKey = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Compare against the most recent previous day.
  const previous = history
    .filter((point) => point.date < todayKey)
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  let improving = false;
  let declining = false;
  let stable = false;

  let trendSummary =
    "Not enough historical data to determine a trend.";

  let momentumDirection: TrendCore["momentumDirection"] =
    "Collecting Data";

  if (previous) {
    const change =
      metrics.productivityScore - previous.productivity;

    improving = change >= 5;
    declining = change <= -5;
    stable = !improving && !declining;

    if (improving) {
      momentumDirection = "Improving";
      trendSummary = "Academic productivity is improving.";
    } else if (declining) {
      momentumDirection = "Declining";
      trendSummary = "Academic productivity has declined.";
    } else {
      momentumDirection = "Stable";
      trendSummary = "Academic productivity is stable.";
    }
  }

  return {
    improving,
    declining,
    stable,
    momentumDirection,
    trendSummary,
  };
}