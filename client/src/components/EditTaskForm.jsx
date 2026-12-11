import { useState } from "react";

const MAX_TITLE_LENGTH = 60;

function EditTaskForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [subject, setSubject] = useState(task.subject);
  const [priority, setPriority] = useState(task.priority);
  const [status, setStatus] = useState(task.status);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = "Task title is required.";
    } else if (title.trim().length > MAX_TITLE_LENGTH) {
      newErrors.title = `Max ${MAX_TITLE_LENGTH} characters allowed.`;
    }

    if (!subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave(task.id, {
      title: title.trim(),
      subject: subject.trim(),
      priority,
      status,
    });
  };

  return (
    <form className="edit-form" onSubmit={handleSubmit} noValidate>
      <div className="edit-form-grid">
        <div className="form-group">
          <input
            type="text"
            value={title}
            className={errors.title ? "input-error" : ""}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        <div className="form-group">
          <input
            type="text"
            value={subject}
            className={errors.subject ? "input-error" : ""}
            onChange={(e) => setSubject(e.target.value)}
          />
          {errors.subject && <span className="error-text">{errors.subject}</span>}
        </div>

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="in-progress">In-Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="edit-form-actions">
        <button type="button" className="btn-sm" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Save Changes
        </button>
      </div>
    </form>
  );
}

export default EditTaskForm;
