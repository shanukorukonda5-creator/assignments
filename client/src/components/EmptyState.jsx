function EmptyState({ title = "No tasks found", description = "Add a task above to get started." }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default EmptyState;
