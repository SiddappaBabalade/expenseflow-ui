import api from "../api/axiosConfig";

// =========================
// Dashboard Summary
// =========================
export const getDashboardSummary = async () => {
  const response = await api.get("/admin/dashboard");
  return response.data;
};

// =========================
// Get All Employees
// =========================
export const getAllEmployees = async () => {
  const response = await api.get("/admin/employees");
  return response.data;
};

// =========================
// Get Employee By ID
// =========================
export const getEmployeeById = async (id) => {
  const response = await api.get(`/admin/employees/${id}`);
  return response.data;
};

// =========================
// Create Employee
// =========================
export const createEmployee = async (employee) => {
  const response = await api.post("/admin/employees", employee);
  return response.data;
};

// =========================
// Update Employee
// =========================
export const updateEmployee = async (id, employee) => {
  const response = await api.put(`/admin/employees/${id}`, employee);
  return response.data;
};

// =========================
// Activate Employee
// =========================
export const activateEmployee = async (id) => {
  const response = await api.patch(`/admin/employees/${id}/activate`);
  return response.data;
};

// =========================
// Deactivate Employee
// =========================
export const deactivateEmployee = async (id) => {
  const response = await api.patch(`/admin/employees/${id}/deactivate`);
  return response.data;
};

// =========================
// Delete Employee
// =========================
export const deleteEmployee = async (id) => {
  const response = await api.delete(`/admin/employees/${id}`);
  return response.data;
};

// =========================
// Get All Departments
// =========================
export const getDepartments = async () => {
  const response = await api.get("/admin/departments");
  return response.data;
};

// =========================
// Export Employees Excel
// =========================
export const exportEmployees = async () => {
  const response = await api.get("/admin/employees/export", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "employees.xlsx");

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
};