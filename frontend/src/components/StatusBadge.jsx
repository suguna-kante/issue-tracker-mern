const LABELS = {
  open: "Open",
  "in-progress": "In Progress",
  resolved: "Resolved",
  closed: "Closed",
};

const STAGES = ["open", "in-progress", "resolved", "closed"];

export function StatusBadge({ status }) {
  return (
    <span
      className="badge"
      style={{
        color: `var(--status-${status === "in-progress" ? "progress" : status})`,
        background: `var(--status-${status === "in-progress" ? "progress" : status}-bg)`,
      }}
    >
      {LABELS[status] || status}
    </span>
  );
}

// Small horizontal stepper that encodes how far along the open -> closed pipeline an issue is
export function StatusStepper({ status }) {
  const currentIndex = STAGES.indexOf(status);
  return (
    <div className="stepper" aria-label={`Status: ${LABELS[status] || status}`}>
      {STAGES.map((stage, i) => (
        <div key={stage} className={`stepper-segment ${i <= currentIndex ? "filled" : ""}`} />
      ))}
    </div>
  );
}
