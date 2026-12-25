import type { StudentProfile } from "../types/student";
import type { User } from "../types/user";
import type { StudentPortalAccount } from "../types/studentPortalAccount";
import type { NotificationItem, NotificationRuleKey } from "../types";


export function isStudentProfile(
  value: unknown
): value is StudentProfile {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const student = value as Record<string, unknown>;

  return (
    typeof student.id === "string" &&
    typeof student.name === "string" &&
    typeof student.major === "string" &&
    typeof student.graduationYear === "number" &&
    typeof student.targetGPA === "number" &&
    typeof student.studyGoalHours === "number"
  );
}




export function isUser(
  value: unknown
): value is User {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const user = value as Record<string, unknown>;

  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    (
      user.role === "student" ||
      user.role === "teacher" ||
      user.role === "admin"
    ) &&
    (
      user.avatar === undefined ||
      typeof user.avatar === "string"
    ) &&
    typeof user.createdAt === "string"
  );
}



export function isStudentPortalAccount(
    value: unknown
  ): value is StudentPortalAccount {
    if (
      typeof value !== "object" ||
      value === null
    ) {
      return false;
    }
  
    const account = value as Record<string, unknown>;
  
    return (
      isUser(account.user) &&
      isStudentProfile(account.student) &&
      typeof account.password === "string"
    );
  }



export function isNotificationItem(
  value: unknown
): value is NotificationItem {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const notification = value as Record<string, unknown>;

  const validPriorities = [
    "critical",
    "warning",
    "good",
  ];

  const validCategories = [
    "assignment",
    "course",
    "system",
    "goal",
    "risk",
    "achievement",
  ];

  const validRuleKeys = [
    "assignment-overdue",
    "workload-heavy",
    "gpa-on-track",
    "goal-within-reach",
    "course-at-risk",
  ];

  return (
    typeof notification.id === "string" &&
    typeof notification.title === "string" &&
    typeof notification.message === "string" &&
    typeof notification.createdAt === "string" &&
    typeof notification.read === "boolean" &&
    (notification.ruleKey === undefined ||
    (typeof notification.ruleKey === "string" &&
      validRuleKeys.includes(notification.ruleKey))) &&
    (notification.status === "active" ||
    notification.status === "resolved") &&
    (typeof notification.resolvedAt === "undefined" ||
      typeof notification.resolvedAt === "string") &&
    typeof notification.priority === "string" &&
    validPriorities.includes(notification.priority) &&
    typeof notification.category === "string" &&
    validCategories.includes(notification.category)
  );
}

const LEGACY_NOTIFICATION_RULES: Record<
  string,
  NotificationRuleKey
> = {
  "Overdue Work": "assignment-overdue",
  "Heavy Workload": "workload-heavy",
  "GPA Target on Track": "gpa-on-track",
  "Goal Within Reach": "goal-within-reach",
  "Course Risk Alert": "course-at-risk",
};

export function getValidNotifications(
  value: unknown
): NotificationItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item: unknown) => {
      if (
        typeof item !== "object" ||
        item === null ||
        Array.isArray(item)
      ) {
        return item;
      }

      const notification =
        item as Record<string, unknown>;

      const migrated = {
        ...notification,
      };

      // Backward compatibility: missing status
      if (migrated.status === undefined) {
        migrated.status = "active";
      }

      // Backward compatibility: missing rule key
      if (
        migrated.ruleKey === undefined &&
        typeof migrated.title === "string" &&
        Object.prototype.hasOwnProperty.call(
          LEGACY_NOTIFICATION_RULES,
          migrated.title
        )
      ) {
        migrated.ruleKey =
          LEGACY_NOTIFICATION_RULES[migrated.title];
      }

      return migrated;
    })
    .filter(isNotificationItem);
}
