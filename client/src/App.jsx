import { useState } from "react";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

const initialTasks = [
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
  const [tasks, setTasks] = useState(initialTasks);

  const handleAddTask = (newTaskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      ...newTaskData,
      status: "pending",
    };

    // Immutably prepend or append new task
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  return (
    <div className="app-container">
      <Header />
      <main>
        <AddTaskForm onAddTask={handleAddTask} />
        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
