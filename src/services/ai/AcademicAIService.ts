import type { Course, Assignment  } from "../../types";



export type AcademicAIContext = {
  courses: Course[];
  assignments: Assignment[];
  student: {
    name: string;
    targetGPA: number;
    studyGoalHours: number;
  };

  academic: {
    workload: "Light" | "Moderate" | "Heavy";
    goalStatus: "Ahead" | "On Track" | "Behind";
    momentum: "Improving" | "Stable" | "Declining" | "Collecting Data";
  };
};

export type StudyRecommendation = {
  assignmentId: string;
  title: string;
  courseName: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  recommendedHours: number;
  reason: string;
};

export type StudyPlan = {
  greeting: string;
  recommendations: StudyRecommendation[];
  totalRecommendedHours: number;
  summary: string;
};

export interface AcademicAIService {
  generateStudyPlan(
    context: AcademicAIContext
  ): Promise<StudyPlan>;
}