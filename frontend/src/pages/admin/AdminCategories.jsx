import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Pencil, Trash2, Plus, X } from 'lucide-react';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = () => {
    api.get('/categories').then(res => setCategories(res.data)).catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, { name });
      } else {
        await api.post('/categories', { name });
      }
      setName('');
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving category');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category permanently?')) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Manage Categories</h1>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 max-w-2xl">
        <h2 className="text-lg font-semibold mb-4 text-slate-800">{editingId ? 'Edit Category' : 'Create New Category'}</h2>
        <form onSubmit={handleSubmit} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-600 mb-1">Category Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium text-slate-900"
              placeholder="e.g. Web Development"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <button type="submit" className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700 transition flex items-center gap-2 shadow-sm">
            {editingId ? <Pencil size={18} /> : <Plus size={18} />}
            {editingId ? 'Update' : 'Add Category'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setName(''); }} className="bg-slate-100 text-slate-600 px-4 py-2.5 rounded-lg hover:bg-slate-200 transition font-medium">
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase text-xs tracking-wider font-semibold">
              <th className="p-5 font-semibold">Category Name</th>
              <th className="p-5 font-semibold">Date Created</th>
              <th className="p-5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, idx) => (
              <tr key={cat._id} className={`border-b border-slate-100/50 hover:bg-slate-50/80 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                <td className="p-5 font-medium text-slate-800">{cat.name}</td>
                <td className="p-5 text-slate-500 text-sm">{new Date(cat.createdAt).toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'})}</td>
                <td className="p-5 flex gap-2 justify-end">
                  <button onClick={() => { setEditingId(cat._id); setName(cat.name); }} className="text-primary-600 hover:text-primary-800 p-2 bg-primary-50 hover:bg-primary-100 rounded-md transition-colors" title="Edit">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 hover:bg-red-100 rounded-md transition-colors" title="Delete">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
               <tr><td colSpan="3" className="p-12 text-center text-slate-400 font-medium">No categories created yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCategories;
