import api from "../api/axiosConfig.js";

// Get my profile
export const getProfile = async () => {
  const response = await api.get("/employee/profile");
  return response.data;
};

// Get dashboard summary
export const getDashboard = async () => {
  const response = await api.get("/employee/dashboard");
  return response.data;
};

// Update profile
export const updateProfile = async (data) => {
  const response = await api.put("/employee/profile", data);
  return response.data;
};

// Get all departments
export const getDepartments = async () => {
  const response = await api.get("/employee/departments");
  return response.data;
};


export const uploadProfilePhoto = async (file) => {
  const formData = new FormData();
  formData.append("photo", file);
  const response = await api.post(
    "/employee/profile/photo",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data;
};