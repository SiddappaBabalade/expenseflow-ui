import axios from "axios";

const API = "http://localhost:8080/api/ai";

export const askAssistant = async (message) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    `${API}/chat`,
    { message },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.reply;
};