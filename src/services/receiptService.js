// import api from "../api/axiosConfig.js";

// // Upload receipt for an expense and run OCR scan
// export const uploadReceipt = async (expenseId, file) => {
//   const formData = new FormData();
//   formData.append("file", file);
//   const response = await api.post(
//     `/receipts/upload/${expenseId}`,
//     formData,
//     { headers: { "Content-Type": "multipart/form-data" } }
//   );
//   return response.data;
// };

// // Get all receipts for an expense
// export const getReceiptsByExpense = async (expenseId) => {
//   const response = await api.get(`/receipts/${expenseId}`);
//   return response.data;
// };

import api from "../api/axiosConfig.js";

// Scan receipt only (AI scan)
export const scanReceipt = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post(
    "/receipts/scan",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Upload receipt after expense is created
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

// Get receipts
export const getReceiptsByExpense = async (expenseId) => {
  const response = await api.get(`/receipts/${expenseId}`);
  return response.data;
};  
export const getReceiptUrl = (receiptId) => {
  const baseURL = api.defaults.baseURL || "http://localhost:8080/api";
  // Prevents double slashes if baseURL ends with '/'
  const cleanBase = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
  return `${cleanBase}/receipts/view/${receiptId}`;
};