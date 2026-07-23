import api from "../api/axiosConfig.js";

// Create new expense
export const createExpense = async (data) => {
  const response = await api.post("/expenses", data);
  return response.data;
};

// Get my expenses
export const getMyExpenses = async () => {
  const response = await api.get("/expenses/my");
  return response.data;
};

// Get expense by id
export const getExpenseById = async (id) => {
  const response = await api.get(`/expenses/${id}`);
  return response.data;
};

// Update expense
export const updateExpense = async (id, data) => {
  const response = await api.put(`/expenses/${id}`, data);
  return response.data;
};

// Submit expense
export const submitExpense = async (id) => {
  const response = await api.patch(`/expenses/${id}/submit`);
  return response.data;
};

// Delete expense
export const deleteExpense = async (id) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};

// Upload receipt for an expense
export const uploadReceipt = async (expenseId, file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post(
    `/expenses/${expenseId}/receipts`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data;
};