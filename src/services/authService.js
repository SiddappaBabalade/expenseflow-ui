// import api from "../api/axiosConfig.js";

// // Login API
// export const login = async (email, password) => {
//   const response = await api.post("/auth/login", { email, password });
//   return response.data;
// };

// // Register API
// export const register = async (data) => {
//   const response = await api.post("/auth/register", data);
//   return response.data;
// };

// // Get current user API
// export const getMe = async () => {
//   const response = await api.get("/auth/me");
//   return response.data;
// };


import api from "../api/axiosConfig.js";

// Login API
export const login = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};

// Register API
export const register = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

// Get current user API
export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

// Request a password reset code, sent to the given email
export const requestPasswordReset = async (email) => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

// Confirm the reset — verifies the code and sets the new password
export const confirmPasswordReset = async (email, code, newPassword) => {
  const response = await api.post("/auth/reset-password", { email, code, newPassword });
  return response.data;
};