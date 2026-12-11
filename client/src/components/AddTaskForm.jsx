import { useState } from "react";
import { useTasks } from "../context/TaskContext";

const MAX_TITLE_LENGTH = 60;

function AddTaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("medium");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = "Task title is required.";
    } else if (title.trim().length > MAX_TITLE_LENGTH) {
      newErrors.title = `Title cannot exceed ${MAX_TITLE_LENGTH} characters.`;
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

    addTask({
      title: title.trim(),
      subject: subject.trim(),
      priority,
    });

    setTitle("");
    setSubject("");
    setPriority("medium");
    setErrors({});
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <input
          type="text"
          placeholder="Task title (max 60 chars)"
          value={title}
          className={errors.title ? "input-error" : ""}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: "" }));
          }}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Subject (e.g., React)"
          value={subject}
          className={errors.subject ? "input-error" : ""}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: "" }));
          }}
        />
        {errors.subject && <span className="error-text">{errors.subject}</span>}
      </div>

      <div className="form-group">
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <button type="submit" className="btn-primary">
        Add Task
      </button>
    </form>
  );
}

export default AddTaskForm;
