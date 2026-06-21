import { Link } from "react-router-dom";
import { StatusBadge, StatusStepper } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";

export function IssueCard({ issue }) {
  const shortId = issue._id.slice(-6).toUpperCase();

  return (
    <Link to={`/issues/${issue._id}`} className="issue-card">
      <div className="issue-card-top">
        <div>
          <div className="issue-id">#{shortId}</div>
          <div className="issue-title">{issue.title}</div>
        </div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <PriorityBadge priority={issue.priority} />
          <StatusBadge status={issue.status} />
        </div>
      </div>

      <StatusStepper status={issue.status} />

      <div className="issue-meta">
        <span>Reported by {issue.reporter?.name || "Unknown"}</span>
        <span>&middot;</span>
        <span>{issue.assignee ? `Assigned to ${issue.assignee.name}` : "Unassigned"}</span>
        <span>&middot;</span>
        <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
      </div>
    </Link>
  );
}
