import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";

export default function CreateIssue() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", priority: "medium", assignee: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    client
      .get("/users")
      .then(({ data }) => setUsers(data.users))
      .catch(() => setUsers([]));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const payload = { ...form, assignee: form.assignee || undefined };
      const { data } = await client.post("/issues", payload);
      navigate(`/issues/${data.issue._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create the issue.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">File a new issue</h1>
          <p className="page-subtitle">Describe the problem clearly so it's easy to act on.</p>
        </div>
      </div>

      <div className="detail-main" style={{ maxWidth: 560 }}>
        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Short, specific summary of the problem"
            />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              required
              value={form.description}
              onChange={handleChange}
              placeholder="Steps to reproduce, expected vs. actual behavior, environment, etc."
            />
          </div>

          <div className="field">
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="assignee">Assign to</label>
            <select id="assignee" name="assignee" value={form.assignee} onChange={handleChange}>
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
          </div>

          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Creating..." : "Create issue"}
          </button>
        </form>
      </div>
    </div>
  );
}
