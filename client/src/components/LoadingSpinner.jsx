function LoadingSpinner({ message = "Loading tasks..." }) {
  return (
    <div className="spinner-container" role="status">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
}

export default LoadingSpinner;
