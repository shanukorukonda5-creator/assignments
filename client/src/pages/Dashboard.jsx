import AddTaskForm from "../components/AddTaskForm";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import TaskList from "../components/TaskList";

function Dashboard() {
  return (
    <div>
      <AddTaskForm />
      <div className="controls-bar">
        <SearchBar />
        <FilterTabs />
      </div>
      <TaskList />
    </div>
  );
}

export default Dashboard;
