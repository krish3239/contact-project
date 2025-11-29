// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000, // 10 seconds
});

// You can add interceptors here later if needed
// api.interceptors.request.use(...)

export const getContacts = async () => {
  const response = await api.get("/users");
  return response.data;
};

export default api;
