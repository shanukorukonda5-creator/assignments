import { apiClient } from "./api";

const normalizeTask = (task) => ({
  ...task,
  id: task._id || task.id,
});

export const getTasks = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await apiClient(`/tasks${query ? `?${query}` : ""}`);
  return (res.data || []).map(normalizeTask);
};

export const getTaskById = async (id) => {
  const res = await apiClient(`/tasks/${id}`);
  return normalizeTask(res.data);
};

export const createTask = async (taskData) => {
  const res = await apiClient("/tasks", {
    method: "POST",
    body: taskData,
  });
  return normalizeTask(res.data);
};

export const updateTask = async (id, updates) => {
  const res = await apiClient(`/tasks/${id}`, {
    method: "PATCH",
    body: updates,
  });
  return normalizeTask(res.data);
};

export const deleteTask = async (id) => {
  await apiClient(`/tasks/${id}`, {
    method: "DELETE",
  });
  return true;
};
