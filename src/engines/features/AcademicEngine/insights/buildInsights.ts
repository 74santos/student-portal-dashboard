import type {
  AcademicInsight,
  AcademicAnalysis,
  AcademicMetrics,
} from "../types";

import type {
  AcademicCoreAnalysis,
} from "../core/types";

export interface InsightCollection {

  strengths: AcademicInsight[];

  weaknesses: AcademicInsight[];

}

export function buildInsights(

  analysis: AcademicAnalysis,

  metrics: AcademicMetrics,

  core: AcademicCoreAnalysis

): InsightCollection {


const strengths: AcademicInsight[] = [];
const weaknesses: AcademicInsight[] = [];


  // ---------- Strengths ----------

if (metrics.completionRate >= 90) {

  strengths.push({

      id: "excellent-completion",

      type: "strength",

      title: "Excellent Completion",

      description:
          "At least 90% of assignments have been completed.",

      importance: "high",

  });

}

if (metrics.productivityScore >= 80) {

  strengths.push({

      id: "high-productivity",

      type: "strength",

      title: "High Productivity",

      description:
          "Your current productivity score indicates strong performance.",

      importance: "medium",

  });

}

if (analysis.goalStatus === "Ahead") {

  strengths.push({

      id: "ahead-of-academic-goal",

      type: "achievement",

      title: "Ahead of Academic Goal",

      description:
          "Your estimated academic performance is currently above your target.",

      importance: "high",

  });

}

if (metrics.riskLevel === "Low") {

  strengths.push({

    id: "low-academic-risk",

    type: "trend",

    title: "Low Academic Risk",

    description:
      "Current academic indicators suggest a relatively low level of risk.",

    importance: "medium",

  });

}

// ---------- Weaknesses ----------

if (metrics.riskLevel === "High") {

  weaknesses.push({

      id: "academic-risk",

      type: "warning",

      title: "Academic Risk",

      description:
          "Current performance indicates elevated academic risk.",

      importance: "critical",

  });

}

const weakestCourse = core.rankings.find(
  (ranking) =>
    ranking.course.id === core.weakestCourse?.id
);

if (weakestCourse?.status === "Needs Attention") {

  weaknesses.push({

    id: "lowest-performing-course",

    type: "warning",

    title: "Lowest Performing Course",

    description:
      `${weakestCourse.course.name} requires additional attention.`,

    importance: "high",

  });

}


if (metrics.overdueAssignments > 0) {

  weaknesses.push({

      id: "overdue-work",

      type: "warning",

      title: "Overdue Work",

      description:
          `${metrics.overdueAssignments} assignment(s) are overdue.`,


      importance: "critical",

  });

}

if (analysis.goalStatus === "Behind") {

  weaknesses.push({

    id: "behind-target-gpa",

    type: "warning",

    title: "Behind Target GPA",

    description:
      "Current forecast is below your target GPA.",

    importance: "high",

  });

}

return {

  strengths,

  weaknesses,

};


}