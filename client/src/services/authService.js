import { apiClient } from "./api";

export const loginUser = async (credentials) => {
  return await apiClient("/auth/login", {
    method: "POST",
    body: credentials,
  });
};

export const registerUser = async (userData) => {
  return await apiClient("/auth/register", {
    method: "POST",
    body: userData,
  });
};

export const getCurrentUser = async () => {
  return await apiClient("/auth/me", {
    method: "GET",
  });
};
