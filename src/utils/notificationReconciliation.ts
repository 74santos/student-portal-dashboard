
import type { NotificationItem } from "../types";

export function reconcileNotifications(
  existing: NotificationItem[],
  generated: NotificationItem[]
): NotificationItem[] {

  const generatedByRule = new Map(
    generated.map((notification) => [
      notification.ruleKey,
      notification,
    ])
  );

  const reconciled = existing.map((notification) => {

    if (!notification.ruleKey) {
      return notification;
    }

    const current = generatedByRule.get(
      notification.ruleKey
    );

    // Resolve alerts that are no longer generated.
    if (!current && notification.status === "active") {
      return {
        ...notification,
        status: "resolved" as const,
        resolvedAt: new Date().toISOString(),
      };
    }

    // Refresh an existing active notification.
    if (current && notification.status === "active") {
      return {
        ...notification,
        title: current.title,
        message: current.message,
        priority: current.priority,
        category: current.category,
      };
    }

    return notification;
  });

  for (const notification of generated) {

    const alreadyExists = reconciled.some(
      (item) =>
        item.ruleKey === notification.ruleKey &&
        item.status === "active"
    );

    if (!alreadyExists) {
      reconciled.push(notification);
    }
  }

  return reconciled;
}
