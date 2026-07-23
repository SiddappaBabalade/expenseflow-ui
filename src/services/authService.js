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