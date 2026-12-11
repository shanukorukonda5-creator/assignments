import { useTasks } from "../context/TaskContext";

const TABS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In-Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
];

function FilterTabs() {
  const { statusFilter, setStatusFilter } = useTasks();

  return (
    <div className="filter-tabs" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          className={`filter-tab ${statusFilter === tab.value ? "active" : ""}`}
          onClick={() => setStatusFilter(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
