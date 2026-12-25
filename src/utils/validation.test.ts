import { describe, it, expect } from "vitest";

import { getValidNotifications } from "./validation";

describe("Notification migration", () => {

  it("migrates a legacy overdue notification", () => {

    const legacyNotification = {
      id: "test-001",
      title: "Overdue Work",
      message: "2 assignments are overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: true,
      category: "assignment",
    };

    const result = getValidNotifications([
      legacyNotification,
    ]);

    expect(result).toHaveLength(1);

    expect(result[0]).toMatchObject({
      ...legacyNotification,
      ruleKey: "assignment-overdue",
      status: "active",
    });

  });

  it("preserves an existing rule key and read status", () => {
    const notification = {
      id: "test-002",
      ruleKey: "workload-heavy",
      title: "Heavy Workload",
      message: "5 active assignments require attention.",
      priority: "warning",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: true,
      status: "active",
      category: "assignment",
    };
  
    const result = getValidNotifications([notification]);
  
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(notification);
  });
  
  it("rejects an invalid rule key", () => {
    const notification = {
      id: "test-003",
      ruleKey: "invalid-rule",
      title: "Overdue Work",
      message: "1 assignment is overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: false,
      status: "active",
      category: "assignment",
    };
  
    const result = getValidNotifications([notification]);
  
    expect(result).toHaveLength(0);
  });
  
  it("preserves resolved notification history", () => {
    const notification = {
      id: "test-004",
      ruleKey: "assignment-overdue",
      title: "Overdue Work",
      message: "2 assignments are overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      resolvedAt: "2026-12-20T10:00:00.000Z",
      read: true,
      status: "resolved",
      category: "assignment",
    };
  
    const result = getValidNotifications([notification]);
  
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(notification);
  });

});