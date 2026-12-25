import { useContext } from "react";
import { AppContext } from "../../context/AppContext";



export default function AcademicHealth() {

  const ctx = useContext(AppContext);

  if (!ctx) return null;

  // const {
  //   student,
  //   assignments,
  //   courses,
  //   activities,
  // } = ctx;

  // const snapshot =
  // buildAcademicSnapshot(
  //   student,
  //   courses,
  //   assignments,
  //   activities
  // );

  const {snapshot} = ctx;

  const metrics = snapshot.metrics;



  

  return (

    <section className="dashboard-card">

      <div className="section-header">

        <div>

          <h2>
            Academic Health
          </h2>

          <p>
            Overall academic performance
          </p>

        </div>

        <div className="academic-summary">
          {/* <span>Academic Health Score</span> */}
          <span className="health-score"> {metrics.healthScore} </span>
        </div>


      </div>

      <div className="health-metrics">

        <div>

          <div className="health-metrics-header">
          <span> Assignment Completion </span>
          <p>{metrics.completionRate}%</p>
          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width:
                  `${metrics.completionRate}%`
              }}
            />

          </div>

        </div>

        <div>

         <div className="health-metrics-header" >
          <span>  Course Progress </span>
          <p>{metrics.averageProgress}%</p>
         </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width:
                  `${metrics.averageProgress}%`
              }}
            />

          </div>

        </div>

    

      </div>

      {metrics.overdueAssignments > 0 && (

        <div className="health-warning">

          {metrics.overdueAssignments}
          &nbsp;overdue assignments need attention.

        </div>

      )}

    </section>

  );
}











