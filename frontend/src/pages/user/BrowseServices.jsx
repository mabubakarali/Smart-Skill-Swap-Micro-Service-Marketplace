import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Search, Mic, Briefcase } from 'lucide-react';

const BrowseServices = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data));
  }, []);

  const fetchServices = () => {
    let query = [];
    if (search) query.push(`search=${search}`);
    if (categoryFilter) query.push(`categoryId=${categoryFilter}`);
    const qs = query.length ? `?${query.join('&')}` : '';
    api.get(`/services${qs}`).then(res => setServices(res.data));
  };

  useEffect(() => {
    fetchServices();
    // eslint-disable-next-line
  }, [search, categoryFilter]);

  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Text-to-speech is not supported in this browser version.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsListening(true);
    recognition.onspeechend = () => setIsListening(false);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setSearch(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    
    recognition.start();
  };

  const handleRequestService = async (serviceId) => {
    if(!window.confirm('Send a connection request to the owner of this service?')) return;
    try {
      await api.post('/requests', { serviceId });
      alert('Request dispatched successfully!');
    } catch(err) {
      alert(err.response?.data?.message || 'Error executing request.');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Browse Marketplace</h1>
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className={`bg-white flex-1 p-2.5 px-4 rounded-xl shadow-sm border ${isListening ? 'border-primary-500 ring-2 ring-primary-100 shadow-primary-500/10' : 'border-slate-200'} flex items-center gap-3 transition-all`}>
          <Search className="text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search micro-services..." 
            className="w-full bg-transparent outline-none text-slate-700 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={handleVoiceSearch} className={`p-2.5 rounded-full transition-colors flex items-center gap-2 font-medium text-sm ${isListening ? 'bg-red-50 text-red-500 animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-primary-600'}`} title="Use Web Speech API Voice Search">
            <Mic size={16} /> 
            <span className="hidden sm:inline">{isListening ? 'Listening...' : 'Voice'}</span>
          </button>
        </div>
        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-white md:w-1/3 p-3 px-4 rounded-xl shadow-sm border border-slate-200 outline-none text-slate-700 font-medium transition-shadow focus-within:shadow-md cursor-pointer"
        >
          <option value="">All Categories</option>
          {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.filter(s => s.status === 'active').map(s => (
          <div key={s._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-primary-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-100">{s.categoryId?.name}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight group-hover:text-primary-600 transition-colors">{s.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-3 mb-4 leading-relaxed">{s.description}</p>
            </div>
            <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between mt-auto">
              {s.userId && (
                <div className="flex items-center gap-3">
                  <img src={s.userId.avatar} alt="User avatar" className="w-9 h-9 rounded-full border border-slate-200 shadow-sm bg-white" />
                  <span className="text-sm font-bold text-slate-700">{s.userId.name}</span>
                </div>
              )}
              <button onClick={() => handleRequestService(s._id)} className="bg-slate-900 text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-primary-600 transition-colors shadow-sm">
                Request
              </button>
            </div>
          </div>
        ))}
      </div>
      {services.length === 0 && (
         <div className="text-center p-16 bg-white rounded-2xl border border-dashed border-slate-300">
           <Briefcase className="mx-auto text-slate-300 mb-4" size={48} />
           <h3 className="text-xl font-bold text-slate-700 mb-2">No active services match</h3>
           <p className="text-slate-500 font-medium">Try adjusting your category configurations or clearing text inputs.</p>
         </div>
      )}
    </div>
  );
};
export default BrowseServices;
