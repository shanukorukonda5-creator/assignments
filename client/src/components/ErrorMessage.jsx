function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p><strong>Error:</strong> {message}</p>
      {onRetry && <button type="button" className="btn-sm" onClick={onRetry}>Try Again</button>}
    </div>
  );
}

export default ErrorMessage;
