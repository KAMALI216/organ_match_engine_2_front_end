// src/api/authService.js
import axiosInstance from "./axiosInstance";

const authService = {
  login: async (credentials) => {
    return await axiosInstance.post("/auth/login", credentials);
  },

  verifyOtp: async (data) => {
    return await axiosInstance.post("/auth/verify-otp", data);
  }
};

export default authService;
