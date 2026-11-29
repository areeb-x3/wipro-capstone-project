import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGraduationCap,
  faBookOpen,
  faBookmark,
  faUserShield,
  faRightFromBracket,
  faRightToBracket,
  faUserPlus,
  faBars,
  faXmark,
  faUser,
  faSun,
  faMoon,
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/courses" className="navbar-brand" onClick={closeMenu}>
          <FontAwesomeIcon icon={faGraduationCap} />
          <span>LearnHub</span>
        </Link>

        <div className="navbar-actions">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/courses" className="nav-link" onClick={closeMenu}>
            <FontAwesomeIcon icon={faBookOpen} />
            <span>Courses</span>
          </NavLink>

          {isAuthenticated && !isAdmin && (
            <NavLink to="/my-enrollments" className="nav-link" onClick={closeMenu}>
              <FontAwesomeIcon icon={faBookmark} />
              <span>My Enrollments</span>
            </NavLink>
          )}

          {isAdmin && (
            <NavLink to="/admin/courses" className="nav-link" onClick={closeMenu}>
              <FontAwesomeIcon icon={faUserShield} />
              <span>Admin Panel</span>
            </NavLink>
          )}

          {isAuthenticated ? (
            <>
              <span className="nav-user-badge">
                <FontAwesomeIcon icon={faUser} />
                {user.displayname || user.username} ({user.role})
              </span>
              <button className="btn btn-secondary" onClick={handleLogout}>
                <FontAwesomeIcon icon={faRightFromBracket} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link" onClick={closeMenu}>
                <FontAwesomeIcon icon={faRightToBracket} />
                <span>Login</span>
              </NavLink>
              <Link to="/register" className="btn btn-primary" onClick={closeMenu}>
                <FontAwesomeIcon icon={faUserPlus} />
                <span>Register</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
