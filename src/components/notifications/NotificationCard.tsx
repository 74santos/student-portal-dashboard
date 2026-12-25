import {
  FiAlertCircle,
  FiTrendingUp,
  FiCheckCircle,
} from "react-icons/fi";

import type { NotificationItem } from "../../types";

type Props = {
  notification: NotificationItem;
  onMarkAsRead: (id: string) => void;
};

export default function NotificationCard({
  notification,
  onMarkAsRead,
}: Props)  {

  const isResolved =
    notification.status === "resolved";

  const iconMap: Record<
    NotificationItem["priority"],
    React.ReactNode
  > = {
    critical: <FiAlertCircle />,
    warning: <FiTrendingUp />,
    good: <FiCheckCircle />,
  };

  return (
    <div
    className={`notification-card ${
      isResolved ? "resolved" : notification.priority
    } ${
      notification.read || isResolved ? "read" : "unread"
    }`}
    >
      <div className="notification-top">

        <span className="notif-priority">
          {isResolved
            ? <FiCheckCircle />
            : iconMap[notification.priority]}
        </span>

        <h3>{notification.title}</h3>

        <span className="notif-category">
          {notification.category}
        </span>

        {isResolved ? (
          <span className="notification-resolved-status">
            <FiCheckCircle />
            Resolved
          </span>
        ) : !notification.read ? (
          <button
            type="button"
            className="notification-mark-read"
            onClick={() => onMarkAsRead(notification.id)}
          >
            Mark as read
          </button>
        ) : (
          <span className="notification-read-status">
            <FiCheckCircle />
            Read
          </span>
        )}

      </div>

      <p>
        {isResolved &&
        notification.ruleKey === "assignment-overdue"
          ? "This overdue alert is no longer active."
          : notification.message}
      </p>

      <small>
        {new Date(
          isResolved && notification.resolvedAt
            ? notification.resolvedAt
            : notification.createdAt
        ).toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })}
      </small>

    </div>
  );
};