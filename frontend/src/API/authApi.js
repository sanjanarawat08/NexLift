import axios from "axios";

// Base URL
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Axios instance
const authApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// API calls
export const registerAPI = (data) => authApi.post("/auth/signup", data);

export const loginAPI = (data) => authApi.post("/auth/login", data);

export const logoutAPI = () => authApi.post("/auth/logout");

export const getCurrentUserAPI = () => authApi.get("/auth/me");

export default authApi;
