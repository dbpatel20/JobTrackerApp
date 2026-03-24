import { Link, useLocation } from 'react-router-dom';
import { Briefcase, LogOut, LayoutDashboard, ListTodo } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">
            <Briefcase size={28} />
            JobTracker
          </Link>
          <div className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              <span style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                <LayoutDashboard size={18} /> Dashboard
              </span>
            </Link>
            <Link to="/applications" className={`nav-link ${location.pathname === '/applications' ? 'active' : ''}`}>
              <span style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                <ListTodo size={18} /> Applications
              </span>
            </Link>
            <button onClick={logout} className="btn btn-secondary" style={{marginLeft: '12px'}}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
