import type {
  AcademicDecision,
  AcademicAnalysis,
} from "../types";

import type {
  AcademicCoreAnalysis,
} from "../core/types";



export function buildAcademicDecisions(
  analysis: AcademicAnalysis,
  core: AcademicCoreAnalysis,

): AcademicDecision[] {

  const decisions: AcademicDecision[] = [];

  const needsAttention =
  analysis.academicStanding === "Needs Attention";

  const declining =
  analysis.momentum === "Declining";

  // 1. CRITICAL RISK DECISION
  if (needsAttention || declining) {
    decisions.push({
      id: "critical-academic-attention",
      type: "warning",
      priority: "critical",
      title: "Immediate Academic Attention Required",
      description:
      needsAttention && declining
        ? "Your academic standing needs attention, and current performance indicators suggest a decline."
        : needsAttention
        ? "Your academic standing is below the desired range and requires attention."
        : "Your current academic indicators suggest a decline in performance.",
      action: "Review your academic performance and identify areas needing attention",
    });
  }

  // 2. OVERDUE ASSIGNMENTS DECISION
  if (core.overdueAssignments > 3) {
    decisions.push({
      id: "overdue-assignment-backlog",
      type: "warning",
      priority: "high",
      title: "Backlog of Assignments",
      description: `${core.overdueAssignments} assignments are overdue.`,
      action: "Complete overdue assignments first",
    });
  }

  // 3. GOAL PROGRESS DECISION
  if (analysis.goalStatus === "Behind") {
    decisions.push({
      id: "behind-academic-goals",
      type: "recommendation",
      priority: "high",
      title: "Behind on Academic Goals",
      description: "You are currently behind your target GPA trajectory.",
      action: "Increase weekly study hours",
    });
  }

  // 4. PRODUCTIVITY DECISION
  if (analysis.consistency === "Needs Work") {
    decisions.push({
      id: "low-study-consistency",
      type: "recommendation",
      priority: "medium",
      title: "Low Study Consistency",
      description: "Your study habits are inconsistent.",
      action: "Establish daily study routine",
    });
  }

  // 5. DEFAULT POSITIVE DECISION
  if (
    analysis.academicStanding === "Strong" &&
    analysis.goalStatus !== "Behind"
  ) {
    decisions.push({
      id: "stable-academic-performance",
      type: "success",
      priority: "low",
      title: "Stable Academic Performance",
      description: "You are maintaining strong academic performance.",
      action: "Maintain current study habits",
    });
  }

  // 6. FALLBACK (if nothing triggered)
  if (decisions.length === 0) {
    decisions.push({
      id: "stay-on-track",
      type: "recommendation",
      priority: "medium",
      title: "Stay on Track",
      description: "Continue following your current study plan.",
      action: "Review upcoming assignments",
    });
  }

  return decisions;
}