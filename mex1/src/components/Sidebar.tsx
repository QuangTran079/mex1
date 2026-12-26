import { NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <p className="sidebar-title">MENU</p>

      <nav
        className="sidebar-navigation"
        aria-label="Menu học viên"
      >
        <NavLink to="/dashboard" end>
          Overview
        </NavLink>

        <NavLink to="/dashboard/my-courses">
          My Courses
        </NavLink>

        <NavLink to="/dashboard/settings">
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-account">
        <div className="sidebar-user">
          <span className="sidebar-avatar" aria-hidden="true">
            {user?.name.charAt(0).toUpperCase()}
          </span>

          <div>
            <strong>{user?.name}</strong>
            <span>Student</span>
          </div>
        </div>

        <button
          type="button"
          className="sidebar-signout"
          onClick={logout}
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;