// import { useAuth } from "../../context/AuthContext.jsx";
// import { useNavigate } from "react-router-dom";
// import NotificationBell from "../NotificationBell";
// import "../../styles/Navbar.css";

// export default function Navbar({ onMenuClick }) {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const getRoleBadge = (role) => {
//     switch (role) {
//       case "ADMIN":   return { bg: "#fef3c7", color: "#92400e" };
//       case "MANAGER": return { bg: "#dbeafe", color: "#1e40af" };
//       case "FINANCE": return { bg: "#d1fae5", color: "#065f46" };
//       default:        return { bg: "#f3f4f6", color: "#374151" };
//     }
//   };

//   const badge = getRoleBadge(user?.role);

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <button className="navbar-menu-btn" onClick={onMenuClick}>
//           ☰
//         </button>
//         <span className="navbar-title">💼 ExpenseFlow AI</span>
//       </div>

//       <div className="navbar-right">
//         <span
//           className="role-badge"
//           style={{ background: badge.bg, color: badge.color }}
//         >
//           {user?.role}
//         </span>
//         {/* Notification Bell */}
//   <NotificationBell />

//         <div className="user-info">
//           <div className="user-avatar">
//             {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
//           </div>
//           <div className="user-details">
//             <p className="user-name">{user?.fullName}</p>
//             <p className="user-email">{user?.email}</p>
//           </div>
//         </div>

//         <button className="logout-btn" onClick={handleLogout}>
//           🚪 Logout
//         </button>
//       </div>
//     </nav>
//   );
// }



import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import NotificationBell from "../NotificationBell";
import { getProfile } from "../../services/employeeService.js";
import { useTheme } from "../../context/ThemeContext";
import "../../styles/Navbar.css";

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  // The logged-in user from AuthContext may not carry the latest
  // profile photo (e.g. set at login, before a photo was ever uploaded),
  // so fetch the profile once here — same call the Profile page uses —
  // just to get profilePhoto for the top-bar avatar.
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    let isMounted = true;

    getProfile()
      .then((profile) => {
        if (isMounted) setPhoto(profile?.profilePhoto || null);
      })
      .catch((err) => console.error("Failed to load profile photo", err));

    return () => { isMounted = false; };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case "ADMIN":   return { bg: "#fef3c7", color: "#92400e" };
      case "MANAGER": return { bg: "#dbeafe", color: "#1e40af" };
      case "FINANCE": return { bg: "#d1fae5", color: "#065f46" };
      default:        return { bg: "#f3f4f6", color: "#374151" };
    }
  };

  const badge = getRoleBadge(user?.role);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="navbar-menu-btn" onClick={onMenuClick}>
          ☰
        </button>
        <span className="navbar-title">💼 ExpenseFlow AI</span>
      </div>

      <div className="navbar-right">
        <span
          className="role-badge"
          style={{ background: badge.bg, color: badge.color }}
        >
          {user?.role}
        </span>

<button
  onClick={toggleTheme}
  style={{
    border:"none",
    background:"transparent",
    cursor:"pointer",
    fontSize:"20px",
    marginRight:"12px"
  }}
>
  {theme==="light" ? "🌙" : "☀️"}
</button>


        {/* Notification Bell */}
        <NotificationBell />

        <div className="user-info">
          {photo ? (
            <img
              src={`http://localhost:8080${photo}`}
              alt="Profile"
              className="user-avatar"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="user-avatar">
              {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}
          <div className="user-details">
            <p className="user-name">{user?.fullName}</p>
            <p className="user-email">{user?.email}</p>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </nav>
  );
}