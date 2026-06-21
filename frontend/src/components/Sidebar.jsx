import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-brand">
          <span className="sidebar-brand-mark" />
          Issue Tracker
        </div>
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/issues/new"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
          >
            New Issue
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <strong>{user?.name}</strong>
          {user?.role}
        </div>
        <button className="btn-logout" onClick={logout}>
          Log out
        </button>
      </div>
    </aside>
  );
}
