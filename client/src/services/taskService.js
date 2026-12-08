import { apiClient } from "./api.js";
//importing the api client file of api.js
// Fetching all tasks 
export const getTasks = async (query = "") => {
  const queryString = query ? `?${new URLSearchParams(query).toString()}` : "";
  return await apiClient(`/tasks${queryString}`, {
    method: "GET",
  });
};
// Creating a new task
export const createTask = async (data) => {
  if (!data?.title?.trim()) {
    throw new Error("Task title is required.");
  }
  //for creating we use post api method
  return await apiClient("/tasks", {
    method: "POST",
    body: data,
  });
};

// for partial update we use patch
export const updateTask = async (id, data) => {
  if (!id) {
    throw new Error("Task ID is required for updates.");
  }
  return await apiClient(`/tasks/${id}`, {
    method: "PATCH",
    body: data,
  });
};

// for delete we use delete api method
export const deleteTask = async (id) => {
  if (!id) {
    throw new Error("Task ID is required for deletion.");
  }
  return await apiClient(`/tasks/${id}`, {
    method: "DELETE",
  });
};
