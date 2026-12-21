import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import {
  getTasks,
  createTask,
  updateTask as apiUpdateTask,
  deleteTask as apiDeleteTask,
} from "../services/taskService";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);

  const fetchTasks = useCallback(async () => {
    if (!isAuthenticated) {
      setTasks([]);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (newTaskData) => {
    const created = await createTask(newTaskData);
    setTasks((prev) => [created, ...prev]);
  };

  const updateTask = async (id, updatedFields) => {
    const updated = await apiUpdateTask(id, updatedFields);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    setEditingTaskId(null);
  };

  const deleteTask = async (id) => {
    const snapshot = [...tasks];
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTaskId === id) setEditingTaskId(null);

    try {
      await apiDeleteTask(id);
    } catch (err) {
      setTasks(snapshot);
      setError(err.message);
    }
  };

  const toggleTaskStatus = async (id) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;

    const nextStatus = target.status === "completed" ? "pending" : "completed";
    await updateTask(id, { status: nextStatus });
  };

  const getTaskById = (id) => tasks.find((t) => t.id === id);

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.subject.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filteredTasks,
        loading,
        error,
        refetchTasks: fetchTasks,
        statusFilter,
        setStatusFilter,
        searchQuery,
        setSearchQuery,
        editingTaskId,
        setEditingTaskId,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        getTaskById,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within a TaskProvider");
  return context;
};
