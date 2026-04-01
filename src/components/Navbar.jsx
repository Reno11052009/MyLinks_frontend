import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand">
        <Link to="/" className="gradient-text nav-logo">MyLinks</Link>
      </div>
      <div className="nav-links">
        {user ? (
           <>
             <Link to={`/${user.username}`} className="nav-link btn-secondary" title="Public Profile">
                <User size={18} /> Profile
             </Link>
             <Link to="/dashboard" className="nav-link btn-primary">
                <LayoutDashboard size={18} /> Dashboard
             </Link>
             <button onClick={handleLogout} className="btn-secondary nav-link-danger">
                <LogOut size={18} /> 
             </button>
           </>
        ) : (
           <>
             <Link to="/login" className="nav-link">Login</Link>
             <Link to="/register" className="btn btn-primary">Sign Up Free</Link>
           </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
