import axios from "axios";

// Create an axios instance with base config
// In development, Vite proxy forwards /api requests to http://localhost:4000
// So we don't need to hardcode the backend URL here
const api = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
