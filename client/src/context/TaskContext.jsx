import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const TaskContext = createContext(null);

const defaultTasks = [
  {
    id: "task-001",
    title: "Master React Context & Routing",
    subject: "React",
    priority: "high",
    status: "in-progress",
    description: "Replace prop drilling with AuthContext and TaskContext.",
  },
  {
    id: "task-002",
    title: "Review JavaScript Array Methods",
    subject: "JavaScript",
    priority: "medium",
    status: "completed",
    description: "Practice map, filter, reduce, and immutable updates.",
  },
];

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("studyai_tasks", defaultTasks);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);

  const addTask = (newTaskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      ...newTaskData,
      status: "pending",
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task))
    );
    setEditingTaskId(null);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTaskId === id) setEditingTaskId(null);
  };

  const toggleTaskStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
            }
          : task
      )
    );
  };

  const getTaskById = (id) => tasks.find((task) => task.id === id);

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
