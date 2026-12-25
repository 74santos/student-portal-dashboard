import { useState, useContext, useRef, useEffect } from "react";
import { AppContext } from "../../context/AppContext";

import {
  FiCheckCircle,
  FiAlertTriangle,
  FiBell,
} from "react-icons/fi";


import EmptyState from "../ui/EmptyState"

export default function Notifications() {

  const ctx = useContext(AppContext);
  if (!ctx) return null;

  const {
    activities,
    notifications: smartNotifications,
    setNotifications,
    clearActivities,
    markActivityAsRead,
  } = ctx;

  const [open, setOpen] = useState(false);
 

  const panelRef = useRef<HTMLDivElement>(null);

  

    const activePriorityNotifications =
    smartNotifications.filter(
      (notification) =>
        notification.status === "active" &&
        (
          notification.priority === "critical" ||
          notification.priority === "warning"
        )
    );
  
  const notifications = [
    ...activePriorityNotifications,
  ];


  const unreadCount =
  activePriorityNotifications.filter(
    (notification) => !notification.read
  ).length;


  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);


  const markAsRead = (id: string) => {
    const academicNotification = smartNotifications.some(
      (notification) => notification.id === id
    );
  
    if (academicNotification) {
      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === id
            ? { ...notification, read: true }
            : notification
        )
      );
  
      return;
    }
  
    markActivityAsRead(id);
  };


  const iconMap = {
    critical: <FiAlertTriangle />,
    good: <FiCheckCircle />,
    warning: <FiBell />,
  };

  return (
    <div className="notifications" ref={panelRef}>

      <button
        className="notif-btn"
        onClick={() => setOpen(!open)}
      >
        <FiBell />

        {unreadCount > 0 && (
          <span className="notif-badge">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="notif-panel">

          <div className="notif-header">
            <h4>Notification Panel</h4>

            <div className="notif-actions">

              <button
                className="mark-read-btn"
                onClick={() => {
                  setNotifications((prev) =>
                    prev.map((notification) => ({
                      ...notification,
                      read: true,
                    }))
                  );
                
                  activities.forEach((activity) => {
                    markActivityAsRead(activity.id);
                  });
                }}
              >
                Mark All Read
              </button>

              <button
                className="clear-btn"
                onClick={
                  clearActivities
                }
              >
                Clear Activity
              </button>

            </div>
          
          </div>
 

          <div className="notif-list">

            {notifications.length === 0 ? (


                <EmptyState
                title="No activity yet"
                description="Activity will appear here as you use the system."
              />
            

            ) : (

              notifications
                .slice(0, 10)
                .map(
                  (notification) => (

                    <div
                      key={
                        notification.id
                      }
                      className={`
                        notif-item
                        ${notification.priority}
                        ${
                          (
                            smartNotifications.some(
                              (item) =>
                                item.id === notification.id && item.read
                            ) ||
                            activities.some(
                              (activity) =>
                                activity.id === notification.id && activity.read
                            )
                          )
                            ? "read"
                            : ""
                        }
                      `}
                      onClick={() =>
                        markAsRead(
                          notification.id
                        )
                      }
                    >

                      <div className="notif-icon">

                        {
                          iconMap[
                            notification.priority
                          ]
                        }

                      </div>

                      <div>

                      <div className="notif-item-heading">
                          <strong>
                            {notification.title}
                          </strong>

                          {(
                            smartNotifications.some(
                              (item) =>
                                item.id === notification.id && item.read
                            ) ||
                            activities.some(
                              (activity) =>
                                activity.id === notification.id && activity.read
                            )
                          ) ? (
                            <span className="notif-read-label">
                              <FiCheckCircle />
                              Read
                            </span>
                          ) : (
                            <span className="notif-unread-dot" />
                          )}
                        </div>

                        <p>

                          {
                            notification.message
                          }

                        </p>

                        <span>

                          {new Date(
                            notification.createdAt
                          ).toLocaleString()}

                        </span>

                      </div>

                    </div>

                  )
                )

            )}

          </div>

        </div>
      )}

    </div>
  );
}





  //  const unreadCount =
  //  smartNotifications.filter(
  //    (notification) => !notification.read
  //  ).length +
  //  activityNotifications.filter(
  //    (activity) => !readActivityIds.includes(activity.id)
  //  ).length;