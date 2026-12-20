import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          EduPro
        </Link>

        <nav className="navigation" aria-label="Điều hướng chính">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/courses">Courses</NavLink>

          <NavLink to="/favorites">Favorites</NavLink>

          <NavLink to="/login">Login</NavLink>

          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;