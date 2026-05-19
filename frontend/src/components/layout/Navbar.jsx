import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, Moon, Music2, Sun, X, Code2, LogOut } from 'lucide-react';
import { toggleTheme } from '../../features/theme/themeSlice.js';
import { logout } from '../../features/auth/authSlice.js';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/music', label: 'Music' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mode } = useSelector((state) => state.theme);
  const { token, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Code2 size={18} /><Music2 size={18} /></span>
          <span>Suppaz Productions</span>
        </Link>

        <button className="mobile-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}

          {token && user?.role === 'owner' && (
            <NavLink to="/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink>
          )}

          <button className="icon-btn" onClick={() => dispatch(toggleTheme())} aria-label="Toggle theme">
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {token ? (
            <button className="btn btn-ghost small" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <Link className="btn btn-primary small" to="/login" onClick={() => setOpen(false)}>
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
