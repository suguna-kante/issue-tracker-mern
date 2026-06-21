const LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};

export function PriorityBadge({ priority }) {
  return (
    <span
      className="badge"
      style={{
        color: `var(--priority-${priority})`,
        background: "var(--canvas)",
        border: `1px solid var(--priority-${priority})`,
      }}
    >
      {LABELS[priority] || priority}
    </span>
  );
}
