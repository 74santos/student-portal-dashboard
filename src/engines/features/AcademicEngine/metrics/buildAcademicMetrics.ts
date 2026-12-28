import type {
  Assignment,
  Course,
  Activity
} from "../../../../types";

// import type {
//   StudentProfile,
// } from "../../../types/student";


import type {
  AcademicMetrics ,
} from "../types";


import {
  calculateCompletion,
  calculateAverageProgress,
  calculateForecast,
  calculateOverdue,
  calculateActiveAssignment,
  calculateCompletedAssignment,
} from "../calculations";

export function buildAcademicMetrics(
  // student: StudentProfile,
  courses: Course[],
  assignments: Assignment[],
  activities: Activity[]
): AcademicMetrics {

  // Performance
  const completionRate =
  calculateCompletion(assignments);

  const averageProgress =
  calculateAverageProgress(courses);

  const forecastGPA =
    calculateForecast(
      assignments,
      courses,
      activities
    );


  // Assignments
  const totalAssignments =
  assignments.length;

  const completedAssignments =
  calculateCompletedAssignment(assignments);

  const activeAssignments =
  calculateActiveAssignment(assignments);

  const overdueAssignments =
  calculateOverdue(assignments);

  
   // Courses
  const totalCourses =
      courses.length;

  const completedCourses =
      courses.filter(
          c => c.progress >= 100
      ).length;


  // Scores
  const attendance = null;
  // const attendance = 94;
  // TODO:
 // Replace with real attendance tracking


 const clampScore = (score: number) =>
  Math.max(0, Math.min(100, Math.round(score)));

  const healthScore = clampScore(
    (completionRate + averageProgress) / 2
  );

  const activityScore =
  Math.min(
    activities.length * 5,
    20
  );


  const productivityScore = clampScore(
    completionRate * 0.6 +
    averageProgress * 0.4 -
    overdueAssignments * 5
  );


  const overallScore = clampScore(
    healthScore * 0.4 +
    productivityScore * 0.6
  );


 // Risk   // Higher score means heavier workload
  const workloadScore =
  overdueAssignments * 20 +
  (100 - completionRate) * 0.3 +
  (100 - averageProgress) * 0.4;


  const workloadLevel =
  workloadScore < 30
    ? "Light"
    : workloadScore < 60
    ? "Moderate"
    : "Heavy";


  const riskScore =
  Math.min(
    100,
    Math.round(workloadScore)
  );


  const riskLevel =
  riskScore >= 70
    ? "High"
    : riskScore >= 40
    ? "Moderate"
    : "Low";

  
  
 // Trend. // Weighted productivity model
 const momentumScore = clampScore(
  completionRate * 0.6 +
  averageProgress * 0.4 -
  overdueAssignments * 10
);


  const momentum =
  momentumScore >= 90
    ? "Improving"
    : momentumScore >= 60
    ? "Consistent"
    : "Declining";


    const today = new Date();

    today.setHours(0, 0, 0, 0);
    
    const sevenDaysAgo = new Date(today);
    
    sevenDaysAgo.setDate(
      sevenDaysAgo.getDate() - 6
    );
    
    const activeDays = new Set(
      activities
        .filter((activity) => {
          if (activity.type !== "completed") {
            return false;
          }
    
          const date = new Date(activity.time);
    
          return (
            !Number.isNaN(date.getTime()) &&
            date >= sevenDaysAgo &&
            date < new Date(
              today.getFullYear(),
              today.getMonth(),
              today.getDate() + 1
            )
          );
        })
        .map((activity) =>
          new Date(activity.time).toDateString()
        )
    ).size;
    
    const studyConsistency =
      activeDays >= 5
        ? "Strong"
        : activeDays >= 3
          ? "Moderate"
          : "Needs Work";


    const metrics: AcademicMetrics = {
      completionRate,

      averageProgress,
  
      forecastGPA,
  
      healthScore,

      activityScore,
  
      productivityScore,
  
      attendance,
  
      totalAssignments,
  
      completedAssignments,
  
      activeAssignments,
  
      overdueAssignments,
  
      totalCourses,
  
      completedCourses,
  
      workloadScore: Math.round(workloadScore),
  
      workloadLevel,
  
      riskScore,
  
      riskLevel,
      
      momentum,
  
      overallScore,
  
      studyConsistency,
    }


  return metrics;

}



