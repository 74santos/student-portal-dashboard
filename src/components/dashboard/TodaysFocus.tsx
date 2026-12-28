import { useContext } from "react";

import { AppContext }
from "../../context/AppContext";

import { getAssignmentStatus, parseLocalDate, } from "../../utils/date";

export default function TodaysFocus() {

  const ctx =
    useContext(AppContext);

  if (!ctx) return null;

  const {
    assignments,
  } = ctx;

  const overdue =
  assignments.filter(
    (a) =>
      !a.completed &&
      getAssignmentStatus(a.dueDate) === "overdue"
  );

  const highPriority =
    assignments.filter(
      (a) =>
        !a.completed &&
        a.priority === "high"
    );

    const nextTask =
    assignments
      .filter((a) => !a.completed)
      .map((a) => ({
        ...a,
        date: parseLocalDate(a.dueDate),
      }))
      .filter((a) => !isNaN(a.date.getTime()))
      .sort(
        (a, b) =>
          a.date.getTime() - b.date.getTime()
      )[0];

  return (

    <section className="dashboard-card">

      

      <div className="focus-stats">

      <h2>
        Today's Focus
      </h2>
          <span>
              <div>

                <strong>
                  {overdue.length}
                </strong>

                <span>
                  Overdue
                </span>

              </div>

              <div>

                <strong>
                  {highPriority.length}
                </strong>

                <span>
                  High Priority
                </span>

              </div>
          </span>
      </div>

      {nextTask && (

        <div className="focus-task">

          <h3>
            {nextTask.title}
          </h3>

          <p>
            Due:
            {" "}
            {nextTask.date.toLocaleDateString()}
          </p>

        </div>

      )}

    </section>

  );

}