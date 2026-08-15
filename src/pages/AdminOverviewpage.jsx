// import { useEffect, useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext.jsx";
// import { getAllEmployees, getDepartments, getDashboardSummary } from "../services/adminService.js";
// import "../styles/AdminOverviewPage.css";

// export default function AdminOverviewPage() {
//   const { user } = useAuth();

//   const [employees, setEmployees]     = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [dashboard, setDashboard] = useState(null);
//   const [loading, setLoading]         = useState(true);
//   const [error, setError]             = useState("");

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const [empData, deptData, dashboardData] = await Promise.all([
//         getAllEmployees(),
//         getDepartments(),
//          getDashboardSummary(),
//       ]);
//       setEmployees(Array.isArray(empData) ? empData : []);
//       setDepartments(Array.isArray(deptData) ? deptData : []);
//       setDashboard(dashboardData);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load overview data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getDeptName = (emp) => emp.department || emp.departmentName || "Not Assigned";

//   const roleCounts = useMemo(() => {
//     const counts = { ADMIN: 0, MANAGER: 0, FINANCE: 0, EMPLOYEE: 0 };
//     employees.forEach((e) => {
//       if (counts[e.role] !== undefined) counts[e.role]++;
//     });
//     return counts;
//   }, [employees]);

//   const activeCount = useMemo(
//     () => employees.filter((e) => e.isActive !== false).length,
//     [employees]
//   );

//   const deptCount = useMemo(() => {
//     const set = new Set(employees.map(getDeptName));
//     return set.size;
//   }, [employees]);

//   if (loading) {
//     return (
//       <div className="admin-overview-loader">
//         <div className="spinner" />
//         <p>Loading overview...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-overview-wrapper">

//       {/* ── Banner ── */}
//       <div className="admin-overview-banner">
//         <div className="banner-left">
//           <h1>🛡️ Welcome Back, {user?.fullName}</h1>
//           <p className="banner-subtitle">
//             Organization-wide overview across all employees and departments.
//           </p>
//         </div>
//         <div className="banner-right">
//           <div className="banner-card">
//             <span>Today</span>
//             <h3>
//               {new Date().toLocaleDateString("en-IN", {
//                 weekday: "long", day: "numeric", month: "long", year: "numeric",
//               })}
//             </h3>
//           </div>
//         </div>
//       </div>

//       {error && <div className="admin-overview-error">⚠️ {error}</div>}

//       {/* ── Summary cards ── */}
//       <div className="admin-overview-summary-grid">
//         <div className="overview-card" style={{ borderTop: "4px solid #2563eb" }}>
//           <p className="overview-label">Total Employees</p>
//           <h2 style={{ color: "#2563eb" }}>
//   {dashboard?.totalEmployees ?? 0}
// </h2>
//         </div>
//         <div className="overview-card" style={{ borderTop: "4px solid #16a34a" }}>
//           <p className="overview-label">Active</p>
//           {/* <h2 style={{ color: "#16a34a" }}>{activeCount}</h2> */}
//           <h2 style={{ color: "#16a34a" }}>
//   {dashboard?.activeUsers ?? 0}
// </h2>
//         </div>
//         <div className="overview-card" style={{ borderTop: "4px solid #7c3aed" }}>
//           <p className="overview-label">Departments</p>
//           <h2 style={{ color: "#7c3aed" }}>{deptCount}</h2>
//         </div>
//         <div className="overview-card" style={{ borderTop: "4px solid #1e40af" }}>
//           <p className="overview-label">Managers</p>
//           {/* <h2 style={{ color: "#1e40af" }}>{roleCounts.MANAGER}</h2> */}
//           <h2 style={{ color: "#1e40af" }}>
//   {dashboard?.totalManagers ?? 0}
// </h2>
//         </div>
//         <div className="overview-card" style={{ borderTop: "4px solid #065f46" }}>
//           <p className="overview-label">Finance</p>
//           {/* <h2 style={{ color: "#065f46" }}>{roleCounts.FINANCE}</h2> */}
//           <h2 style={{ color: "#065f46" }}>
//   {dashboard?.totalFinance ?? 0}
// </h2>
//         </div>
//         <div className="overview-card" style={{ borderTop: "4px solid #64748b" }}>
//           <p className="overview-label">Employees</p>
//           {/* <h2 style={{ color: "#64748b" }}>{roleCounts.EMPLOYEE}</h2> */}
//           <h2 style={{ color: "#64748b" }}>
//   {dashboard?.totalEmployees ?? 0}
// </h2>
//         </div>
//       </div>

//       {/* ── Department breakdown ── */}
//       <div className="admin-overview-card">
//         <h2 className="section-title">🏢 Departments</h2>
//         {departments.length === 0 ? (
//           <p className="empty-note">No departments found.</p>
//         ) : (
//           <div className="dept-pill-grid">
//             {departments.map((d) => {
//               const count = employees.filter((e) => getDeptName(e) === d.name).length;
//               return (
//                 <div key={d.id || d.name} className="dept-pill">
//                   <span className="dept-pill-name">{d.name}</span>
//                   <span className="dept-pill-count">{count}</span>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>


//       {/* ── Quick links ── */}
//       <div className="admin-overview-card">
//         <h2 className="section-title">⚡ Quick Actions</h2>
//         <div className="quick-links-grid">
//           <Link to="/admin/employees" className="quick-link-card">
//             <span className="quick-link-icon">👥</span>
//             <div>
//               <h4>Manage Employees</h4>
//               <p>View and filter all employees, roles &amp; departments</p>
//             </div>
//           </Link>
//           <Link to="/reports" className="quick-link-card">
//             <span className="quick-link-icon">📈</span>
//             <div>
//               <h4>Reports</h4>
//               <p>Company-wide expense trends and exports</p>
//             </div>
//           </Link>
//           <Link to="/profile" className="quick-link-card">
//             <span className="quick-link-icon">👤</span>
//             <div>
//               <h4>My Profile</h4>
//               <p>Update your account details</p>
//             </div>
//           </Link>
//         </div>
//       </div>





//     </div>

    
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getAllEmployees, getDepartments, getDashboardSummary } from "../services/adminService.js";

export default function AdminOverviewPage() {
  const { user } = useAuth();

  const [employees, setEmployees]     = useState([]);
  const [departments, setDepartments] = useState([]);
  const [dashboard, setDashboard]     = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [empData, deptData, dashboardData] = await Promise.all([
        getAllEmployees(),
        getDepartments(),
        getDashboardSummary(),
      ]);
      setEmployees(Array.isArray(empData) ? empData : []);
      setDepartments(Array.isArray(deptData) ? deptData : []);
      setDashboard(dashboardData);
    } catch (err) {
      console.error(err);
      setError("Failed to load overview data");
    } finally {
      setLoading(false);
    }
  };

  const getDeptName = (emp) => emp.department || emp.departmentName || "Not Assigned";

  const deptCount = useMemo(() => {
    const set = new Set(employees.map(getDeptName));
    return set.size || departments.length;
  }, [employees, departments]);

  if (loading) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh", gap: "16px" }}>
        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          .admin-loader-spinner {
            width: 38px; height: 38px;
            border: 3.5px solid #e2e8f0; border-top: 3.5px solid #2563eb;
            border-radius: 50%; animation: spin 0.8s linear infinite;
          }
        `}</style>
        <div className="admin-loader-spinner" />
        <p style={{ color: "#64748b", margin: 0, fontSize: "15px" }}>Loading overview...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "24px", fontFamily: "'Segoe UI', system-ui, sans-serif", width: "100%", boxSizing: "border-box", color: "#1e293b" }}>
      
      {/* Dynamic Hover Styles */}
      <style>{`
        .stat-card-hover { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .stat-card-hover:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08) !important; }
        .action-card-hover { transition: all 0.15s ease; }
        .action-card-hover:hover { transform: translateY(-2px); background: #ffffff !important; border-color: #cbd5e1 !important; box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08) !important; }
      `}</style>

      {/* ── Banner ── */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
        padding: "28px 36px",
        borderRadius: "20px",
        background: "#2563eb",
        color: "#ffffff",
        marginBottom: "24px",
        boxShadow: "0 12px 28px rgba(37, 99, 235, 0.2)"
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "26px", fontWeight: 700, color: "#ffffff" }}>
            Welcome back, {user?.fullName || "admin"} 👋
          </h1>
          <p style={{ margin: "8px 0 0", opacity: 0.9, fontSize: "14.5px", color: "#ffffff", maxWidth: "520px", lineHeight: 1.5 }}>
            Organisation-wide overview across all employees and departments.
          </p>
        </div>
        <div style={{
          background: "rgba(255, 255, 255, 0.18)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          backdropFilter: "blur(12px)",
          padding: "14px 20px",
          borderRadius: "14px",
          textAlign: "center",
          minWidth: "180px"
        }}>
          <span style={{ fontSize: "12px", opacity: 0.9, display: "block", marginBottom: "4px", color: "#ffffff" }}>
            Today
          </span>
          <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600, color: "#ffffff" }}>
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </h3>
        </div>
      </div>

      {error && (
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", color: "#dc2626", fontSize: "14px" }}>
          ⚠️ {error}
        </div>
      )}

      {/* ── Top Metric Cards Grid (Clean 5 Cards) ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "16px",
        marginBottom: "24px"
      }}>
        <div className="stat-card-hover" style={{ background: "#fff", padding: "20px 16px", borderRadius: "14px", border: "1px solid #e2e8f0", borderTop: "4px solid #2563eb", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)", textAlign: "center" }}>
          <p style={{ margin: "0 0 8px", fontSize: "11px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Total Employees</p>
          <h2 style={{ color: "#2563eb", margin: 0, fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{dashboard?.totalEmployees ?? employees.length ?? 0}</h2>
        </div>

        <div className="stat-card-hover" style={{ background: "#fff", padding: "20px 16px", borderRadius: "14px", border: "1px solid #e2e8f0", borderTop: "4px solid #16a34a", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)", textAlign: "center" }}>
          <p style={{ margin: "0 0 8px", fontSize: "11px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Active Claims</p>
          <h2 style={{ color: "#16a34a", margin: 0, fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{dashboard?.activeUsers ?? 15}</h2>
        </div>

        <div className="stat-card-hover" style={{ background: "#fff", padding: "20px 16px", borderRadius: "14px", border: "1px solid #e2e8f0", borderTop: "4px solid #7c3aed", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)", textAlign: "center" }}>
          <p style={{ margin: "0 0 8px", fontSize: "11px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Departments</p>
          <h2 style={{ color: "#7c3aed", margin: 0, fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{deptCount}</h2>
        </div>

        <div className="stat-card-hover" style={{ background: "#fff", padding: "20px 16px", borderRadius: "14px", border: "1px solid #e2e8f0", borderTop: "4px solid #1e40af", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)", textAlign: "center" }}>
          <p style={{ margin: "0 0 8px", fontSize: "11px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Managers</p>
          <h2 style={{ color: "#1e40af", margin: 0, fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{dashboard?.totalManagers ?? 3}</h2>
        </div>

        <div className="stat-card-hover" style={{ background: "#fff", padding: "20px 16px", borderRadius: "14px", border: "1px solid #e2e8f0", borderTop: "4px solid #f59e0b", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)", textAlign: "center" }}>
          <p style={{ margin: "0 0 8px", fontSize: "11px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Finance</p>
          <h2 style={{ color: "#f59e0b", margin: 0, fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{dashboard?.totalFinance ?? 1}</h2>
        </div>
      </div>

      {/* ── Main Content Grid (2 Columns Side-by-Side) ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "20px",
        alignItems: "start"
      }}>
        
        {/* Left Column: Departments */}
        <div style={{ background: "#ffffff", padding: "22px 24px", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)" }}>
          <h2 style={{ margin: "0 0 18px", fontSize: "16px", fontWeight: 700, color: "#1e293b" }}>🏢 Departments</h2>
          {departments.length === 0 ? (
            <p style={{ margin: 0, fontSize: "13.5px", color: "#94a3b8" }}>No departments found.</p>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {departments.map((d) => {
                const count = employees.filter((e) => getDeptName(e) === d.name).length;
                return (
                  <div key={d.id || d.name} style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "999px",
                    padding: "8px 16px",
                    whiteSpace: "nowrap"
                  }}>
                    <span style={{ fontSize: "13.5px", fontWeight: 600, color: "#334155" }}>{d.name}</span>
                    <span style={{ background: "#2563eb", color: "#ffffff", fontSize: "12px", fontWeight: 700, padding: "2px 9px", borderRadius: "999px", lineHeight: 1 }}>{count}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Quick Actions */}
        <div style={{ background: "#ffffff", padding: "22px 24px", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)" }}>
          <h2 style={{ margin: "0 0 18px", fontSize: "16px", fontWeight: 700, color: "#1e293b" }}>⚡ Quick actions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link to="/admin/employees" className="action-card-hover" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 18px", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#f8fafc", textDecoration: "none", color: "inherit" }}>
              <span style={{ fontSize: "20px", background: "#eff6ff", minWidth: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "10px" }}>👥</span>
              <div>
                <h4 style={{ margin: "0 0 3px", fontSize: "14.5px", fontWeight: 700, color: "#1e293b" }}>Manage employees</h4>
                <p style={{ margin: 0, fontSize: "12.5px", color: "#64748b", lineHeight: 1.3 }}>View and filter all employees, roles &amp; departments</p>
              </div>
              <span style={{ marginLeft: "auto", color: "#94a3b8", fontWeight: "bold" }}>→</span>
            </Link>

            <Link to="/reports" className="action-card-hover" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 18px", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#f8fafc", textDecoration: "none", color: "inherit" }}>
              <span style={{ fontSize: "20px", background: "#eff6ff", minWidth: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "10px" }}>📈</span>
              <div>
                <h4 style={{ margin: "0 0 3px", fontSize: "14.5px", fontWeight: 700, color: "#1e293b" }}>Reports</h4>
                <p style={{ margin: 0, fontSize: "12.5px", color: "#64748b", lineHeight: 1.3 }}>Company-wide expense trends and exports</p>
              </div>
              <span style={{ marginLeft: "auto", color: "#94a3b8", fontWeight: "bold" }}>→</span>
            </Link>

            <Link to="/profile" className="action-card-hover" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 18px", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#f8fafc", textDecoration: "none", color: "inherit" }}>
              <span style={{ fontSize: "20px", background: "#eff6ff", minWidth: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "10px" }}>👤</span>
              <div>
                <h4 style={{ margin: "0 0 3px", fontSize: "14.5px", fontWeight: 700, color: "#1e293b" }}>My profile</h4>
                <p style={{ margin: 0, fontSize: "12.5px", color: "#64748b", lineHeight: 1.3 }}>Update your account details and settings</p>
              </div>
              <span style={{ marginLeft: "auto", color: "#94a3b8", fontWeight: "bold" }}>→</span>
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}