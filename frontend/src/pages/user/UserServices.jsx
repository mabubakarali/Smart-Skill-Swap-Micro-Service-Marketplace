import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Pencil, Trash2, Plus, Briefcase } from 'lucide-react';

const UserServices = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchServices = () => {
    api.get('/services/me').then(res => setServices(res.data)).catch(err => console.error(err));
  };

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data)).catch(err => console.error(err));
    fetchServices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !categoryId) return alert("Fill all fields");
    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, { title, description, categoryId });
      } else {
        await api.post('/services', { title, description, categoryId });
      }
      setTitle('');
      setDescription('');
      setCategoryId('');
      setEditingId(null);
      fetchServices();
    } catch (err) {
      alert('Error saving service');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Delete this service publication permanently?')) return;
    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">My Published Services</h1>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <h2 className="text-xl font-bold mb-6 text-slate-800">{editingId ? 'Edit Service Details' : 'Publish New Service'}</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
           <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Service Title</label>
              <input type="text" value={title} onChange={e=>setTitle(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-medium" placeholder="E.g., Complete UI/UX React Native App" />
           </div>
           <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Category Domain</label>
              <select value={categoryId} onChange={e=>setCategoryId(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-medium">
                <option value="">Select Category</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
           </div>
           <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Comprehensive Description</label>
              <textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-medium resize-none" rows="3" placeholder="Describe the service offering..." />
           </div>
           <div className="pt-2 flex gap-3">
             <button type="submit" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-600 transition-colors shadow-lg flex-1">
               {editingId ? 'Save Changes' : 'Publish to Marketplace'}
             </button>
             {editingId && (
               <button type="button" onClick={() => { setEditingId(null); setTitle(''); setDescription(''); setCategoryId(''); }} className="bg-slate-100 text-slate-600 px-6 py-3 rounded-xl hover:bg-slate-200 transition font-bold">
                 Cancel
               </button>
             )}
           </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase text-xs tracking-wider font-bold">
              <th className="p-5">Service Overview</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, idx) => (
              <tr key={s._id} className={`border-b border-slate-100/50 hover:bg-slate-50/80 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                <td className="p-5">
                   <div className="font-bold text-slate-800 text-lg mb-1">{s.title}</div>
                   <div className="text-sm font-medium text-slate-500 line-clamp-2 max-w-xl">{s.description}</div>
                   <span className="inline-block mt-2 text-xs font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded border border-primary-100 capitalize">{s.categoryId?.name}</span>
                </td>
                <td className="p-5">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${s.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {s.status}
                  </span>
                </td>
                <td className="p-5 flex justify-end gap-2 mt-4 items-center h-full">
                  <button onClick={() => { setEditingId(s._id); setTitle(s.title); setDescription(s.description); setCategoryId(s.categoryId?._id); }} className="text-primary-600 hover:text-primary-800 p-2.5 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                    <Pencil size={18} />
                  </button>
                  <button onClick={() => handleDelete(s._id)} className="text-red-500 hover:text-red-700 p-2.5 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr><td colSpan="3" className="text-center p-12 text-slate-400 font-medium">No published services. Create one above to get started.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default UserServices;
