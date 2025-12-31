import React from 'react';
import { useCMS } from '../context/CMSContext';
import { Linkedin, Github, ExternalLink } from 'lucide-react';

export const Team: React.FC = () => {
  const { data, language } = useCMS();
  const teamMembers = data.team;

  return (
    <div className="pt-32 pb-24 relative overflow-hidden min-h-screen">
      {/* Background Ambience */}
      <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/40 text-cyan-400 text-[10px] font-bold uppercase tracking-widest">
              <span>Section 04 • Personnel</span>
            </div>
            <h1 className="font-orbitron text-5xl font-black text-white tracking-tight">Mission Crew</h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              The multidisciplinary team architecting the next generation of orbital integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex flex-col items-center group">
                {/* Image Container */}
                <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden rounded-2xl bg-slate-900 border border-white/10 group-hover:border-cyan-500/50 transition-all duration-500 shadow-2xl shadow-black/50">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Social Overlay */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                     <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-center px-6 text-sm mb-4 leading-relaxed">
                          {member.bio[language]}
                        </p>
                        <div className="flex justify-center space-x-4">
                          <a href={member.linkedin} className="p-2 bg-white/10 hover:bg-cyan-500 rounded-full text-white transition-colors">
                            <Linkedin className="w-5 h-5" />
                          </a>
                          <a href="#" className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <Github className="w-5 h-5" />
                          </a>
                        </div>
                     </div>
                  </div>
                </div>

                {/* Typography */}
                <div className="mt-8 text-center space-y-2">
                  <h3 className="font-orbitron text-2xl font-bold text-white uppercase tracking-wider group-hover:text-cyan-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em]">
                    {member.role[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};