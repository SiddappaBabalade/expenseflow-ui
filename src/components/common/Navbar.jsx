import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import "../../styles/Navbar.css";

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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

        <div className="user-info">
          <div className="user-avatar">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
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