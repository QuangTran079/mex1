import { Link, NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Header() {
  const { user, isLoggedIn, logout } = useAuth();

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

          {isLoggedIn ? (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>

              <span className="header-user">{user?.name}</span>

              <button
                type="button"
                className="logout-button"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;