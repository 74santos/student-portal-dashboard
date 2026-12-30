import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type {
  AcademicMetrics,
} from "../../engines/features/AcademicEngine/types";

import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

import { format, parseISO } from "date-fns";

interface ProgressTrendProps {
  metrics: AcademicMetrics;
}

export default function ProgressTrendChart({
  metrics,
}: ProgressTrendProps) {

  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "ProgressTrendChart must be used within AppProvider"
    );
  }
  
  const { academicHistory } = context;

  const {
    productivityScore,
    completionRate,
  } = metrics;

  const trendData = academicHistory.map((point) => ({
    date: point.date,
    completion: point.completion,
    productivity: point.productivity,
  }));

  return (
    <section className="dashboard-card">

      <div className="section-header">

        <h2>Academic Trends</h2>

        <p>
          Academic performance over time
        </p>

      </div>

      <div className="trend-summary">

        <div className="trend-metric">
          <span>Completion: </span>
          <strong>{completionRate}%</strong>
        </div>

        <div className="trend-metric">
          <span>Productivity: </span>
          <strong>{productivityScore}</strong>
        </div>

      </div>

      {trendData.length > 0 ? (

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <LineChart data={trendData}>

          <XAxis
            dataKey="date"
            tickFormatter={(date) =>
              format(parseISO(date), "MMM d")
            }
          />

            <YAxis domain={[0, 100]} />

            <Tooltip
              labelFormatter={(date) =>
                format(parseISO(String(date)), "MMMM d, yyyy")
              }
            />

            <Line
              type="monotone"
              dataKey="completion"
              name="Completion"
              dot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="productivity"
              name="Productivity"
              dot={{ r: 6 }}
            />

          </LineChart>

        </ResponsiveContainer>

      ) : (

        <p>
          No academic history available yet.
        </p>

      )}

      <small>

      {trendData.length === 0
        ? "No academic history has been recorded yet."
        : trendData.length === 1
          ? "Collecting data. A second daily snapshot is needed to identify a trend."
          : "Showing recorded daily academic performance."}

      </small>

    </section>
  );
}