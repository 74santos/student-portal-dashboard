import type { MetricIcon } from "../ui/metricIconMap";

export type MetricTrendStatus =
  | "positive"
  | "negative"
  | "neutral";

export interface MetricCardModel {
  id: string;
  title: string;
  value: string | number;
  trend: string;
  trendStatus: MetricTrendStatus;
  icon: MetricIcon;
  color: "primary" | "success" | "warning" | "danger";
  route?: string;
}