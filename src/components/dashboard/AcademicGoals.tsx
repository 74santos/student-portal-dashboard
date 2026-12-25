
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function AcademicGoalsEngine() {
  const ctx = useContext(AppContext);

  if (!ctx) return null;

  const { student, snapshot } = ctx;

  const completionRate =
    snapshot.metrics.completionRate;

  const forecastGPA =
    snapshot.metrics.forecastGPA;

  const gpaGap = (
    student.targetGPA - forecastGPA
  ).toFixed(1);

  return (
    <section className="dashboard-card">
      <div className="section-header">
        <h2>Academic Goals</h2>
      </div>

      <div className="goal-item">
        <span>Target GPA</span>
        <strong>{student.targetGPA}</strong>
      </div>

      <div className="goal-item">
        <span>Forecast GPA</span>
        <strong>{forecastGPA.toFixed(2)}</strong>
      </div>

      <div className="goal-item">
        <span>GPA Gap</span>
        <strong>{gpaGap}</strong>
      </div>

      <div className="goal-item">
        <span>Completion Rate</span>
        <strong>{completionRate}%</strong>
      </div>
    </section>
  );
}
