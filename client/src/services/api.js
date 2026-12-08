const BASE_URL = "http://localhost:5000/api";
// base url with api has endpoint in the path
export const apiClient = async (endpoint, options = {}) => {
  //creating the auth token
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

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    //handiling status codes 204 which means no content available
    if (response.status === 204) {
      return null;
    }
    const data = await response.json().catch(() => null);
    //handling errors
    if (!response.ok) {
      const errorMessage = data?.message || `HTTP Error ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    }
    return data;
  } catch (error) {
    //handling the network error
    throw new Error(error.message || "Network request failed. Please check your connection.");
  }
};
