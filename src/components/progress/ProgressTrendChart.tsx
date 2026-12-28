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

interface ProgressTrendProps {
  metrics: AcademicMetrics;
}

export default function ProgressTrendChart({
  metrics,
}: ProgressTrendProps) {

  const {
    productivityScore,
    completionRate,
  } = metrics;

  const currentTrendData = [
    {
      week: "Current",
      completion: completionRate,
      productivity: productivityScore,
    },
  ];

  return (
    <section className="dashboard-card">

      <div className="section-header">

        <h2>Academic Trends</h2>

        <p>
          Current academic performance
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

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <LineChart data={currentTrendData}>

          <XAxis dataKey="week" />

          <YAxis domain={[0, 100]} />

          <Tooltip />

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

      <small>
        Historical trends will appear as performance
        snapshots are collected.
      </small>

    </section>
  );
}