const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const apiClient = async (endpoint, options = {}) => {
  const token = localStorage.getItem("studyai_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
    ...(options.body && typeof options.body === "object"
      ? { body: JSON.stringify(options.body) }
      : {}),
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `HTTP Error ${response.status}`);
  }

  return data;
};
