
import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { 
  LayoutDashboard, Settings, Users, Image as ImageIcon,
  Save, Trash2, Plus, LogOut, ChevronRight
} from 'lucide-react';

export const Admin: React.FC = () => {
  const { data, updateData } = useCMS();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'team' | 'settings'>('team');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') setIsAuthenticated(true);
    else alert('Invalid credentials');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
        <form onSubmit={handleLogin} className="w-full max-w-md p-8 glass-panel rounded-3xl space-y-6">
          <div className="text-center space-y-2">
            <h1 className="font-orbitron text-2xl font-bold text-white">Command Center</h1>
            <p className="text-slate-400 text-sm">Authorized Personnel Only</p>
          </div>
          <input 
            type="password" 
            placeholder="System Key"
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold transition-all">
            Access Terminal
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-900 p-6 flex flex-col space-y-4">
        <button 
          onClick={() => setActiveTab('team')}
          className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'team' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:bg-slate-900'}`}
        >
          <Users className="w-5 h-5" />
          <span className="font-medium">Team</span>
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:bg-slate-900'}`}
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
        <div className="mt-auto pt-6 border-t border-slate-900">
           <button onClick={() => setIsAuthenticated(false)} className="flex items-center space-x-3 text-slate-500 hover:text-red-400">
              <LogOut className="w-5 h-5" />
              <span>Disconnect</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto no-scrollbar">
        <div className="max-w-5xl mx-auto space-y-8">
           <div className="flex justify-between items-center">
              <h2 className="font-orbitron text-3xl font-bold text-white capitalize">{activeTab} Management</h2>
              <button className="flex items-center space-x-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg border border-slate-800 transition-all">
                <Plus className="w-4 h-4" />
                <span>Add New</span>
              </button>
           </div>

           {activeTab === 'team' && (
             <div className="grid gap-4">
               {data.team.map(member => (
                 <div key={member.id} className="p-4 glass-panel rounded-2xl flex items-center justify-between group">
                   <div className="flex items-center space-x-4">
                     <img src={member.image} className="w-12 h-12 rounded-lg object-cover" />
                     <div>
                       <h4 className="font-bold text-white">{member.name}</h4>
                       <p className="text-xs text-slate-500 uppercase tracking-widest">{member.role.en}</p>
                     </div>
                   </div>
                   <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-cyan-400"><Settings className="w-4 h-4" /></button>
                     <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                   </div>
                 </div>
               ))}
             </div>
           )}

           {activeTab === 'settings' && (
             <div className="glass-panel p-8 rounded-3xl space-y-8">
               <div className="grid grid-cols-2 gap-8">
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 uppercase">Site Name</label>
                   <input className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-white" defaultValue={data.settings.logo} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 uppercase">Primary Color</label>
                   <div className="flex space-x-2">
                     <input type="color" className="bg-transparent" defaultValue={data.settings.primaryColor} />
                     <input className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-white" defaultValue={data.settings.primaryColor} />
                   </div>
                 </div>
               </div>
               <div className="flex justify-end">
                 <button className="flex items-center space-x-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold shadow-lg shadow-cyan-900/40">
                   <Save className="w-4 h-4" />
                   <span>Apply Changes</span>
                 </button>
               </div>
             </div>
           )}
        </div>
      </main>
    </div>
  );
};
