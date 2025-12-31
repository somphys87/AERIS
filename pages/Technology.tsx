import React from 'react';
import { useCMS } from '../context/CMSContext';
import { Cpu, Zap, Radio, Shield, Database, Activity, Thermometer, Box, Sun, ArrowRight, ZapOff, Layers, Battery, Gauge, ArrowUpRight } from 'lucide-react';

export const Technology: React.FC = () => {
  const { data } = useCMS();
  // Fallback for technology page data if not present in CMS yet
  const techData = data.pages.technology || {
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2100'
  };

  return (
    <div className="pt-32 pb-24 relative overflow-hidden bg-slate-950 min-h-screen">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-24">
          
          {/* Header */}
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/40 text-cyan-400 text-[10px] font-bold uppercase tracking-widest">
              <span>Technical Brief 01-A</span>
            </div>
            <h1 className="font-orbitron text-5xl md:text-6xl font-black text-white tracking-tight">Core Architecture</h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto">
              The physics behind AERIS-Grid: Converting raw orbital thermodynamics into persistent structural intelligence.
            </p>
          </div>

          {/* Hero Image (23:15 Ratio) */}
          <div className="relative w-full aspect-[23/15] rounded-3xl overflow-hidden border border-white/10 group shadow-2xl shadow-cyan-900/10">
             <div className="absolute inset-0 bg-slate-900 animate-pulse" />
             <img 
               src={techData.heroImage} 
               alt="Technology Architecture Visualization" 
               className="relative z-10 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>

          {/* TEG Power Logic Diagram Section */}
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-6">
              <div className="space-y-2">
                <h2 className="font-orbitron text-2xl font-bold text-white uppercase tracking-wider">TEG Power Logic</h2>
                <p className="text-slate-400 text-sm font-mono max-w-lg">
                  The HSB (Harvest-Store-Burst) cycle allows for indefinite autonomous operation by buffering microwatts into milliwatt-bursts.
                </p>
              </div>
              <div className="flex items-center space-x-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/50 px-4 py-2 rounded-full border border-white/5">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  <span>Thermal Input</span>
                </div>
                <ArrowRight className="w-3 h-3 text-slate-600" />
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                  <span>RF Output</span>
                </div>
              </div>
            </div>

            {/* Interactive Diagram UI */}
            <div className="relative p-8 md:p-16 glass-panel rounded-[3rem] border border-cyan-500/20 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                
                {/* Stage 1: Thermal Delta */}
                <div className="space-y-6 flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center relative transition-all duration-500 group-hover:bg-orange-500/20 group-hover:scale-105">
                    <Sun className="w-10 h-10 text-orange-400" />
                    <div className="absolute top-2 right-2 text-[10px] font-mono text-orange-300 font-bold">ΔT</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-white">1</span>
                      <h4 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider">Thermal Gradient</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed px-2">
                      Orbital heating/cooling creates a temperature delta (ΔT > 5K) across the spacecraft skin.
                    </p>
                  </div>
                </div>

                {/* Connector 1 */}
                <div className="hidden md:flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-slate-700" />
                </div>

                {/* Stage 2: PMIC Boost */}
                <div className="space-y-6 flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center relative transition-all duration-500 group-hover:bg-cyan-500/20 group-hover:scale-105">
                    <Zap className="w-10 h-10 text-cyan-400" />
                    <div className="absolute top-2 right-2 text-[10px] font-mono text-cyan-300 font-bold">mV→V</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-white">2</span>
                      <h4 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider">PMIC Regulation</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed px-2">
                      Ultra-low voltage boost converter steps up 20mV TEG output to useable 3.3V logic levels.
                    </p>
                  </div>
                </div>

                {/* Connector 2 */}
                <div className="hidden md:flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-slate-700" />
                </div>

                {/* Stage 3: Supercap Buffer */}
                <div className="space-y-6 flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative transition-all duration-500 group-hover:bg-emerald-500/20 group-hover:scale-105">
                    <Battery className="w-10 h-10 text-emerald-400 rotate-90" />
                    <div className="absolute top-2 right-2 text-[10px] font-mono text-emerald-300 font-bold">CAP</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-white">3</span>
                      <h4 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider">Supercap Storage</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed px-2">
                      Energy accumulates in leakage-proof supercapacitors until voltage threshold (Vth) triggers wake-up.
                    </p>
                  </div>
                </div>

                {/* Connector 3 */}
                <div className="hidden md:flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-slate-700" />
                </div>

                {/* Stage 4: Burst Telemetry */}
                <div className="space-y-6 flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center relative transition-all duration-500 group-hover:bg-purple-500/20 group-hover:scale-105">
                    <Radio className="w-10 h-10 text-purple-400" />
                    <div className="absolute top-2 right-2 text-[10px] font-mono text-purple-300 font-bold">RF</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-white">4</span>
                      <h4 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider">Burst Telemetry</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed px-2">
                      System wakes for &lt;20ms to sample sensors and blast encrypted data packet to the mesh.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Flow Animation Line */}
              <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 hidden md:block pointer-events-none z-0 px-24">
                 <div className="w-full h-[1px] bg-slate-800">
                    <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-sm animate-[moveX_3s_linear_infinite]" />
                 </div>
              </div>
            </div>
          </div>

          {/* Detailed Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 glass-panel rounded-3xl space-y-6 group hover:border-cyan-500/30 transition-all">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
                  <Activity className="text-cyan-400" />
                </div>
                <h3 className="font-orbitron font-bold text-xl text-white">Duty Cycling</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Rather than continuous power draw, AERIS-Grid operates in ultra-low-power sleep states (nA range), waking only when the supercapacitor charge is sufficient for a transmission event.
              </p>
              <div className="space-y-3 pt-4 font-mono">
                <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
                  <span>Active Duty Cycle</span>
                  <span className="text-cyan-400">0.02%</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[2%] h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]" />
                </div>
              </div>
            </div>

            <div className="p-8 glass-panel rounded-3xl space-y-6 group hover:border-emerald-500/30 transition-all">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                  <Shield className="text-emerald-400" />
                </div>
                <h3 className="font-orbitron font-bold text-xl text-white">Radiation Hardening</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Silicon-on-Insulator (SoI) processes combined with triple-modular redundancy (TMR) at the gate level protect against Single Event Upsets (SEU) in LEO and GEO environments.
              </p>
              <div className="flex items-center space-x-2 px-3 py-1 bg-emerald-900/20 border border-emerald-500/20 rounded-lg w-fit">
                <CheckCircle className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">TID Resistance: 100 kRad</span>
              </div>
            </div>
          </div>

          {/* Sensor Capabilities */}
          <div className="space-y-12 pt-12">
            <h2 className="font-orbitron text-3xl font-bold text-white border-l-4 border-cyan-500 pl-6">Sensor Capabilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Activity, label: 'Strain & Vibration', spec: '24-bit ADCs' },
                { icon: Thermometer, label: 'Thermal Mapping', spec: '±0.1°C precision' },
                { icon: Shield, label: 'Radiation Dosage', spec: 'Si-diode integrated' },
                { icon: Database, label: 'Acoustic Leak', spec: 'Ultrasonic burst' },
                { icon: Box, label: 'Impact Detection', spec: 'MEMS Shock' },
                { icon: ArrowUpRight, label: 'Vector Magnetometer', spec: '3-Axis Fluxgate' }
              ].map((s, idx) => (
                <div key={idx} className="p-6 border border-slate-800 bg-slate-900/40 rounded-2xl space-y-3 group hover:border-cyan-500/30 hover:bg-slate-900/60 transition-all">
                  <s.icon className="text-cyan-400 w-6 h-6 group-hover:scale-110 transition-transform" />
                  <h4 className="font-orbitron text-sm font-bold text-white">{s.label}</h4>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">{s.spec}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes moveX {
          from { transform: translateX(-100%); }
          to { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);