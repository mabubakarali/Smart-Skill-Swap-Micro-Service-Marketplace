import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Check, X, Trash2, Clock, Inbox } from 'lucide-react';

const UserRequests = () => {
  const [outgoing, setOutgoing] = useState([]);
  const [incoming, setIncoming] = useState([]);

  const fetchRequests = async () => {
    try {
      const [outRes, inRes] = await Promise.all([
        api.get('/requests/my'),
        api.get('/requests/received')
      ]);
      setOutgoing(outRes.data);
      setIncoming(inRes.data);
    } catch (err) { }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/requests/${id}`, { status });
      fetchRequests();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Delete this request permanentely?')) return;
    try {
      await api.delete(`/requests/${id}`);
      fetchRequests();
    } catch (err) {
      alert('Failed to delete request');
    }
  };

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Request Management</h1>
      
      <div className="mb-12 animate-in slide-in-from-bottom-2 duration-500">
        <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 flex items-center gap-2"><Inbox className="text-primary-500" /> Requests Received</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {incoming.length === 0 ? <div className="p-8 text-center text-slate-500 font-medium">You have no pending requests to resolve.</div> : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="p-5">Requested Service</th>
                <th className="p-5">Requester Client</th>
                <th className="p-5">Pipeline Status</th>
                <th className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {incoming.map(r => (
                <tr key={r._id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-5 font-bold text-slate-700">{r.serviceId?.title}</td>
                  <td className="p-5 font-medium text-slate-600">
                     <div className="flex items-center gap-3">
                       <img src={r.requesterId?.avatar} className="w-8 h-8 rounded-full border border-slate-200" alt="avatar" />
                       <div className="flex flex-col">
                          <span className="text-slate-800 font-bold">{r.requesterId?.name}</span>
                          <span className="text-xs text-slate-400 font-normal">{r.requesterId?.email}</span>
                       </div>
                     </div>
                  </td>
                  <td className="p-5">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold ${r.status === 'accepted' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : r.status === 'rejected' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-yellow-50 text-yellow-600 border border-yellow-100'}`}>
                      {r.status === 'pending' && <Clock size={12} />} {r.status}
                    </span>
                  </td>
                  <td className="p-5 flex gap-2 justify-end">
                    {r.status === 'pending' && (
                      <div className="flex bg-slate-100 rounded-lg p-1 gap-1 border border-slate-200">
                        <button onClick={() => handleUpdateStatus(r._id, 'accepted')} className="bg-white text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-md font-bold shadow-sm transition-colors text-sm">Accept</button>
                        <button onClick={() => handleUpdateStatus(r._id, 'rejected')} className="bg-transparent text-slate-500 hover:text-red-600 hover:bg-white px-3 py-1.5 rounded-md font-bold transition-colors text-sm">Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
        </div>
      </div>

      <div className="animate-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2">Requests Originated (Sent)</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {outgoing.length === 0 ? <div className="p-8 text-center text-slate-500 font-medium">You haven't requested any services yet.</div> : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="p-5">Service Targeted</th>
                <th className="p-5">Status Pipeline</th>
                <th className="p-5 text-right">Delete</th>
              </tr>
            </thead>
            <tbody>
              {outgoing.map(r => (
                <tr key={r._id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-5 font-bold text-primary-700">{r.serviceId?.title}</td>
                  <td className="p-5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${r.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' : r.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="p-5 flex justify-end">
                    <button onClick={() => handleDelete(r._id)} className="text-slate-400 hover:text-red-500 p-2 rounded-lg transition-colors bg-slate-50 hover:bg-red-50">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
        </div>
      </div>
    </div>
  );
};
export default UserRequests;
