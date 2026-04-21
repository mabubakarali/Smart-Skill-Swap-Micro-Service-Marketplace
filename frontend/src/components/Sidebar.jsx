import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, List, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useContext(AuthContext);

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'Categories', path: '/admin/categories', icon: <List size={20} /> },
    { name: 'Services', path: '/admin/services', icon: <Briefcase size={20} /> },
  ];

  return (
    <div className="w-72 bg-slate-900 h-full text-slate-300 flex flex-col shadow-xl z-10">
      <div className="p-6 text-center border-b border-slate-800">
        <h2 className="text-2xl font-bold text-white tracking-tight">Admin<span className="text-primary-500">Panel</span></h2>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navLinks.map(link => {
          const isActive = location.pathname.startsWith(link.path);
          return (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${isActive ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <span className={isActive ? 'text-white' : 'text-slate-500'}>{link.icon}</span>
              {link.name}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button onClick={logout} className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-red-400 transition-colors font-medium rounded-lg hover:bg-slate-800">
          <LogOut size={20} />
          Logout Admin
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
