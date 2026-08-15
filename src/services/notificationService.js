import api from "../api/axiosConfig";

/* ============================================
   Notification Service
============================================ */

// Get all notifications
export const getNotifications = async () => {
  try {
    const response = await api.get("/notifications");
    return response.data;
  } catch (err) {
    console.warn("Notifications endpoint unavailable:", err.message);
    return []; // Return fallback empty list
  }
};

// Get unread notification count
export const getUnreadCount = async () => {
  const { data } = await api.get("/notifications/unread-count");
  return data.count;
};

// Mark a single notification as read
export const markAsRead = async (id) => {
  const { data } = await api.patch(`/notifications/${id}/read`);
  return data;
};

// Mark all notifications as read
export const markAllAsRead = async () => {
  const { data } = await api.patch("/notifications/read-all");
  return data;
};

// Delete a single notification
export const deleteNotification = async (id) => {
  const { data } = await api.delete(`/notifications/${id}`);
  return data;
};

// Delete all notifications
export const deleteAllNotifications = async () => {
  const { data } = await api.delete("/notifications");
  return data;
};

// Refresh notification data
export const refreshNotifications = async () => {
  const [notifications, unreadCount] = await Promise.all([
    getNotifications(),
    getUnreadCount()
  ]);

  return {
    notifications,
    unreadCount
  };
};