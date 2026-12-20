import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-title">MENU</p>

      <nav className="sidebar-navigation" aria-label="Menu học viên">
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
    </aside>
  );
}

export default Sidebar;