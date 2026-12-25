import type {
  Assignment,
  Course,
  NotificationItem,
} from "../types";

import type { StudentProfile } from "../types/student";

import { calculateForecastGPA } from "./gpaForecast";

import { getOverdueAssignments, } from "./analytics";

import { COURSE_THRESHOLDS } from "../engines/features/CourseEngine/constants/thresholds";

// export type NotificationPriority =
//   | "critical"
//   | "warning"
//   | "good";


export function generateNotifications(
  assignments: Assignment[],
  courses: Course[],
  student: StudentProfile,
): NotificationItem[] {

  const notifications: NotificationItem[] = [];

  if (!student) {
    return notifications;
  }

  const forecastGPA =
  Number(
    calculateForecastGPA(
      assignments,
      courses,
      []
    )
  );

  

  const overdue = getOverdueAssignments(assignments);

  if (overdue > 0) {
    notifications.push({
      id: crypto.randomUUID(),
  
      ruleKey: "assignment-overdue",
      title: "Overdue Work",
  
      message: `${overdue} ${
        overdue === 1 ? "assignment is" : "assignments are"
      } overdue.`,
  
      priority: "critical",
  
      createdAt: new Date().toISOString(),
  
      read: false,
      status: "active",
      category: "assignment",
    });
  }
  

  
const activeAssignments = assignments.filter(
  (assignment) => !assignment.completed
).length;

if (activeAssignments >= 5) {
  notifications.push({
    id: crypto.randomUUID(),

    ruleKey: "workload-heavy",
    title: "Heavy Workload",

    message: `${activeAssignments} active assignments require attention.`,

    priority: "warning",

    createdAt: new Date().toISOString(),

    read: false,
    status: "active",
    category: "assignment",
  });
}



  if (
    forecastGPA >=
    student.targetGPA
  ) {
  
    notifications.push({
  
      id: crypto.randomUUID(),
  
      ruleKey: "gpa-on-track",
      title: "GPA Target on Track",
      message: `Your forecast GPA (${forecastGPA}) meets your target GPA.`, 
      priority: "good",
  
      createdAt:
        new Date().toISOString(),
  
      read: false,
      status: "active",
      category: "goal",
  
    });
  
  }


  const gap =
  student.targetGPA -
  forecastGPA;

  if (
    gap > 0 &&
    gap <= 0.2
  ) {

    notifications.push({

      id: crypto.randomUUID(),

      ruleKey: "goal-within-reach",
      title: "Goal Within Reach",
      message: `Your forecast is ${gap.toFixed(2)} GPA points below your target.`,
      priority: "warning",

      createdAt:
        new Date().toISOString(),

      read: false,
      status: "active",
      category: "goal",

    });

}


      const lowCourse = courses.find(
        (course) =>
          course.progress <= COURSE_THRESHOLDS.AT_RISK
      );

      if (lowCourse) {

        notifications.push({
      
          id: crypto.randomUUID(),
      
          ruleKey: "course-at-risk",
          title: "Course Risk Alert",
          message: `${lowCourse.name} has reached the at-risk progress threshold (${COURSE_THRESHOLDS.AT_RISK}%).`,
          priority: "critical",
      
          createdAt:
            new Date().toISOString(),
      
          read: false,
          status: "active",
          category: "course",
      
        });
      
      }

  return notifications;
}














  //  const upcoming =
  //   assignments.filter(
  //     (a) =>
  //       !a.completed
  //   ).length;

  // if (upcoming >= 5) {

  //   notifications.push({
  //     id: crypto.randomUUID(),

  //     title:
  //       "Heavy Workload",

  //     message:
  //       `${upcoming} active assignments require attention.`,

  //     priority:
  //       "warning",

  //     createdAt:
  //       new Date().toISOString(),

  //     read: false,

  //     category: "assignment"
  //   });
  // }


  // const avgProgress =
  //   courses.length > 0
  //     ? courses.reduce(
  //         (sum, c) =>
  //           sum + c.progress,
  //         0
  //       ) / courses.length
  //     : 0;

  // if (avgProgress >= 80) {

  //   notifications.push({
  //     id: crypto.randomUUID(),

  //     title: "Strong Progress",
  //     message: "You are ahead of schedule across most courses.",
  //     priority: "good",

  //     createdAt:
  //       new Date().toISOString(),
        
  //     read:false,

  //     category: "course"
  //   });
  // }