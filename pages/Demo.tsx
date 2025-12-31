
import React from 'react';
import { Activity, Zap, Cpu, Play } from 'lucide-react';

export const Demo: React.FC = () => {
  return (
    <div className="pt-32 pb-24 relative overflow-hidden bg-slate-950 min-h-screen">
       {/* Background Ambience */}
       <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

       <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto space-y-12 text-center">
             
             {/* Header */}
             <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/40 text-cyan-400 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">
                   <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                   <span>System Demonstration</span>
                </div>
                <h1 className="font-orbitron text-4xl md:text-6xl font-black text-white tracking-tight text-glow">
                   See It In Action
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                   Watch the AERIS-Grid structural health monitoring system operating in real-time.
                </p>
             </div>

             {/* Video Player */}
             <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-cyan-900/20 group bg-black">
                {/* Glow Effect behind video */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-1000" />
                
                <iframe 
                   className="relative z-10 w-full h-full"
                   src="https://www.youtube.com/embed/fdELVCg2Ank?rel=0&modestbranding=1"
                   title="AERIS-Grid Demo"
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                   allowFullScreen
                />
             </div>

             {/* Info Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-6 glass-panel rounded-2xl border border-white/5 space-y-4 hover:border-cyan-500/30 transition-colors group">
                   <div className="p-3 bg-cyan-500/10 rounded-xl w-fit text-cyan-400 group-hover:scale-110 transition-transform"><Activity size={24} /></div>
                   <div>
                      <h3 className="font-orbitron font-bold text-white text-lg">Real-time Sensing</h3>
                      <p className="text-sm text-slate-400 mt-2">Live data stream visualization of structural strain and thermal gradients across the mesh.</p>
                   </div>
                </div>
                
                <div className="p-6 glass-panel rounded-2xl border border-white/5 space-y-4 hover:border-emerald-500/30 transition-colors group">
                   <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400 group-hover:scale-110 transition-transform"><Zap size={24} /></div>
                   <div>
                      <h3 className="font-orbitron font-bold text-white text-lg">Self-Powered</h3>
                      <p className="text-sm text-slate-400 mt-2">Operating entirely on harvested ambient thermal energy. No batteries required.</p>
                   </div>
                </div>

                <div className="p-6 glass-panel rounded-2xl border border-white/5 space-y-4 hover:border-purple-500/30 transition-colors group">
                   <div className="p-3 bg-purple-500/10 rounded-xl w-fit text-purple-400 group-hover:scale-110 transition-transform"><Cpu size={24} /></div>
                   <div>
                      <h3 className="font-orbitron font-bold text-white text-lg">Edge Processing</h3>
                      <p className="text-sm text-slate-400 mt-2">On-node data reduction minimizes transmission bandwidth and maximizes efficiency.</p>
                   </div>
                </div>
             </div>

          </div>
       </div>
    </div>
  );
};
