// // import api from "../api/axiosConfig.js";

// // // Create new expense
// // export const createExpense = async (data) => {
// //   const response = await api.post("/expenses", data);
// //   return response.data;
// // };

// // // Get my expenses
// // export const getMyExpenses = async () => {
// //   const response = await api.get("/expenses/my");
// //   return response.data;
// // };

// // // Get expense by id
// // export const getExpenseById = async (id) => {
// //   const response = await api.get(`/expenses/${id}`);
// //   return response.data;
// // };

// // // Update expense
// // export const updateExpense = async (id, data) => {
// //   const response = await api.put(`/expenses/${id}`, data);
// //   return response.data;
// // };

// // // Submit expense
// // export const submitExpense = async (id) => {
// //   const response = await api.patch(`/expenses/${id}/submit`);
// //   return response.data;
// // };

// // // Delete expense
// // export const deleteExpense = async (id) => {
// //   const response = await api.delete(`/expenses/${id}`);
// //   return response.data;
// // };

// // // Upload receipt for an expense
// // export const uploadReceipt = async (expenseId, file) => {
// //   const formData = new FormData();
// //   formData.append("file", file);
// //   const response = await api.post(
// //     `/expenses/${expenseId}/receipts`,
// //     formData,
// //     { headers: { "Content-Type": "multipart/form-data" } }
// //   );
// //   export const changePassword = async (data) => {
// //   const response = await api.put("/employee/change-password", data);
// //   return response.data;
// // };
// //   return response.data;
// // };

// import api from "../api/axiosConfig.js";

// // Create new expense
// export const createExpense = async (data) => {
//   const response = await api.post("/expenses", data);
//   return response.data;
// };

// // Get my expenses
// export const getMyExpenses = async () => {
//   const response = await api.get("/expenses/my");
//   return response.data;
// };

// // Get expense by id
// export const getExpenseById = async (id) => {
//   const response = await api.get(`/expenses/${id}`);
//   return response.data;
// };

// // Update expense
// export const updateExpense = async (id, data) => {
//   const response = await api.put(`/expenses/${id}`, data);
//   return response.data;
// };

// // Submit expense
// export const submitExpense = async (id) => {
//   const response = await api.patch(`/expenses/${id}/submit`);
//   return response.data;
// };

// // Delete expense
// export const deleteExpense = async (id) => {
//   const response = await api.delete(`/expenses/${id}`);
//   return response.data;
// };

// // Upload receipt
// export const uploadReceipt = async (expenseId, file) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   const response = await api.post(
//     `/expenses/${expenseId}/receipts`,
//     formData,
//     {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     }
//   );

//   return response.data;
// };

// // Change password
// export const changePassword = async (data) => {
//   const response = await api.put("/employee/change-password", data);
//   return response.data;
// };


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

// Upload receipt (uses the database-backed ReceiptController,
// not the old disk-only /expenses/{id}/receipts endpoint —
// that one never creates a Receipt record, so nothing uploaded
// through it would ever show up when fetching receipts back).
export const uploadReceipt = async (expenseId, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post(
    `/receipts/upload/${expenseId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Get the list of receipts uploaded for an expense
// Matches ReceiptController's mapping: GET /api/receipts/{expenseId}
export const getReceipts = async (expenseId) => {
  const response = await api.get(`/receipts/${expenseId}`);
  return response.data;
};

// Change password
export const changePassword = async (data) => {
  const response = await api.put("/employee/change-password", data);
  return response.data;
};