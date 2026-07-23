import { useState } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import Navbar from "./components/common/Navbar.jsx";
import Sidebar from "./components/common/Sidebar.jsx";
import Loader from "./components/common/Loader.jsx";

export default function App() {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) return <Loader message="Starting ExpenseFlow AI..." />;

  return (
    <div style={{
      display: "flex",
      width: "100vw",
      minHeight: "100vh",
      background: "#f8fafc",
      overflow: "hidden"
    }}>

      {/* Sidebar */}
      {user && <Sidebar isOpen={sidebarOpen} />}

      {/* Right side */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        width: "100%"
      }}>

        {/* Navbar */}
        {user && (
          <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        )}

        {/* Page content */}
        <main style={{
          flex: 1,
          padding: user ? "24px 32px" : "0",
          overflowY: "auto",
          width: "100%"
        }}>
          <AppRoutes />
        </main>

      </div>
    </div>
  );
}