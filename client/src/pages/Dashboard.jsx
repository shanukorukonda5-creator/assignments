import { useTasks } from "../context/TaskContext";
import StatsBar from "../components/StatsBar";
import AddTaskForm from "../components/AddTaskForm";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import TaskList from "../components/TaskList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function Dashboard() {
  const { loading, error, refetchTasks } = useTasks();

  return (
    <div>
      <StatsBar />
      <AddTaskForm />

      <div className="controls-bar">
        <SearchBar />
        <FilterTabs />
      </div>

      {loading ? (
        <LoadingSpinner message="Fetching your study tasks..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetchTasks} />
      ) : (
        <TaskList />
      )}
    </div>
  );
}

export default Dashboard;
