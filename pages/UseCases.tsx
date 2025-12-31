
import React from 'react';
import { Shield, Target, User, Satellite, Activity, AlertTriangle } from 'lucide-react';

export const UseCases: React.FC = () => {
  return (
    <div className="pt-32 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-24">
          <div className="space-y-4 text-center">
            <h1 className="font-orbitron text-5xl font-black text-white tracking-tight">Mission Portfolios</h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Deployment scenarios from deep-space satellites to the outer layers of astronaut life support.
            </p>
          </div>

          {/* Satellite / Telescope Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
                <Satellite className="text-cyan-400 w-8 h-8" />
              </div>
              <h2 className="font-orbitron text-3xl font-bold text-white">Spacecraft Structures</h2>
              <p className="text-slate-400 leading-relaxed">
                Large-aperture telescopes and high-throughput satellites suffer from harness mass penalties. AERIS-Grid patches apply directly to trusses and booms to monitor thermals and strain without adding kilograms of wiring.
              </p>
              <ul className="space-y-3">
                {['Retrofit-ready for legacy modules', 'Real-time thermal gradient mapping', 'Micrometeoroid impact localization'].map(item => (
                  <li key={item} className="flex items-center space-x-3 text-sm text-slate-300">
                    <div className="w-1 h-1 rounded-full bg-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-cyan-500/10 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <img 
                src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1200" 
                className="rounded-3xl border border-slate-800 relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                alt="Satellite in Orbit"
              />
            </div>
          </div>

          {/* EVA Guardian Patch Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative group">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <img 
                src="https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&q=80&w=1200" 
                className="rounded-3xl border border-slate-800 relative z-10"
                alt="Astronaut Close-up"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-flex p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                <User className="text-emerald-400 w-8 h-8" />
              </div>
              <h2 className="font-orbitron text-3xl font-bold text-white">EVA Guardian Patch</h2>
              <p className="text-slate-400 leading-relaxed">
                A "second-skin" backup for Extravehicular Activity suits. If primary telemetry fails, this self-powered, read-only patch transmits critical biometrics and suit-integrity data directly to the station gateway.
              </p>
              <div className="p-6 glass-panel rounded-2xl border border-emerald-500/20 space-y-4">
                 <div className="flex items-center space-x-3 text-emerald-400">
                   <AlertTriangle className="w-5 h-5" />
                   <span className="font-bold text-xs uppercase tracking-widest font-orbitron">Fail-Safe Protocol</span>
                 </div>
                 <p className="text-xs text-slate-300">
                   Powered entirely by the temperature delta between the astronaut's body and the vacuum of space. Requires zero battery charge.
                 </p>
              </div>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="p-12 glass-panel rounded-[3rem] border border-white/5 bg-slate-900/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="text-center space-y-2">
                 <div className="text-4xl font-orbitron font-black text-white">5-10%</div>
                 <p className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500">Harness Mass Saved</p>
               </div>
               <div className="text-center space-y-2">
                 <div className="text-4xl font-orbitron font-black text-white">&lt;0.5mm</div>
                 <p className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500">Patch Thickness</p>
               </div>
               <div className="text-center space-y-2">
                 <div className="text-4xl font-orbitron font-black text-white">20 yr</div>
                 <p className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500">Deployment Life</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
