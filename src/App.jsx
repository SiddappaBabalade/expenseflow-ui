      // import { useState } from "react";
      // import { useAuth } from "./context/AuthContext.jsx";
      // import AppRoutes from "./routes/AppRoutes.jsx";
      // import Navbar from "./components/common/Navbar.jsx";
      // import Sidebar from "./components/common/Sidebar.jsx";
      // import Loader from "./components/common/Loader.jsx";

      // export default function App() {
      //   const { user, loading } = useAuth();
      //   const [sidebarOpen, setSidebarOpen] = useState(true);

      //   if (loading) return <Loader message="Starting ExpenseFlow AI..." />;

      //   return (
      //     <div style={{
      //       display: "flex",
      //       width: "100vw",
      //       minHeight: "100vh",
      //       background: "#f8fafc",
      //       overflow: "hidden"
      //     }}>

      //       {/* Sidebar */}
      //       {user && <Sidebar isOpen={sidebarOpen} />}

      //       {/* Right side */}
      //       <div style={{
      //         flex: 1,
      //         display: "flex",
      //         flexDirection: "column",
      //         minWidth: 0,
      //         width: "100%"
      //       }}>

      //         {/* Navbar */}
      //         {user && (
      //           <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      //         )}

      //         {/* Page content */}
      //         <main style={{
      //           flex: 1,
      //           padding: user ? "24px 32px" : "0",
      //           overflowY: "auto",
      //           width: "100%"
      //         }}>
      //           <AppRoutes />
      //         </main>

      //       </div>
      //     </div>
      //   );
      // }
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import Navbar from "./components/common/Navbar.jsx";
import Sidebar from "./components/common/Sidebar.jsx";
import Loader from "./components/common/Loader.jsx";
import AIAssistant from "./components/common/AIAssistant.jsx";

export default function App() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) return <Loader message="Starting ExpenseFlow AI..." />;

  // Hide AI on auth pages
  const hideAI =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        background:"var(--bg)",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      {user && <Sidebar isOpen={sidebarOpen} />}

      {/* Right Side */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          minHeight: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {/* Navbar */}
        {user && (
          <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        )}

        {/* Page Content */}
        <main
          style={{
            flex: 1,
            padding: user ? "24px 28px" : "0",
            overflowY: "auto",
            overflowX: "hidden",
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
          }}
        >
          <AppRoutes />
        </main>
      </div>

      {/* AI Assistant - Only after login and not on Login/Register pages */}
      {user && !hideAI && <AIAssistant />}
    </div>
  );
}