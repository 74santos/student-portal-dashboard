import { parseLocalDate } from "../../../../utils/date";

import type { Assignment } from "../../../../types";
import type { WeeklyStudyPoint } from "../types";

export function buildWeeklyStudyDataset(
  assignments: Assignment[]
): WeeklyStudyPoint[] {
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const hoursMap = new Map<string, number>(
    dayNames.map((day) => [day, 0])
  );

  // Scheduled academic work from assignments
  assignments.forEach((assignment) => {
    const scheduledDate =
      assignment.scheduledDate || assignment.dueDate;

    if (!scheduledDate || !assignment.startTime || !assignment.duration) {
      return;
    }

    const duration = Number(assignment.duration);

    if (!Number.isFinite(duration) || duration <= 0) return;

    const date = parseLocalDate(scheduledDate);

    if (isNaN(date.getTime())) return;

    const dayIndex = date.getDay();

    const dayName =
      dayNames[dayIndex === 0 ? 6 : dayIndex - 1];

    const currentHours = hoursMap.get(dayName) ?? 0;

    const durationInHours = duration / 60;

    hoursMap.set(
      dayName,
      currentHours + durationInHours
    );
  });

  // Activity records currently represent events, not duration.
  // They should not contribute hours until the Activity model
  // explicitly supports a duration value.

  return dayNames.map((day) => ({
    day,
    hours:
      Math.round((hoursMap.get(day) ?? 0) * 10) / 10,
  }));
}
















