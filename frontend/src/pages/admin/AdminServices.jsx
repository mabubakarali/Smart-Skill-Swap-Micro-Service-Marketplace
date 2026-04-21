import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Pencil, Trash2, Search, Filter, Activity } from 'lucide-react';

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const fetchServices = () => {
    let query = [];
    if (search) query.push(`search=${search}`);
    if (categoryFilter) query.push(`categoryId=${categoryFilter}`);
    const qs = query.length ? `?${query.join('&')}` : '';
    
    api.get(`/services${qs}`).then(res => setServices(res.data)).catch(err => console.error(err));
  };

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data)).catch(err=>console.error(err));
  }, []);

  useEffect(() => {
    fetchServices();
    // eslint-disable-next-line
  }, [search, categoryFilter]);

  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
      await api.put(`/services/${id}/status`, { status: newStatus });
      fetchServices();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating status');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Delete this service entirely?')) return;
    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch(err) {
       console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Manage Services</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="bg-white flex-1 p-3 px-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3 transition-shadow focus-within:shadow-md focus-within:border-primary-300">
          <Search className="text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search services by title..." 
            className="w-full bg-transparent outline-none text-slate-700 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="bg-white md:w-1/3 p-3 px-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3 transition-shadow focus-within:shadow-md">
          <Filter className="text-slate-400" size={20} />
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-transparent outline-none text-slate-700 font-medium"
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase text-xs tracking-wider font-semibold">
              <th className="p-5 font-semibold">Service Details</th>
              <th className="p-5 font-semibold">Category</th>
              <th className="p-5 font-semibold">Owner</th>
              <th className="p-5 font-semibold">Status</th>
              <th className="p-5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, idx) => (
              <tr key={s._id} className={`border-b border-slate-100/50 hover:bg-slate-50/80 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                <td className="p-5">
                   <div className="font-semibold text-slate-800">{s.title}</div>
                   <div className="text-sm font-medium text-slate-500 truncate max-w-xs">{s.description}</div>
                </td>
                <td className="p-5 text-slate-600 font-medium">
                   {s.categoryId ? s.categoryId.name : 'Unknown'}
                </td>
                <td className="p-5">
                  {s.userId && (
                    <div className="flex items-center gap-2">
                       <img src={s.userId.avatar} alt="Owner" className="w-8 h-8 rounded-full border border-slate-200" />
                       <span className="text-sm font-medium text-slate-700">{s.userId.name}</span>
                    </div>
                  )}
                </td>
                <td className="p-5">
                  <button onClick={() => toggleStatus(s._id, s.status)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold leading-none cursor-pointer transition-colors border ${s.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'}`}>
                    <Activity size={14} /> {s.status}
                  </button>
                </td>
                <td className="p-5 flex gap-2 justify-end">
                  <button onClick={() => handleDelete(s._id)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr><td colSpan="5" className="text-center p-12 text-slate-500 font-medium tracking-wide">No services found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminServices;
