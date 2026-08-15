// import { useEffect, useState } from "react";
// import {
//   getNotifications,
//   markAsRead,
//   markAllAsRead,
//   deleteNotification,
//   deleteAllNotifications
// } from "../services/notificationService";
// import { Trash2, Search } from "lucide-react";
// import "../styles/NotificationPage.css";

// export default function NotificationPage() {

//   const [notifications, setNotifications] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("ALL");

//   useEffect(() => {
//     loadNotifications();
//   }, []);

//   const loadNotifications = async () => {
//     try {
//       const data = await getNotifications();
//       setNotifications(data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleRead = async (id) => {
//     try {
//       await markAsRead(id);
//       loadNotifications();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleReadAll = async () => {
//     try {
//       await markAllAsRead();
//       loadNotifications();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await deleteNotification(id);
//       loadNotifications();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleDeleteAll = async () => {
//     try {
//       await deleteAllNotifications();
//       loadNotifications();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const filteredNotifications = notifications.filter((notification) => {

//     const matchesSearch =
//       notification.title.toLowerCase().includes(search.toLowerCase()) ||
//       notification.message.toLowerCase().includes(search.toLowerCase());

//     if (filter === "READ")
//       return matchesSearch && notification.isRead;

//     if (filter === "UNREAD")
//       return matchesSearch && !notification.isRead;

//     return matchesSearch;
//   });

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

//     <div className="notification-page">

//       <div className="notification-page-header">

//         <h2>🔔 Notifications</h2>

//         <div className="notification-actions">

//           <button
//             className="read-all-btn"
//             onClick={handleReadAll}
//           >
//             Mark All Read
//           </button>

//           <button
//             className="delete-all-btn"
//             onClick={handleDeleteAll}
//           >
//             Delete All
//           </button>

//         </div>

//       </div>

//       <div className="notification-toolbar">

//         <div className="search-box">

//           <Search size={18} />

//           <input
//             type="text"
//             placeholder="Search notifications..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//         </div>

//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//         >
//           <option value="ALL">All</option>
//           <option value="READ">Read</option>
//           <option value="UNREAD">Unread</option>
//         </select>

//       </div>

//       {filteredNotifications.length === 0 ? (

//         <div className="notification-empty">
//           No notifications found.
//         </div>

//       ) : (

//         filteredNotifications.map((notification) => (

//           <div
//             key={notification.id}
//             className={
//               notification.isRead
//                 ? "notification-card read"
//                 : "notification-card unread"
//             }
//           >

//             <div className="notification-card-left">

//               <div className="notification-circle">
//                 {getIcon(notification.type)}
//               </div>

//               <div className="notification-details">

//                 <h3>{notification.title}</h3>

//                 <p>{notification.message}</p>

//                 <small>
//                   {new Date(notification.createdAt).toLocaleString()}
//                 </small>

//               </div>

//             </div>

//             <div className="notification-card-actions">

//               {!notification.isRead && (

//                 <button
//                   className="mark-btn"
//                   onClick={() => handleRead(notification.id)}
//                 >
//                   Mark Read
//                 </button>

//               )}

//               <Trash2
//                 size={18}
//                 className="delete-btn"
//                 onClick={() => handleDelete(notification.id)}
//               />

//             </div>

//           </div>

//         ))

//       )}

//     </div>

//   );
// }
import { useEffect, useState } from "react";
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications
} from "../services/notificationService";
import { Trash2, Search } from "lucide-react";
import "../styles/NotificationPage.css";

export default function NotificationPage() {

  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  };

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReadAll = async () => {
    try {
      await markAllAsRead();
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotification(id);
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAll = async () => {
    try {
      await deleteAllNotifications();
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredNotifications = notifications.filter((notification) => {
    const titleMatch = notification.title?.toLowerCase().includes(search.toLowerCase()) || false;
    const messageMatch = notification.message?.toLowerCase().includes(search.toLowerCase()) || false;
    const reasonMatch = notification.rejectionReason?.toLowerCase().includes(search.toLowerCase()) || false;

    const matchesSearch = titleMatch || messageMatch || reasonMatch;

    if (filter === "READ") return matchesSearch && notification.isRead;
    if (filter === "UNREAD") return matchesSearch && !notification.isRead;

    return matchesSearch;
  });

  const getIcon = (type) => {
    switch (type) {
      case "SUCCESS":
        return "✅";
      case "WARNING":
        return "⚠️";
      case "ERROR":
      case "DANGER":
        return "❌";
      case "INFO":
        return "ℹ️";
      default:
        return "🔔";
    }
  };

  return (
    <div className="notification-page">

      <div className="notification-page-header">
        <h2>🔔 Notifications</h2>

        <div className="notification-actions">
          <button className="read-all-btn" onClick={handleReadAll}>
            Mark All Read
          </button>
          <button className="delete-all-btn" onClick={handleDeleteAll}>
            Delete All
          </button>
        </div>
      </div>

      <div className="notification-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search notifications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="ALL">All</option>
          <option value="READ">Read</option>
          <option value="UNREAD">Unread</option>
        </select>
      </div>

      {filteredNotifications.length === 0 ? (
        <div className="notification-empty">No notifications found.</div>
      ) : (
        filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            className={
              notification.isRead
                ? "notification-card read"
                : "notification-card unread"
            }
          >
            <div className="notification-card-left">
              <div className="notification-circle">
                {getIcon(notification.type)}
              </div>

              <div className="notification-details">
                <h3>{notification.title}</h3>

                {/* Main Notification Body */}
                <p>{notification.message}</p>

                {/* Explicit Rejection Reason Badge (If passed as separate field) */}
                {notification.rejectionReason && (
                  <div className="rejection-reason-badge" style={{
                    marginTop: "6px",
                    padding: "6px 12px",
                    backgroundColor: "#fef2f2",
                    border: "1px solid #fecaca",
                    borderRadius: "6px",
                    color: "#991b1b",
                    fontSize: "12.5px",
                    fontWeight: "500"
                  }}>
                    <strong>Reason:</strong> {notification.rejectionReason}
                  </div>
                )}

                <small style={{ marginTop: "6px", display: "block" }}>
                  {new Date(notification.createdAt).toLocaleString()}
                </small>
              </div>
            </div>

            <div className="notification-card-actions">
              {!notification.isRead && (
                <button
                  className="mark-btn"
                  onClick={() => handleRead(notification.id)}
                >
                  Mark Read
                </button>
              )}

              <Trash2
                size={18}
                className="delete-btn"
                onClick={() => handleDelete(notification.id)}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
}