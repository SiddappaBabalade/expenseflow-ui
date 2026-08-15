import api from "../api/axiosConfig";

// ================================
// Get all manager-approved claims
// ================================
export const getFinancePendingClaims = async () => {
  const response = await api.get("/expenses/finance/pending");
  return response.data;
};

// ================================
// Finance Approve
// ================================
export const financeApprove = async (id) => {
  const response = await api.post(`/expenses/${id}/finance/approve`);
  return response.data;
};

// ================================
// Finance Reject
// ================================
export const financeReject = async (id, reason) => {
  const response = await api.post(
    `/expenses/${id}/finance/reject?reason=${encodeURIComponent(reason)}`
  );
  return response.data;
};