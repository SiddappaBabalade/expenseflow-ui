import { useEffect, useMemo, useState } from "react";
import { getAllEmployees, getDepartments } from "../services/employeeService.js";
import "../styles/AdminDashboardPage.css";

const ROLE_STYLE = {
  ADMIN:   { bg: "#fef3c7", color: "#92400e" },
  MANAGER: { bg: "#dbeafe", color: "#1e40af" },
  FINANCE: { bg: "#d1fae5", color: "#065f46" },
  EMPLOYEE:{ bg: "#f3f4f6", color: "#374151" },
};

export default function AdminDashboardPage() {
  const [employees, setEmployees]     = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState("");

  const [search, setSearch]           = useState("");
  const [roleFilter, setRoleFilter]   = useState("ALL");
  const [deptFilter, setDeptFilter]   = useState("ALL");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [empData, deptData] = await Promise.all([
        getAllEmployees(),
        getDepartments(),
      ]);
      console.log("EMPLOYEES DATA:", empData); // remove once shape is confirmed
      setEmployees(Array.isArray(empData) ? empData : []);
      setDepartments(Array.isArray(deptData) ? deptData : []);
    } catch (err) {
      console.error(err);
      setError(
        "Failed to load employees. If this is a 404, the /employee/all endpoint " +
        "doesn't exist yet on your backend — check the console for details."
      );
    } finally {
      setLoading(false);
    }
  };

  const getDeptName = (emp) =>
    emp.department || emp.departmentName || "Not Assigned";

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesSearch =
        !search ||
        emp.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        emp.email?.toLowerCase().includes(search.toLowerCase());

      const matchesRole = roleFilter === "ALL" || emp.role === roleFilter;
      const matchesDept = deptFilter === "ALL" || getDeptName(emp) === deptFilter;

      return matchesSearch && matchesRole && matchesDept;
    });
  }, [employees, search, roleFilter, deptFilter]);

  // // ── Summary counts ──
  // const roleCounts = useMemo(() => {
  //   const counts = { ADMIN: 0, MANAGER: 0, FINANCE: 0, EMPLOYEE: 0 };
  //   employees.forEach((e) => {
  //     if (counts[e.role] !== undefined) counts[e.role]++;
  //   });
  //   return counts;
  // }, [employees]);

  // const deptCount = useMemo(() => {
  //   const set = new Set(employees.map(getDeptName));
  //   return set.size;
  // }, [employees]);

  // if (loading) {
  //   return (
  //     <div className="admin-dash-loader">
  //       <div className="spinner" />
  //       <p>Loading employee data...</p>
  //     </div>
  //   );
  // }

  // return (
  //   <div className="admin-dash-wrapper">

  //     <div className="admin-dash-header">
  //       <h1>🛡️ Admin Dashboard</h1>
  //       <p>Manage and review all employees across your organization.</p>
  //     </div>

  //     {error && <div className="admin-dash-error">⚠️ {error}</div>}

  //     {/* ── Summary cards ── */}
  //     <div className="admin-dash-summary-grid">
  //       <div className="admin-summary-card" style={{ borderTop: "4px solid #2563eb" }}>
  //         <p className="admin-summary-label">Total Employees</p>
  //         <h2 style={{ color: "#2563eb" }}>{employees.length}</h2>
  //       </div>
  //       <div className="admin-summary-card" style={{ borderTop: "4px solid #92400e" }}>
  //         <p className="admin-summary-label">Admins</p>
  //         <h2 style={{ color: "#92400e" }}>{roleCounts.ADMIN}</h2>
  //       </div>
  //       <div className="admin-summary-card" style={{ borderTop: "4px solid #1e40af" }}>
  //         <p className="admin-summary-label">Managers</p>
  //         <h2 style={{ color: "#1e40af" }}>{roleCounts.MANAGER}</h2>
  //       </div>
  //       <div className="admin-summary-card" style={{ borderTop: "4px solid #065f46" }}>
  //         <p className="admin-summary-label">Finance</p>
  //         <h2 style={{ color: "#065f46" }}>{roleCounts.FINANCE}</h2>
  //       </div>
  //       <div className="admin-summary-card" style={{ borderTop: "4px solid #64748b" }}>
  //         <p className="admin-summary-label">Employees</p>
  //         <h2 style={{ color: "#64748b" }}>{roleCounts.EMPLOYEE}</h2>
  //       </div>
  //       <div className="admin-summary-card" style={{ borderTop: "4px solid #7c3aed" }}>
  //         <p className="admin-summary-label">Departments</p>
  //         <h2 style={{ color: "#7c3aed" }}>{deptCount}</h2>
  //       </div>
  //     </div>

      {/* ── Filters ── */}
      <div className="admin-dash-filter-bar">
        <input
          type="text"
          className="admin-search-input"
          placeholder="🔍 Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="ALL">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="MANAGER">Manager</option>
          <option value="FINANCE">Finance</option>
          <option value="EMPLOYEE">Employee</option>
        </select>

        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
          <option value="ALL">All Departments</option>
          {departments.map((d) => (
            <option key={d.id || d.name} value={d.name}>{d.name}</option>
          ))}
        </select>

        <span className="admin-filter-count">
          {filteredEmployees.length} of {employees.length}
        </span>
      </div>

      {/* ── Employee table ── */}
      <div className="admin-dash-table-card">
        {filteredEmployees.length === 0 ? (
          <div className="admin-dash-empty">
            <div className="empty-icon">👥</div>
            <p>No employees found</p>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="admin-dash-table-wrapper">
            <table className="admin-dash-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => {
                  const roleStyle = ROLE_STYLE[emp.role] || ROLE_STYLE.EMPLOYEE;
                  return (
                    <tr key={emp.id || emp.email}>
                      <td className="admin-emp-name">{emp.fullName || "—"}</td>
                      <td className="admin-emp-email">{emp.email}</td>
                      <td>
                        <span
                          className="admin-role-badge"
                          style={{ background: roleStyle.bg, color: roleStyle.color }}
                        >
                          {emp.role}
                        </span>
                      </td>
                      <td>{getDeptName(emp)}</td>
                      <td>
                        {emp.isActive === false ? (
                          <span className="admin-status-badge inactive">❌ Inactive</span>
                        ) : (
                          <span className="admin-status-badge active">✅ Active</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}