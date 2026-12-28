import type { AcademicHistoryPoint } from "../types/academicHistory";

export function updateAcademicHistory(
  history: AcademicHistoryPoint[],
  snapshot: Omit<AcademicHistoryPoint, "date">,
  date = new Date()
): AcademicHistoryPoint[] {
  const today = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

  const todaySnapshot: AcademicHistoryPoint = {
    date: today,
    ...snapshot,
  };

  const existingIndex = history.findIndex(
    (point) => point.date === today
  );

  if (existingIndex !== -1) {
    return history.map((point, index) =>
      index === existingIndex ? todaySnapshot : point
    );
  }

  return [...history, todaySnapshot].slice(-90);
}