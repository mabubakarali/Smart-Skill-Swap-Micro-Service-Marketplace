import { useState, useContext, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { AuthContext } from '../../context/AuthContext';

const UserProfile = () => {
  const { user, login } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  useEffect(() => {
    if(user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { name, email };
      if (password) payload.password = password;
      const res = await api.put('/users/profile', payload);
      
      // Retain token and update user payload dynamically
      const updatedUser = { ...user, name: res.data.name, email: res.data.email, avatar: res.data.avatar };
      login(updatedUser);
      setMessage('Profile updated successfully.');
      setPassword('');
    } catch (err) {
      setMessage('Failed to update profile.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 sm:p-10">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 tracking-tight">Profile Settings</h2>
      {message && <div className={`mb-6 p-4 rounded-lg text-sm font-semibold ${message.includes('successfully') ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>{message}</div>}
      
      <div className="flex flex-col sm:flex-row items-center gap-6 mb-10 pb-8 border-b border-slate-100">
        {user?.avatar && <img src={user.avatar} alt="Avatar" className="w-28 h-28 rounded-full border border-slate-200 shadow-md bg-white p-1" />}
        <div className="text-center sm:text-left">
          <h3 className="text-2xl font-bold text-slate-800">{user?.name}</h3>
          <p className="text-slate-500 font-medium capitalize mt-1 text-sm bg-slate-100 px-3 py-1 rounded-full inline-block">{user?.role} Tier Account</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">Full Name</label>
          <input type="text" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">Email Address</label>
          <input type="email" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">New Password <span className="font-normal text-slate-400 ml-2">(Optional)</span></label>
          <input type="password" placeholder="Leave blank to maintain current" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div className="pt-4">
          <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-colors shadow-lg disabled:opacity-50">Save Changes</button>
        </div>
      </form>
    </div>
  );
};
export default UserProfile;
