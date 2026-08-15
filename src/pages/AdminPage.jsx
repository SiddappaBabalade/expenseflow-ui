// import { useEffect, useState } from "react";
// import { getAllEmployees } from "../services/adminService";
// import "../styles/AdminPage.css";

// export default function AdminPage() {

//     const [employees, setEmployees] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         loadEmployees();
//     }, []);

//     const loadEmployees = async () => {
//         try {
//             const data = await getAllEmployees();
//             setEmployees(data);
//         } catch (err) {
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (loading) {
//         return <h2>Loading...</h2>;
//     }

//     return (
//         <div className="admin-page">

//             <h1>Employee Management</h1>

//             <table className="admin-table">

//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Employee ID</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Role</th>
//                         <th>Department</th>
//                         <th>Status</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {employees.map(emp => (
//                         <tr key={emp.id}>
//                             <td>{emp.id}</td>
//                             <td>{emp.employeeId || "-"}</td>
//                             <td>{emp.fullName}</td>
//                             <td>{emp.email}</td>
//                             <td>{emp.role}</td>
//                             <td>{emp.department || "-"}</td>
//                             <td>
//                                 {emp.isActive ? "Active" : "Inactive"}
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>

//             </table>

//         </div>
//     );
// }

  import { useEffect, useState } from "react";
  import {
    getAllEmployees,
    getDashboardSummary,
    getDepartments,
    updateEmployee,
    activateEmployee,
    deactivateEmployee,
    createEmployee
  } from "../services/adminService";

  import "../styles/AdminPage.css";
  import { exportEmployees } from "../services/adminService";

  export default function AdminPage() {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    

    // Search & Filter State
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("ALL");

    // View/Edit Dialog State
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState({
      fullName: "",
      email: "",
      role: "",
      departmentId: "",
      isActive: true
    });

    // Add Employee State
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [newEmployee, setNewEmployee] = useState({
      fullName: "",
      email: "",
      password: "",
      role: "EMPLOYEE",
      departmentId: ""
    });

    useEffect(() => {
      loadData();
    }, []);

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [employeesData, dashboardData, departmentsData] =
          await Promise.all([
            getAllEmployees(),
            getDashboardSummary(),
            getDepartments()
          ]);

        setEmployees(employeesData);
        setDashboard(dashboardData);
        setDepartments(departmentsData);
      } catch (err) {
        console.error("Failed to load admin data:", err);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    const openEmployee = (employee) => {
      setSelectedEmployee(employee);

      setForm({
        fullName: employee.fullName,
        email: employee.email,
        role: employee.role,
        departmentId: employee.departmentId,
        isActive: employee.isActive
      });

      setEditMode(false);
      setShowDialog(true);
    };

    const closeEmployee = () => {
      setSelectedEmployee(null);
      setShowDialog(false);
      setEditMode(false);
    };

    const saveEmployee = async () => {
      try {
        await updateEmployee(selectedEmployee.id, {
          fullName: form.fullName,
          email: form.email,
          role: form.role,
          departmentId: form.departmentId,
          isActive: form.isActive
        });

        alert("Employee updated successfully.");
        closeEmployee();
        loadData();
      } catch (err) {
        console.error(err);
        alert("Failed to update employee.");
      }
    };

    const toggleEmployeeStatus = async (employee) => {
      try {
        if (employee.isActive) {
          await deactivateEmployee(employee.id);
        } else {
          await activateEmployee(employee.id);
        }

        await loadData();
      } catch (err) {
        console.error(err);
        alert("Failed to update employee status.");
      }
    };

    const saveNewEmployee = async () => {
      try {
        await createEmployee(newEmployee);

        alert("Employee added successfully.");

        setShowAddDialog(false);

        setNewEmployee({
          fullName: "",
          email: "",
          password: "",
          role: "EMPLOYEE",
          departmentId: ""
        });

        loadData();
      } catch (err) {
        console.error(err);
        alert("Unable to add employee.");
      }
    };

    // Filter employees by search text and role
    const filteredEmployees = employees.filter((emp) => {
      const matchesSearch =
        emp.fullName.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        (emp.employeeId || "").toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "ALL" || emp.role === roleFilter;

      return matchesSearch && matchesRole;
    });

    if (loading) {
      return <h2 className="loading-state">Loading...</h2>;
    }

    if (error) {
      return <div className="error-state">{error}</div>;
    }

    return (
      <div className="admin-page">
        {/* <h1>Admin Dashboard</h1> */}

        {/* Dashboard Summary Cards */}
        <div className="admin-summary">
          <div className="summary-card">
            <h3>Total Employees</h3>
            <p>{dashboard?.totalEmployees ?? 0}</p>
          </div>

          <div className="summary-card">
            <h3>Managers</h3>
            <p>{dashboard?.totalManagers ?? 0}</p>
          </div>

          <div className="summary-card">
            <h3>Finance</h3>
            <p>{dashboard?.totalFinance ?? 0}</p>
          </div>

          <div className="summary-card">
            <h3>Admins</h3>
            <p>{dashboard?.totalAdmins ?? 0}</p>
          </div>

          <div className="summary-card active">
            <h3>Active Users</h3>
            <p>{dashboard?.activeUsers ?? 0}</p>
          </div>

          <div className="summary-card inactive">
            <h3>Inactive Users</h3>
            <p>{dashboard?.inactiveUsers ?? 0}</p>
          </div>
        </div>



        <h2>Employee Management</h2>

        {/* Add Employee Action Bar */}
        <div className="admin-actions">
          <button
      className="export-btn"
      onClick={exportEmployees}
    >
      📥 Export Employees
    </button>
          <button
            className="add-btn"
            onClick={() => setShowAddDialog(true)}
          >
            ➕ Add Employee
          </button>
        </div>

        {/* Search and Filter UI */}
        <div className="admin-toolbar">
          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="ALL">All Roles</option>
            <option value="EMPLOYEE">Employee</option>
            <option value="MANAGER">Manager</option>
            <option value="FINANCE">Finance</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        {/* Employee Table */}
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.employeeId || "-"}</td>
                <td>{emp.fullName}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
                <td>{emp.department || "-"}</td>
                <td>
                  <span
                    className={
                      emp.isActive ? "status-active" : "status-inactive"
                    }
                  >
                    {emp.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="action-buttons">
                  <button
                    className="view-btn"
                    onClick={() => openEmployee(emp)}
                  >
                    👁 View
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => {
                      openEmployee(emp);
                      setEditMode(true);
                    }}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className={
                      emp.isActive ? "deactivate-btn" : "activate-btn"
                    }
                    onClick={() => toggleEmployeeStatus(emp)}
                  >
                    {emp.isActive ? "🔴 Deactivate" : "🟢 Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Unified Employee Details/Edit Dialog */}
        {showDialog && selectedEmployee && (
          <div className="dialog-overlay">
            <div className="employee-dialog">
              <div className="dialog-header">
                <h2>{editMode ? "Edit Employee" : "Employee Details"}</h2>
                <button className="close-btn" onClick={closeEmployee}>
                  ✖
                </button>
              </div>

              <div className="employee-info">
                <div className="employee-photo">
                  {selectedEmployee.profilePhoto ? (
                    <img
                      src={`http://localhost:8080${selectedEmployee.profilePhoto}`}
                      alt={`${selectedEmployee.fullName}'s profile`}
                    />
                  ) : (
                    <div className="avatar-placeholder">👤</div>
                  )}
                </div>

                <div className="employee-details">
                  <p>
                    <strong>Employee ID:</strong>{" "}
                    {selectedEmployee.employeeId || "-"}
                  </p>

                  {/* Name Field */}
                  {editMode ? (
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            fullName: e.target.value
                          })
                        }
                      />
                    </div>
                  ) : (
                    <p>
                      <strong>Name:</strong> {selectedEmployee.fullName}
                    </p>
                  )}

                  {/* Email Field */}
                  {editMode ? (
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        value={form.email}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            email: e.target.value
                          })
                        }
                      />
                    </div>
                  ) : (
                    <p>
                      <strong>Email:</strong> {selectedEmployee.email}
                    </p>
                  )}

                  {/* Role Field */}
                  {editMode ? (
                    <div className="form-group">
                      <label>Role</label>
                      <select
                        value={form.role}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            role: e.target.value
                          })
                        }
                      >
                        <option value="EMPLOYEE">EMPLOYEE</option>
                        <option value="MANAGER">MANAGER</option>
                        <option value="FINANCE">FINANCE</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </div>
                  ) : (
                    <p>
                      <strong>Role:</strong> {selectedEmployee.role}
                    </p>
                  )}

                  {/* Department Field */}
                  {editMode ? (
                    <div className="form-group">
                      <label>Department</label>

                      <select
                        value={form.departmentId}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            departmentId: Number(e.target.value)
                          })
                        }
                      >
                        {departments.map((dep) => (
                          <option key={dep.id} value={dep.id}>
                            {dep.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <p>
                      <strong>Department:</strong> {selectedEmployee.department}
                    </p>
                  )}

                  {/* Status Field */}
                  {editMode ? (
                    <div className="form-group">
                      <label>Status</label>

                      <select
                        value={form.isActive ? "true" : "false"}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            isActive: e.target.value === "true"
                          })
                        }
                      >
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                      </select>
                    </div>
                  ) : (
                    <p>
                      <strong>Status:</strong>{" "}
                      {selectedEmployee.isActive ? "Active" : "Inactive"}
                    </p>
                  )}
                </div>
              </div>

              <div className="dialog-footer">
                <button className="close-dialog-btn" onClick={closeEmployee}>
                  Cancel
                </button>

                {editMode ? (
                  <button className="save-btn" onClick={saveEmployee}>
                    💾 Save
                  </button>
                ) : (
                  <button
                    className="edit-btn"
                    onClick={() => setEditMode(true)}
                  >
                    ✏️ Edit
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Add Employee Dialog */}
        {showAddDialog && (
          <div className="dialog-overlay">
            <div className="employee-dialog">
              <div className="dialog-header">
                <h2>👤 Add New Employee</h2>
                <button
                  className="close-btn"
                  onClick={() => setShowAddDialog(false)}
                >
                  ✖
                </button>
              </div>

              <div className="dialog-body">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={newEmployee.fullName}
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        fullName: e.target.value
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="Enter email"
                    value={newEmployee.email}
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        email: e.target.value
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={newEmployee.password}
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        password: e.target.value
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={newEmployee.role}
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        role: e.target.value
                      })
                    }
                  >
                    <option value="EMPLOYEE">Employee</option>
                    <option value="MANAGER">Manager</option>
                    <option value="FINANCE">Finance</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>

                {/* <div className="form-group">
                  <label>Department</label>
                  <input
                    type="number"
                    value={newEmployee.departmentId}
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        departmentId: e.target.value
                      })
                    }
                  />
                </div> */}
  <div className="form-group full">
      <label>Department</label>

      <select
          value={newEmployee.departmentId}
          onChange={(e)=>
              setNewEmployee({
                  ...newEmployee,
                  departmentId:Number(e.target.value),
              })
          }
      >
          <option value="">Select Department</option>

          {departments.map((department)=>(
              <option
                  key={department.id}
                  value={department.id}
              >
                  {department.name}
              </option>
          ))}
      </select>
  </div>

              </div>

              <div className="dialog-footer">
                <button
                  className="close-dialog-btn"
                  onClick={() => setShowAddDialog(false)}
                >
                  Cancel
                </button>

                <button className="save-btn" onClick={saveNewEmployee}>
                  Save Employee
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }