import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import { IssueCard } from "../components/IssueCard";

export default function Dashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ status: "", priority: "", search: "" });

  const fetchIssues = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const { data } = await client.get("/issues", { params });
      setIssues(data.issues);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load issues.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.priority]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchIssues();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Issues</h1>
          <p className="page-subtitle">
            {loading ? "Loading..." : `${issues.length} issue${issues.length === 1 ? "" : "s"} matching your filters`}
          </p>
        </div>
        <Link to="/issues/new" className="btn btn-primary">
          + New Issue
        </Link>
      </div>

      <form className="filter-bar" onSubmit={handleSearchSubmit}>
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>

        <input
          type="search"
          placeholder="Search title or description..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <button type="submit" className="btn btn-secondary">
          Search
        </button>
      </form>

      {error && <div className="form-error">{error}</div>}

      {!loading && issues.length === 0 && !error && (
        <div className="empty-state">
          No issues match these filters yet. Try clearing a filter, or
          <Link to="/issues/new"> file a new issue</Link>.
        </div>
      )}

      <div className="issue-list">
        {issues.map((issue) => (
          <IssueCard key={issue._id} issue={issue} />
        ))}
      </div>
    </div>
  );
}
