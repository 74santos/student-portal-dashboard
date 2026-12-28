import type { Assignment }
from "../types";

import { getAssignmentStatus } from "./date";

export function getCompletionRate(
  assignments: Assignment[]
) {

  if (assignments.length === 0) {
    return 0;
  }

  const completed =
    assignments.filter(
      (a) => a.completed
    ).length;

  return Math.round(
    (completed / assignments.length) * 100
  );
}



export function getOverdueAssignments(
  assignments: Assignment[]
) {
  return assignments.filter(
    (assignment) =>
      !assignment.completed &&
      getAssignmentStatus(assignment.dueDate) === "overdue"
  ).length;
}



export function getCompletedAssignments(
  assignments: Assignment[]
) {

  return assignments.filter(
    (a) => a.completed
  ).length;

}



export function getActiveAssignments(
  assignments: Assignment[]
) {
  return assignments.filter(
    (assignment) => !assignment.completed
  ).length;
}



export function getHighPriorityAssignments(
  assignments: Assignment[]
) {
  return assignments.filter(
    (a) => a.priority === "high" && !a.completed
  ).length;
}






// export function getActiveAssignments(
//   assignments: Assignment[]
// ) {
//   return (
//     assignments.length
//     - getCompletedAssignments(assignments)
//     - getOverdueAssignments(assignments)
//   );
// }