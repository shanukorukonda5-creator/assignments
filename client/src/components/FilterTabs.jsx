const TABS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In-Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
];

function FilterTabs({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-tabs" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          className={`filter-tab ${activeFilter === tab.value ? "active" : ""}`}
          onClick={() => onFilterChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
