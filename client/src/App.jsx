import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";
import TaskList from "./components/TaskList";

const STORAGE_KEY = "studyai_tasks";

const defaultTasks = [
  {
    id: "task-001",
    title: "Master React Props and State",
    subject: "React",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "task-002",
    title: "Review JavaScript Array Methods",
    subject: "JavaScript",
    priority: "medium",
    status: "completed",
  },
];

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingTaskId, setEditingTaskId] = useState(null);

  // 1. Load tasks from localStorage on initial mount
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        setTasks(defaultTasks);
      }
    } catch (error) {
      console.error("Failed to parse tasks from localStorage:", error);
      setTasks(defaultTasks);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // 2. Persist tasks to localStorage on every change (after initial load completes)
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, isLoaded]);

  const handleAddTask = (newTaskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      ...newTaskData,
      status: "pending",
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleSaveEdit = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task))
    );
    setEditingTaskId(null);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTaskId === id) setEditingTaskId(null);
  };

  const handleToggleStatus = (id) => {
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

  // Apply status tab filter and debounced search query
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.subject.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="app-container">
      <Header />
      <main>
        <AddTaskForm onAddTask={handleAddTask} />

        <div className="controls-bar">
          <SearchBar onSearchChange={setSearchQuery} />
          <FilterTabs
            activeFilter={statusFilter}
            onFilterChange={setStatusFilter}
          />
        </div>

        <TaskList
          tasks={filteredTasks}
          editingTaskId={editingTaskId}
          onStartEdit={setEditingTaskId}
          onCancelEdit={() => setEditingTaskId(null)}
          onSaveEdit={handleSaveEdit}
          onDeleteTask={handleDeleteTask}
          onToggleStatus={handleToggleStatus}
        />
      </main>
    </div>
  );
}

export default App;
