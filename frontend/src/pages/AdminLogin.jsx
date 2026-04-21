import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/admin-login', { email, password });
      login(res.data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 transition-all">
        <div className="text-center">
          <h2 className="mt-2 text-3xl font-extrabold text-white tracking-tight">Admin<span className="text-primary-500">Panel</span></h2>
          <p className="mt-2 text-sm text-slate-400">Secure access for administrators</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="bg-red-500/10 text-red-400 p-3 rounded-lg text-sm font-medium border border-red-500/20">{error}</div>}
          <div className="space-y-4">
            <div>
              <input type="email" required className="appearance-none relative block w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700/50 placeholder-slate-400 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all" placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <input type="password" required className="appearance-none relative block w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700/50 placeholder-slate-400 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
          </div>
          <div>
            <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all font-semibold shadow-md shadow-primary-600/20 disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? 'Authenticating...' : 'Sign In as Admin'}
            </button>
          </div>
          <div className="text-center text-sm text-slate-400 pt-4 border-t border-slate-700">
            <Link to="/login" className="hover:text-primary-400 transition-colors">Return to standard login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
