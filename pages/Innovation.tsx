import React from 'react';
import { useCMS } from '../context/CMSContext';
import { 
  Zap, Shield, Cpu, Activity, ZapOff, CheckCircle2, 
  AlertTriangle, Layers, Info, Satellite, User, Rocket,
  Database, Globe, ArrowRight, Sun, Thermometer, Radio,
  Monitor, Network, Box, RefreshCcw, Flame, Link2, Layout,
  Scale, Workflow, Gauge, Terminal, Battery, Share2, ArrowDown
} from 'lucide-react';

export const Innovation: React.FC = () => {
  const { data } = useCMS();
  // Fallback to empty object if innovation data is missing in older states
  const innovationImages = data.pages.innovation || { 
    problemImage: 'https://placehold.co/550x800/450a0a/ef4444.png?text=Wiring+Challenge&font=orbitron',
    solutionImage: 'https://placehold.co/550x800/083344/06b6d4.png?text=Wireless+Solution&font=orbitron',
    posterImage: 'https://placehold.co/1920x1080/0f172a/06b6d4.png?text=Concept+Visualization&font=orbitron'
  };

  return (
    <div className="pt-32 pb-24 relative overflow-hidden bg-slate-950 min-h-screen">
      {/* Background Ambience */}
      <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-20">
          
          {/* TOP TITLE BAR */}
          <div className="text-center space-y-6 pb-12 border-b border-white/5">
            <h1 className="font-orbitron text-4xl md:text-6xl font-black text-white tracking-tighter">
              AERIS-Grid
            </h1>
            <div className="space-y-4">
              <h2 className="font-orbitron text-xl md:text-2xl font-bold text-slate-200 uppercase tracking-widest">
                Self-Powered Wireless Structural Health Monitoring
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                Replacing heavy wiring with intelligent, self-powered sensor networks.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* SECTION 1 — THE PROBLEM */}
            <div className="space-y-8">
              <div className="p-8 glass-panel rounded-3xl border border-red-500/20 bg-red-950/5 space-y-6 group transition-all hover:border-red-500/40">
                 <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                    <h3 className="font-orbitron text-lg font-bold text-white uppercase tracking-wider">The Wiring Challenge</h3>
                 </div>
                 
                 <div className="relative aspect-[11/16] rounded-2xl overflow-hidden bg-slate-900 border border-white/5 group-hover:border-red-500/30 transition-colors">
                    <img 
                      src={innovationImages.problemImage} 
                      alt="Wiring Complexity Problem" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-red-400 font-mono text-sm uppercase tracking-wider font-bold">Legacy Harness Architecture</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Scale, text: "Adds 5-10% mass" },
                      { icon: ZapOff, text: "Single point of failure" },
                      { icon: RefreshCcw, text: "Hard to repair" },
                      { icon: Layers, text: "Scalability limits" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <item.icon className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-slate-400">{item.text}</span>
                      </div>
                    ))}
                 </div>
              </div>
            </div>

            {/* SECTION 2 — THE SOLUTION */}
            <div className="space-y-8">
              <div className="p-8 glass-panel rounded-3xl border border-cyan-500/20 bg-cyan-950/5 space-y-6 group transition-all hover:border-cyan-500/40">
                 <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-cyan-500" />
                    <h3 className="font-orbitron text-lg font-bold text-white uppercase tracking-wider">The Wireless Solution</h3>
                 </div>

                 <div className="relative aspect-[11/16] rounded-2xl overflow-hidden bg-slate-900 border border-white/5 group-hover:border-cyan-500/30 transition-colors">
                    <img 
                      src={innovationImages.solutionImage} 
                      alt="Wireless Mesh Solution" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-cyan-400 font-mono text-sm uppercase tracking-wider font-bold">AERIS-Grid Intelligent Mesh</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Battery, text: "Self-powered (No Battery)" },
                      { icon: Link2, text: "Zero cabling" },
                      { icon: Network, text: "Self-healing mesh" },
                      { icon: Cpu, text: "Smart Sensing" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <item.icon className="w-4 h-4 text-cyan-500" />
                        <span className="text-sm text-slate-400">{item.text}</span>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>

          {/* SECTION 3 — HOW IT WORKS (Block Diagram) */}
          <div className="space-y-12 py-12 border-t border-b border-white/5">
             <div className="text-center">
                <h3 className="font-orbitron text-3xl font-bold text-white">System Architecture</h3>
                <p className="text-slate-400 mt-2">The energy-autonomous telemetry pipeline.</p>
             </div>
             
             <div className="relative p-10 glass-panel rounded-[3rem] overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/50" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                  
                  {/* Step 1 */}
                  <div className="flex flex-col items-center text-center space-y-4 max-w-[200px]">
                     <div className="w-20 h-20 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                        <Flame className="w-8 h-8 text-orange-500" />
                     </div>
                     <div>
                       <h4 className="font-orbitron text-sm font-bold text-white uppercase">Harvest</h4>
                       <p className="text-xs text-slate-400 mt-2">TEG converts ΔT to µW</p>
                     </div>
                  </div>

                  <ArrowRight className="text-slate-600 hidden lg:block" />
                  <ArrowDown className="text-slate-600 lg:hidden" />

                  {/* Step 2 */}
                  <div className="flex flex-col items-center text-center space-y-4 max-w-[200px]">
                     <div className="w-20 h-20 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center">
                        <Zap className="w-8 h-8 text-yellow-500" />
                     </div>
                     <div>
                       <h4 className="font-orbitron text-sm font-bold text-white uppercase">Manage</h4>
                       <p className="text-xs text-slate-400 mt-2">PMIC + Supercap Buffer</p>
                     </div>
                  </div>

                  <ArrowRight className="text-slate-600 hidden lg:block" />
                  <ArrowDown className="text-slate-600 lg:hidden" />

                  {/* Step 3 */}
                  <div className="flex flex-col items-center text-center space-y-4 max-w-[200px]">
                     <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                        <Activity className="w-8 h-8 text-emerald-500" />
                     </div>
                     <div>
                       <h4 className="font-orbitron text-sm font-bold text-white uppercase">Sense</h4>
                       <p className="text-xs text-slate-400 mt-2">Strain / Temp / Rad</p>
                     </div>
                  </div>

                  <ArrowRight className="text-slate-600 hidden lg:block" />
                  <ArrowDown className="text-slate-600 lg:hidden" />

                  {/* Step 4 */}
                  <div className="flex flex-col items-center text-center space-y-4 max-w-[200px]">
                     <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                        <Radio className="w-8 h-8 text-cyan-500" />
                     </div>
                     <div>
                       <h4 className="font-orbitron text-sm font-bold text-white uppercase">Mesh</h4>
                       <p className="text-xs text-slate-400 mt-2">Self-healing RF Hops</p>
                     </div>
                  </div>

                  <ArrowRight className="text-slate-600 hidden lg:block" />
                  <ArrowDown className="text-slate-600 lg:hidden" />

                  {/* Step 5 */}
                  <div className="flex flex-col items-center text-center space-y-4 max-w-[200px]">
                     <div className="w-20 h-20 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                        <Terminal className="w-8 h-8 text-purple-500" />
                     </div>
                     <div>
                       <h4 className="font-orbitron text-sm font-bold text-white uppercase">Gateway</h4>
                       <p className="text-xs text-slate-400 mt-2">Export to Avionics</p>
                     </div>
                  </div>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
             {/* SECTION 4 — WHY IT MATTERS */}
             <div className="lg:col-span-1 space-y-6">
                <h3 className="font-orbitron text-xl font-bold text-white uppercase tracking-widest border-l-4 border-cyan-500 pl-4">Impact</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-900 rounded-xl border border-white/5">
                     <div className="text-2xl font-black text-white">5-10%</div>
                     <div className="text-xs text-slate-500 uppercase font-bold">Mass Reduction</div>
                  </div>
                  <div className="p-4 bg-slate-900 rounded-xl border border-white/5">
                     <div className="text-2xl font-black text-white">99.99%</div>
                     <div className="text-xs text-slate-500 uppercase font-bold">Data Reliability</div>
                  </div>
                  <div className="p-4 bg-slate-900 rounded-xl border border-white/5">
                     <div className="text-2xl font-black text-white">∞</div>
                     <div className="text-xs text-slate-500 uppercase font-bold">Runtime (Self-Powered)</div>
                  </div>
                </div>
             </div>

             {/* SECTION 5 — EVA APPLICATION */}
             <div className="lg:col-span-2 p-8 glass-panel rounded-3xl border border-emerald-500/20 bg-emerald-950/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                   <User className="w-32 h-32 text-emerald-500" />
                </div>
                <div className="relative z-10 space-y-6">
                   <div className="flex items-center space-x-3">
                      <Shield className="w-6 h-6 text-emerald-500" />
                      <h3 className="font-orbitron text-2xl font-bold text-white uppercase">EVA Guardian Patch</h3>
                   </div>
                   <p className="text-slate-300 text-lg max-w-lg">
                      A self-powered patch providing redundant biometric and leak monitoring during spacewalks—operating independently from the main suit power system.
                   </p>
                   <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                         <Thermometer className="w-4 h-4 text-emerald-500" />
                         <span className="text-sm font-bold text-emerald-400">Biometrics</span>
                      </div>
                      <div className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                         <AlertTriangle className="w-4 h-4 text-emerald-500" />
                         <span className="text-sm font-bold text-emerald-400">Leak Detect</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* SECTION 6 — CONCEPT VISUALIZATION (POSTER) */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
                <Globe className="w-6 h-6 text-cyan-500" />
                <h3 className="font-orbitron text-lg font-bold text-white uppercase tracking-wider">Concept Visualization</h3>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 group bg-slate-900">
                <img 
                  src={innovationImages.posterImage} 
                  alt="Concept Visualization" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
                    <p className="text-slate-300 text-sm md:text-base max-w-xl">
                      Orbital infrastructure empowered by autonomous sensing networks.
                    </p>
                </div>
            </div>
          </div>

          {/* SECTION 7 — SUMMARY STRIP */}
          <div className="p-12 bg-gradient-to-r from-cyan-900/20 to-slate-900 rounded-[2rem] border border-cyan-500/20 text-center">
             <h3 className="font-orbitron text-2xl font-bold text-white leading-tight">
               "AERIS-Grid replaces heavy wiring with <span className="text-cyan-400">intelligent, self-powered sensing</span>—making spacecraft safer, lighter, and smarter."
             </h3>
          </div>

        </div>
      </div>
    </div>
  );
};