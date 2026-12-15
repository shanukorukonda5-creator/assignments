import { createContext, useContext, useState, useCallback } from "react";
import { useFetch } from "../hooks/useFetch";
import {
  getTasks,
  createTask,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from "../services/taskService";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const {
    data: fetchedTasks,
    setData: setTasks,
    loading,
    error,
    refetch,
  } = useFetch(getTasks, []);

  const tasks = fetchedTasks || [];

  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);

  const addTask = useCallback(
    async (newTaskData) => {
      const created = await createTask(newTaskData);
      setTasks((prev) => [created, ...(prev || [])]);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    async (id, updatedFields) => {
      const updated = await updateTaskApi(id, updatedFields);
      setTasks((prev) =>
        (prev || []).map((task) => (task.id === id ? updated : task))
      );
      setEditingTaskId(null);
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    async (id) => {
      await deleteTaskApi(id);
      setTasks((prev) => (prev || []).filter((task) => task.id !== id));
      setEditingTaskId((prevId) => (prevId === id ? null : prevId));
    },
    [setTasks]
  );

  const toggleTaskStatus = useCallback(
    async (id) => {
      const target = tasks.find((t) => t.id === id);
      if (!target) return;
      const nextStatus = target.status === "completed" ? "pending" : "completed";
      await updateTask(id, { status: nextStatus });
    },
    [tasks, updateTask]
  );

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
        refetch,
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
