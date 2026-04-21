import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Pencil, Trash2, Shield, Activity, Search } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  
  // Manage user modification
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = () => {
    let query = search ? `?search=${search}` : '';
    api.get(`/users${query}`).then(res => setUsers(res.data)).catch(err => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line
  }, [search]);

  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
      await api.put(`/users/${id}/status`, { status: newStatus });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating status');
    }
  };

  const handleDelete = async (id) => {
     if(!window.confirm('Delete this user?')) return;
     try {
       await api.delete(`/users/${id}`);
       fetchUsers();
     } catch(err) {
       console.error(err);
     }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if(!editingUser) return;
    try {
      await api.put(`/users/${editingUser._id}`, { name: editingUser.name, email: editingUser.email, role: editingUser.role });
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Manage Users</h1>
      
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3 mb-6 transition-shadow focus-within:shadow-md focus-within:border-primary-300">
        <Search className="text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search by name..." 
          className="w-full bg-transparent outline-none text-slate-700 font-medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {editingUser && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 animate-in slide-in-from-top-2">
           <h2 className="text-lg font-semibold mb-4 text-slate-800">Edit User: {editingUser.email}</h2>
           <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
             <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
                <input type="text" value={editingUser.name} onChange={e=>setEditingUser({...editingUser, name: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 font-medium text-slate-800" />
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Email Address</label>
                <input type="email" value={editingUser.email} onChange={e=>setEditingUser({...editingUser, email: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 font-medium text-slate-800" />
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">System Role</label>
                <select value={editingUser.role} onChange={e=>setEditingUser({...editingUser, role: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 font-medium text-slate-800">
                  <option value="user">User</option>
                  <option value="admin">Administrator</option>
                </select>
             </div>
             <div className="flex gap-2">
               <button type="submit" className="bg-primary-600 text-white px-4 py-2.5 rounded-lg hover:bg-primary-700 transition flex-1 font-medium shadow-sm">Save Changes</button>
               <button type="button" onClick={() => setEditingUser(null)} className="bg-slate-100 px-4 py-2.5 rounded-lg text-slate-600 hover:bg-slate-200 transition font-medium">Cancel</button>
             </div>
           </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase text-xs tracking-wider font-semibold">
              <th className="p-5 font-semibold">User Identifiers</th>
              <th className="p-5 font-semibold">System Role</th>
              <th className="p-5 font-semibold">Current Status</th>
              <th className="p-5 font-semibold text-right">Administrative Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u._id} className={`border-b border-slate-100/50 hover:bg-slate-50/80 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                <td className="p-5">
                  <div className="flex items-center gap-4">
                    {u.avatar && <img src={u.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-slate-200 bg-white" />}
                    <div>
                      <div className="font-semibold text-slate-800">{u.name}</div>
                      <div className="text-sm font-medium text-slate-500">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="p-5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700 border border-purple-200' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
                    {u.role === 'admin' && <Shield size={14} />} {u.role}
                  </span>
                </td>
                <td className="p-5">
                  <button onClick={() => toggleStatus(u._id, u.status)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold leading-none cursor-pointer transition-colors border ${u.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'}`}>
                    <Activity size={14} /> {u.status}
                  </button>
                </td>
                <td className="p-5 flex gap-2 justify-end">
                  <button onClick={() => setEditingUser(u)} className="text-primary-600 hover:text-primary-800 p-2 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                    <Pencil size={18} />
                  </button>
                  <button onClick={() => handleDelete(u._id)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan="4" className="text-center p-12 text-slate-500 font-medium tracking-wide">No users match your criteria.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
