import { describe, it, expect } from "vitest";

import { reconcileNotifications } from "./notificationReconciliation";

import type { NotificationItem } from "../types";

describe("Notification reconciliation", () => {

  it("creates a new notification", () => {

    const notification: NotificationItem = {
      id: "test-001",
      ruleKey: "assignment-overdue",
      title: "Overdue Work",
      message: "2 assignments are overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: false,
      status: "active",
      category: "assignment",
    };

    const result = reconcileNotifications(
      [],
      [notification]
    );

    expect(result).toHaveLength(1);

    expect(result[0]).toEqual(notification);

  });

  it("prevents duplicate active notifications", () => {

    const existing: NotificationItem = {
      id: "test-001",
      ruleKey: "assignment-overdue",
      title: "Overdue Work",
      message: "2 assignments are overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: true,
      status: "active",
      category: "assignment",
    };
  
    const generated: NotificationItem = {
      ...existing,
      id: "test-002",
      read: false,
    };
  
    const result = reconcileNotifications(
      [existing],
      [generated]
    );
  
    expect(result).toHaveLength(1);
  
    expect(result[0]).toEqual(existing);
  
    expect(result[0].read).toBe(true);
  
  });

  it("resolves a notification when its condition disappears", () => {

    const existing: NotificationItem = {
      id: "test-003",
      ruleKey: "assignment-overdue",
      title: "Overdue Work",
      message: "2 assignments are overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: true,
      status: "active",
      category: "assignment",
    };
  
    const result = reconcileNotifications(
      [existing],
      []
    );
  
    expect(result).toHaveLength(1);
  
    expect(result[0].status).toBe("resolved");
  
    expect(result[0].resolvedAt).toBeDefined();
  
    expect(result[0].id).toBe(existing.id);
  
    expect(result[0].read).toBe(true);
  
  });

  it("creates a new notification when a condition recurs", () => {

    const resolved: NotificationItem = {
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
  
    const generated: NotificationItem = {
      ...resolved,
      id: "test-005",
      message: "1 assignment is overdue.",
      createdAt: "2026-12-23T10:00:00.000Z",
      read: false,
      status: "active",
    };
  
    delete generated.resolvedAt;
  
    const result = reconcileNotifications(
      [resolved],
      [generated]
    );
  
    expect(result).toHaveLength(2);
  
    expect(result[0]).toEqual(resolved);
  
    expect(result[1].id).toBe("test-005");
  
    expect(result[1].status).toBe("active");
  
    expect(result[1].read).toBe(false);
  
    expect(result[1].resolvedAt).toBeUndefined();
  
  });

  it("does not mutate the original notifications", () => {

    const existing: NotificationItem = {
      id: "test-006",
      ruleKey: "assignment-overdue",
      title: "Overdue Work",
      message: "2 assignments are overdue.",
      priority: "critical",
      createdAt: "2026-12-19T10:00:00.000Z",
      read: true,
      status: "active",
      category: "assignment",
    };
  
    const original = [existing];
  
    const result = reconcileNotifications(
      original,
      []
    );
  
    expect(result[0].status).toBe("resolved");
  
    expect(original[0].status).toBe("active");
  
    expect(original[0].resolvedAt).toBeUndefined();
  
    expect(result).not.toBe(original);
  
    expect(result[0]).not.toBe(original[0]);
  
  });

  

  it("preserves legacy notifications without a rule key", () => {
    const legacyNotification: NotificationItem = {
      id: "legacy-1",
      title: "Legacy Notification",
      message: "An older notification.",
      priority: "warning",
      category: "system",
      createdAt: "2026-01-01T10:00:00.000Z",
      read: false,
      status: "active",
    };
  
    const result = reconcileNotifications(
      [legacyNotification],
      []
    );
  
    expect(result).toHaveLength(1);
    expect(result[0].status).toBe("active");
    expect(result[0].ruleKey).toBeUndefined();
  });

});