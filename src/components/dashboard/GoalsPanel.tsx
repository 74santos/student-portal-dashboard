
import { useContext } from "react";

import { AppContext } from "../../context/AppContext";

import { generateGoals } from "../../utils/goals";

export default function GoalsPanel() {
  const ctx = useContext(AppContext);

  if (!ctx) return null;

  const {
    assignments,
    courses,
    snapshot,
  } = ctx;

  const productivityScore =
    snapshot.metrics.productivityScore;

  const goals = generateGoals(
    assignments,
    courses,
    productivityScore
  );

  return (
    <section className="goals-panel-card">
      <h2>Weekly Goals</h2>

      {goals.map((goal) => {
        const percent =
          goal.target > 0
            ? Math.min(
                100,
                Math.round(
                  (goal.current / goal.target) * 100
                )
              )
            : 0;

        return (
          <div
            key={goal.id}
            className="goal-item"
          >
            <div className="goal-header">
              <span>{goal.title}</span>

              <span>
                {goal.current}/{goal.target}
              </span>
            </div>

            <div className="goal-track">
              <div
                className="goal-fill"
                style={{
                  width: `${percent}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
