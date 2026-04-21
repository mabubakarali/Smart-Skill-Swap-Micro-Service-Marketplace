import { useState, useEffect } from 'react';
import { Users, Briefcase, FileText } from 'lucide-react';
import api from '../../api/axiosConfig';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalServices: 0, totalRequests: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="flex h-full items-center justify-center"><div className="animate-pulse text-slate-400">Loading Dashboard...</div></div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
          <div className="bg-blue-50 p-4 rounded-full mb-4">
            <Users size={32} className="text-blue-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-500">Total Users</h3>
          <p className="text-5xl font-black text-slate-800 mt-2">{stats.totalUsers}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
          <div className="bg-purple-50 p-4 rounded-full mb-4">
            <Briefcase size={32} className="text-purple-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-500">Total Services</h3>
          <p className="text-5xl font-black text-slate-800 mt-2">{stats.totalServices}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
          <div className="bg-emerald-50 p-4 rounded-full mb-4">
            <FileText size={32} className="text-emerald-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-500">Total Requests</h3>
          <p className="text-5xl font-black text-slate-800 mt-2">{stats.totalRequests}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
