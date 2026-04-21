import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow relative z-20 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to={user ? (user.role==='admin' ? '/admin/dashboard' : '/user/dashboard') : '/'} className="text-xl font-bold text-primary-600 tracking-tight">Smart Skill Swap</Link>
          </div>
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link to={user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'} className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Dashboard</Link>
                {user.role === 'user' && <Link to="/user/browse" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Browse</Link>}
                {user.role === 'user' && <Link to="/user/requests" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Requests</Link>}
                {user.role === 'user' && <Link to="/user/profile" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Profile</Link>}
                
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  {user.avatar && <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-gray-200 shadow-sm" />}
                  <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 flex items-center gap-1.5 transition-colors font-medium">
                    <LogOut size={18} /> <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-primary-600 text-white px-5 py-2.5 rounded-lg shadow-sm hover:bg-primary-700 font-medium transition-colors">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
