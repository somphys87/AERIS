
import React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';
import { 
  ArrowRight, Shield, Zap, Cpu, Battery, Activity, Layers, Database,
  CheckCircle2, Globe, Monitor, ZapOff, X, Satellite, UserCheck, ArrowUpRight
} from 'lucide-react';

export const Home: React.FC = () => {
  const { t, data, language } = useCMS();
  const pageContent = data.pages.home;

  // Assets for Hero Collage
  const heroAssets = [
    { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa', label: 'Satellites' },
    { url: 'https://images.unsplash.com/photo-1614326422335-e1060938367a', label: 'Telescopes' },
    { url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2', label: 'Stations' },
    { url: 'https://images.unsplash.com/photo-1614728263952-84ea206f25ab', label: 'EVA Suits' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Multi-Asset Collage Background */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image Collage Layer */}
        <div className="absolute inset-0 z-0 grid grid-cols-2 md:grid-cols-4 h-full w-full">
          {heroAssets.map((asset, i) => (
            <div key={i} className="relative h-full overflow-hidden border-r border-slate-800/30 last:border-0 group">
              <img 
                src={`${asset.url}?auto=format&fit=crop&q=80&w=1200`} 
                alt={asset.label} 
                className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-70 transition-all duration-1000 scale-105 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors duration-700" />
            </div>
          ))}
          {/* Overlay Effects */}
          <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-slate-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-transparent to-slate-950/90" />
        </div>

        <div className="container mx-auto px-6 relative z-10 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/40 text-cyan-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>{t('hero.badge1')} • {t('hero.badge2')} • {t('hero.badge3')}</span>
              </div>
              
              <div className="space-y-2">
                <p className="font-orbitron text-cyan-400 text-sm md:text-base font-bold tracking-[0.2em] uppercase">
                  {t('hero.fullForm')}
                </p>
                <h1 className="font-orbitron text-4xl lg:text-7xl font-black text-white leading-tight tracking-tight text-glow drop-shadow-2xl">
                  AERIS-<span className="text-cyan-500">Grid</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-100 font-medium max-w-3xl mx-auto">
                  {pageContent.heroTitle[language]}
                </p>
              </div>
            </div>
            
            <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto drop-shadow-lg">
              {pageContent.heroSub[language]}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/demo" className="w-full sm:w-auto px-10 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-2xl shadow-cyan-900/50 flex items-center justify-center group">
                {t('hero.ctaSecondary')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/use-cases" className="w-full sm:w-auto px-10 py-4 bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center">
                Explore Scenarios
              </Link>
            </div>
          </div>
          
          {/* Integrated Metrics Overlay */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
            <div className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col items-center text-center space-y-2 group transition-all hover:bg-white/5">
              <div className="text-5xl font-orbitron font-black text-cyan-400 group-hover:scale-110 transition-transform">99.9%</div>
              <div className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">{t('home.metric1')}</div>
            </div>
            <div className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col items-center text-center space-y-2 group transition-all hover:bg-white/5">
              <div className="text-5xl font-orbitron font-black text-cyan-400 group-hover:scale-110 transition-transform">0</div>
              <div className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">{t('home.metric2')}</div>
            </div>
            <div className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col items-center text-center space-y-2 group transition-all hover:bg-white/5">
              <div className="text-5xl font-orbitron font-black text-cyan-400 group-hover:scale-110 transition-transform">10%</div>
              <div className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">{t('home.metric3')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Satellite Infrastructure Section */}
      <section className="py-24 bg-slate-900/30 relative overflow-hidden">
        <div className="absolute inset-0 tech-grid opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-cyan-500/20 blur-3xl rounded-full opacity-50" />
              <img 
                src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1200" 
                alt="Satellite in Space" 
                className="rounded-3xl border border-slate-800 shadow-2xl relative z-10"
              />
              <div className="absolute bottom-6 right-6 glass-panel p-4 rounded-xl border border-white/10 z-20">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs font-orbitron text-white">ORBITAL GRID ACTIVE</span>
                </div>
              </div>
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Satellite className="text-cyan-500 w-8 h-8" />
              </div>
              <h2 className="font-orbitron text-4xl font-bold text-white tracking-tight">Spacecraft Infrastructure</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Large-aperture satellites and orbital stations require thousands of sensors. AERIS-Grid eliminates the bottleneck of harness mass and wire failure points.
              </p>
              <div className="space-y-4">
                {['Direct structural adhesive application', 'Zero-cable multi-hop routing', 'Radiation-hardened burst telemetry'].map(item => (
                  <div key={item} className="flex items-center space-x-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-6">
                 <Link to="/demo" className="inline-flex items-center px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400 font-bold transition-all group">
                    <span>View Interactive Demo</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Applications Showcase */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-orbitron text-4xl font-bold text-white tracking-tight">Deployment Portfolios</h2>
            <p className="text-slate-400">Battle-tested in the harshest environments known to man.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* App 1: Satellites - Linked to Technology */}
            <Link to="/technology" className="group relative rounded-3xl overflow-hidden aspect-[16/10] border border-white/10 block">
              <img 
                src="https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=1200" 
                alt="Satellite Launch" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 space-y-2 w-full">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-cyan-400 font-orbitron text-xs font-bold uppercase tracking-widest">Deep Space</div>
                    <h3 className="text-2xl font-orbitron font-bold text-white">Satellite Constellations</h3>
                  </div>
                  <ArrowUpRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity mb-1" />
                </div>
                <p className="text-slate-300 text-sm max-w-sm">Weight reduction is profit. Save up to 10% on harness mass for improved payload capacity.</p>
              </div>
            </Link>
            {/* App 2: EVA Suit - Linked to Technology */}
            <Link to="/technology" className="group relative rounded-3xl overflow-hidden aspect-[16/10] border border-white/10 block">
              <img 
                src="https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&q=80&w=1200" 
                alt="Astronaut Suit Detail" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 space-y-2 w-full">
                <div className="flex justify-between items-end">
                   <div>
                      <div className="text-emerald-400 font-orbitron text-xs font-bold uppercase tracking-widest">Life Support</div>
                      <h3 className="text-2xl font-orbitron font-bold text-white">EVA Guardian Patch</h3>
                   </div>
                   <ArrowUpRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity mb-1" />
                </div>
                <p className="text-slate-300 text-sm max-w-sm">A "second-skin" biometrics backup for extravehicular activity. Powered by the human body's thermal delta.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Loop Section with Background Space Visual */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&q=80&w=2000" alt="Space Dust" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <h2 className="font-orbitron text-4xl font-bold text-white tracking-tight">The HSB Core Loop</h2>
            <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Harvest • Store • Burst</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { icon: Battery, title: 'Harvest', desc: 'Thermoelectric generators capture delta-T gradients from sun/shadow transitions.' },
               { icon: Activity, title: 'Store & Sample', desc: 'Ultra-low leakage supercapacitors store energy until threshold wake-up triggers.' },
               { icon: Layers, title: 'Burst & Mesh', desc: 'Telemetry bursts through self-healing nodes to the central avionics gateway.' }
             ].map((step, idx) => (
               <div key={idx} className="relative group">
                 <div className="absolute -inset-2 bg-gradient-to-b from-cyan-500 to-transparent opacity-0 group-hover:opacity-10 transition-opacity rounded-3xl" />
                 <div className="relative p-10 glass-panel rounded-3xl text-center space-y-6 border border-white/5">
                    <div className="w-20 h-20 mx-auto rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                      <step.icon className="w-10 h-10 text-cyan-400" />
                    </div>
                    <h3 className="font-orbitron text-2xl font-bold text-white">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Partners/CTA */}
      <section className="py-24 border-t border-slate-900 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-500/5 blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-6 text-center">
          <div className="mb-12">
            <p className="text-slate-500 uppercase tracking-[0.3em] text-xs font-bold mb-8">Testbeds & Technical Collaborators</p>
            <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
              {['NASA', 'ESA', 'JAXA', 'SpaceX', 'Lockheed'].map(p => (
                <span key={p} className="font-orbitron text-2xl font-black text-white">{p}</span>
              ))}
            </div>
          </div>
          <div className="max-w-4xl mx-auto p-12 glass-panel rounded-3xl border border-cyan-500/20 space-y-8 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-fixed">
             <h2 className="font-orbitron text-4xl font-black text-white">Ready to shed the weight?</h2>
             <p className="text-slate-400 text-xl">Integrate AERIS-Grid into your next orbital structural design.</p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/use-cases" className="inline-flex px-10 py-5 bg-cyan-600 text-white rounded-full font-black text-lg hover:bg-cyan-500 transition-all shadow-xl shadow-cyan-900/40">
                  Explore Mission Portfolios
                </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};
