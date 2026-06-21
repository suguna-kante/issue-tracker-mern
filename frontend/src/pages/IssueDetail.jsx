import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";
import { StatusBadge, StatusStepper } from "../components/StatusBadge";
import { PriorityBadge } from "../components/PriorityBadge";

export default function IssueDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [issue, setIssue] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentText, setCommentText] = useState("");
  const [postingComment, setPostingComment] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [issueRes, commentsRes] = await Promise.all([
        client.get(`/issues/${id}`),
        client.get(`/issues/${id}/comments`),
      ]);
      setIssue(issueRes.data.issue);
      setComments(commentsRes.data.comments);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load this issue.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isOwnerOrAdmin =
    issue && user && (issue.reporter?._id === user.id || user.role === "admin");

  const handleStatusChange = async (e) => {
    const status = e.target.value;
    try {
      const { data } = await client.put(`/issues/${id}`, { status });
      setIssue(data.issue);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update status.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this issue? This cannot be undone.")) return;
    try {
      await client.delete(`/issues/${id}`);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete this issue.");
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setPostingComment(true);
    try {
      const { data } = await client.post(`/issues/${id}/comments`, { text: commentText });
      setComments([...comments, data.comment]);
      setCommentText("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not post your comment.");
    } finally {
      setPostingComment(false);
    }
  };

  if (loading) return <p className="page-subtitle">Loading...</p>;
  if (error && !issue) return <div className="form-error">{error}</div>;
  if (!issue) return null;

  const shortId = issue._id.slice(-6).toUpperCase();

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="issue-id">#{shortId}</div>
          <h1 className="page-title">{issue.title}</h1>
        </div>
        {isOwnerOrAdmin && (
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete issue
          </button>
        )}
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="detail-grid">
        <div className="detail-main">
          <div style={{ display: "flex", gap: 8 }}>
            <PriorityBadge priority={issue.priority} />
            <StatusBadge status={issue.status} />
          </div>
          <StatusStepper status={issue.status} />
          <p className="detail-description">{issue.description}</p>

          <div className="comment-list">
            <div className="side-label">Comments ({comments.length})</div>
            {comments.map((c) => (
              <div className="comment" key={c._id}>
                <span className="comment-author">{c.author?.name || "Unknown"}</span>
                <span className="comment-time">{new Date(c.createdAt).toLocaleString()}</span>
                <div className="comment-text">{c.text}</div>
              </div>
            ))}
            {comments.length === 0 && (
              <p className="page-subtitle" style={{ margin: 0 }}>
                No comments yet.
              </p>
            )}
          </div>

          <form className="comment-form" onSubmit={handleAddComment}>
            <textarea
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button className="btn btn-primary" type="submit" disabled={postingComment}>
              Post
            </button>
          </form>
        </div>

        <div className="detail-side">
          <div className="side-row">
            <div className="side-label">Status</div>
            <select value={issue.status} onChange={handleStatusChange}>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="side-row">
            <div className="side-label">Reporter</div>
            {issue.reporter?.name || "Unknown"}
          </div>

          <div className="side-row">
            <div className="side-label">Assignee</div>
            {issue.assignee?.name || "Unassigned"}
          </div>

          <div className="side-row">
            <div className="side-label">Filed</div>
            {new Date(issue.createdAt).toLocaleString()}
          </div>

          <div className="side-row">
            <div className="side-label">Last updated</div>
            {new Date(issue.updatedAt).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}
