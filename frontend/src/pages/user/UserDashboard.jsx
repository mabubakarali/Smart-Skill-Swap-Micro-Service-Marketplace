import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../../api/axiosConfig';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ services: 0, requests: 0 });

  useEffect(() => {
    const fetchStats = async () => {
       try {
         const [servRes, reqRes] = await Promise.all([
           api.get('/services/me'),
           api.get('/requests/my')
         ]);
         setStats({ services: servRes.data.length, requests: reqRes.data.length });
       } catch (err) { console.error(err) }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Welcome back, {user?.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">My Active Services</p>
            <p className="text-5xl font-black text-primary-600">{stats.services}</p>
          </div>
          <Link to="/user/services" className="bg-primary-50 text-primary-700 px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-100 transition-colors shadow-sm">Manage Array</Link>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">My Requests</p>
            <p className="text-5xl font-black text-primary-600">{stats.requests}</p>
          </div>
          <Link to="/user/requests" className="bg-primary-50 text-primary-700 px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-100 transition-colors shadow-sm">View Status</Link>
        </div>
      </div>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between mt-8 bg-gradient-to-r from-primary-600 to-primary-800 text-white shadow-primary-500/20">
         <div>
            <h2 className="text-2xl font-bold mb-2">Find a new micro-service</h2>
            <p className="text-primary-100">Explore the marketplace and search via voice or text.</p>
         </div>
         <Link to="/user/browse" className="bg-white text-primary-700 px-6 py-3 rounded-lg font-bold hover:bg-primary-50 transition-colors shadow-lg">Browse Now</Link>
      </div>
    </div>
  );
};
export default UserDashboard;
