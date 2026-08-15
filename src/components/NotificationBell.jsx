// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Bell, Trash2 } from "lucide-react";
// import "../styles/Notification.css";

// import {
//   getNotifications,
//   getUnreadCount,
//   markAsRead,
//   markAllAsRead,
//   deleteNotification,
//   deleteAllNotifications
// } from "../services/notificationService";

// export default function NotificationBell() {

//   const [notifications, setNotifications] = useState([]);
//   const [count, setCount] = useState(0);
//   const [open, setOpen] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadData();

//     const interval = setInterval(() => {
//       loadData();
//     }, 30000);

//     return () => clearInterval(interval);

//   }, []);

//   const loadData = async () => {

//     try {

//       const [notificationData, unreadCount] = await Promise.all([
//         getNotifications(),
//         getUnreadCount()
//       ]);

//       setNotifications(notificationData);
//       setCount(unreadCount);

//     } catch (err) {
//       console.error(err);
//     }

//   };

//   // Mark single notification as read
//   const handleNotificationClick = async (notification) => {

//     try {

//       if (!notification.isRead) {
//         await markAsRead(notification.id);
//       }

//       loadData();

//     } catch (err) {
//       console.error(err);
//     }

//   };

//   // Mark all notifications as read
//   const handleMarkAllRead = async () => {

//     try {

//       await markAllAsRead();

//       loadData();

//     } catch (err) {
//       console.error(err);
//     }

//   };

//   // Delete one notification
//   const handleDelete = async (id) => {

//     try {

//       const confirmDelete = window.confirm(
//         "Delete this notification?"
//       );

//       if (!confirmDelete) return;

//       await deleteNotification(id);

//       loadData();

//     } catch (err) {
//       console.error(err);
//     }

//   };

//   // Delete all notifications
//   const handleDeleteAll = async () => {

//     try {

//       const confirmDelete = window.confirm(
//         "Delete all notifications?"
//       );

//       if (!confirmDelete) return;

//       await deleteAllNotifications();

//       loadData();

//     } catch (err) {
//       console.error(err);
//     }

//   };

//   const getIcon = (type) => {

//     switch (type) {

//       case "SUCCESS":
//         return "✅";

//       case "WARNING":
//         return "⚠️";

//       case "ERROR":
//         return "❌";

//       case "INFO":
//         return "ℹ️";

//       default:
//         return "🔔";

//     }

//   };

//   return (

//     <div className="notification-container">

//       {/* Notification Bell */}

//       <div
//         className="notification-bell"
//         onClick={() => setOpen(!open)}
//       >

//         <Bell size={23} />

//         {count > 0 && (
//           <span className="notification-count">
//             {count}
//           </span>
//         )}

//       </div>

//       {/* Notification Dropdown */}

//       {open && (

//         <div className="notification-dropdown">

//           <div className="notification-header">

//             <h3>🔔 Notifications</h3>

//             <div className="notification-header-buttons">

//               {count > 0 && (

//                 <button
//                   className="mark-all-btn"
//                   onClick={handleMarkAllRead}
//                 >
//                   Mark All Read
//                 </button>

//               )}

//               {notifications.length > 0 && (

//                 <button
//                   className="delete-all-btn"
//                   onClick={handleDeleteAll}
//                 >
//                   Delete All
//                 </button>

//               )}

//             </div>

//           </div>

//           {notifications.length === 0 ? (

//             <div className="empty-notification">
//               No Notifications
//             </div>

//           ) : (

//             notifications.map((notification) => (

//               <div
//                 key={notification.id}
//                 className={
//                   notification.isRead
//                     ? "notification-item read"
//                     : "notification-item unread"
//                 }
//               >

//                 <div
//                   className="notification-left"
//                   onClick={() =>
//                     handleNotificationClick(notification)
//                   }
//                 >

//                   <div className="notification-icon">
//                     {getIcon(notification.type)}
//                   </div>

//                   <div className="notification-content">

//                     <h4>{notification.title}</h4>

//                     <p>{notification.message}</p>

//                     <small>
//                       {new Date(
//                         notification.createdAt
//                       ).toLocaleString()}
//                     </small>

//                   </div>

//                 </div>

//                 <div className="notification-actions">

//                   {!notification.isRead && (
//                     <span className="notification-dot"></span>
//                   )}

//                   <Trash2
//                     size={18}
//                     className="delete-icon"
//                     onClick={() =>
//                       handleDelete(notification.id)
//                     }
//                   />

//                 </div>

//               </div>

//             ))

//           )}

//           <div
//             className="notification-footer"
//             onClick={() => {
//               setOpen(false);
//               navigate("/notifications");
//             }}
//           >
//             View All Notifications →
//           </div>

//         </div>

//       )}

//     </div>

//   );

// }




import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Trash2 } from "lucide-react";
import "../styles/Notification.css";

import {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications
} from "../services/notificationService";

export default function NotificationBell() {

  const [notifications, setNotifications] = useState([]);
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  // Wraps the bell + dropdown so we can detect clicks landing outside it
  const containerRef = useRef(null);

  useEffect(() => {

    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 30000);

    return () => clearInterval(interval);

  }, []);

  // Close the dropdown on any click that lands outside the bell/panel
  useEffect(() => {

    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);

  }, []);

  const loadData = async () => {

    try {

      const [notificationData, unreadCount] = await Promise.all([
        getNotifications(),
        getUnreadCount()
      ]);

      setNotifications(notificationData);
      setCount(unreadCount);

    } catch (err) {
      console.error(err);
    }

  };

  // Mark single notification as read
  const handleNotificationClick = async (notification) => {

    try {

      if (!notification.isRead) {
        await markAsRead(notification.id);
      }

      loadData();

    } catch (err) {
      console.error(err);
    }

  };

  // Mark all notifications as read
  const handleMarkAllRead = async () => {

    try {

      await markAllAsRead();

      loadData();

    } catch (err) {
      console.error(err);
    }

  };

  // Delete one notification
  const handleDelete = async (id) => {

    try {

      const confirmDelete = window.confirm(
        "Delete this notification?"
      );

      if (!confirmDelete) return;

      await deleteNotification(id);

      loadData();

    } catch (err) {
      console.error(err);
    }

  };

  // Delete all notifications
  const handleDeleteAll = async () => {

    try {

      const confirmDelete = window.confirm(
        "Delete all notifications?"
      );

      if (!confirmDelete) return;

      await deleteAllNotifications();

      loadData();

    } catch (err) {
      console.error(err);
    }

  };

  const getIcon = (type) => {

    switch (type) {

      case "SUCCESS":
        return "✅";

      case "WARNING":
        return "⚠️";

      case "ERROR":
        return "❌";

      case "INFO":
        return "ℹ️";

      default:
        return "🔔";

    }

  };

  return (

    <div className="notification-container" ref={containerRef}>

      {/* Notification Bell */}

      <div
        className="notification-bell"
        onClick={() => setOpen(!open)}
      >

        <Bell size={23} />

        {count > 0 && (
          <span className="notification-count">
            {count}
          </span>
        )}

      </div>

      {/* Notification Dropdown */}

      {open && (

        <div className="notification-dropdown">

          <div className="notification-header">

            <h3>🔔 Notifications</h3>

            <div className="notification-header-buttons">

              {count > 0 && (

                <button
                  className="mark-all-btn"
                  onClick={handleMarkAllRead}
                >
                  Mark All Read
                </button>

              )}

              {notifications.length > 0 && (

                <button
                  className="delete-all-btn"
                  onClick={handleDeleteAll}
                >
                  Delete All
                </button>

              )}

            </div>

          </div>

          {notifications.length === 0 ? (

            <div className="empty-notification">
              No Notifications
            </div>

          ) : (

            notifications.slice(0, 5).map((notification) => (

              <div
                key={notification.id}
                className={
                  notification.isRead
                    ? "notification-item read"
                    : "notification-item unread"
                }
              >

                <div
                  className="notification-left"
                  onClick={() =>
                    handleNotificationClick(notification)
                  }
                >

                  <div className="notification-icon">
                    {getIcon(notification.type)}
                  </div>

                  <div className="notification-content">

                    <h4>{notification.title}</h4>

                    <p>{notification.message}</p>

                    <small>
                      {new Date(
                        notification.createdAt
                      ).toLocaleString()}
                    </small>

                  </div>

                </div>

                <div className="notification-actions">

                  {!notification.isRead && (
                    <span className="notification-new-badge">NEW</span>
                  )}

                  <Trash2
                    size={18}
                    className="delete-icon"
                    onClick={() =>
                      handleDelete(notification.id)
                    }
                  />

                </div>

              </div>

            ))

          )}

          <div
            className="notification-footer"
            onClick={() => {
              setOpen(false);
              navigate("/notifications");
            }}
          >
            View All Notifications →
          </div>

        </div>

      )}

    </div>

  );

}