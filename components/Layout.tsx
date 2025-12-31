import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';
import { 
  Menu, X, Globe, ChevronRight, 
  Linkedin, Twitter, Github, Youtube, ArrowUpRight,
  ShieldCheck, Zap, Cpu
} from 'lucide-react';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useCMS();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.innovation'), href: '/innovation' },
    { name: t('nav.technology'), href: '/technology' },
    { name: t('nav.useCases'), href: '/use-cases' },
    { name: t('nav.demo'), href: '/demo' },
    { name: t('nav.team'), href: '/team' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-lg border-b border-slate-800' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-cyan-500/20">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <span className="font-orbitron text-xl font-bold tracking-tighter text-white">AERIS-<span className="text-cyan-400">Grid</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${location.pathname === link.href ? 'text-cyan-400' : 'text-slate-300'}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center space-x-6">
          <button 
            onClick={() => setLanguage(language === 'en' ? 'ko' : 'en')}
            className="flex items-center space-x-1 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{language}</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-slate-950 z-40 p-6 flex flex-col space-y-6">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-2xl font-orbitron text-slate-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6 border-t border-slate-800 flex justify-between items-center">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ko' : 'en')}
              className="flex items-center space-x-2 text-slate-300"
            >
              <Globe />
              <span className="uppercase">{language}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  const { t, language } = useCMS();
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Cpu className="text-cyan-500 w-6 h-6" />
              <span className="font-orbitron text-xl font-bold tracking-tighter">AERIS-<span className="text-cyan-400">Grid</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-widest">{t('footer.quickLinks')}</h4>
            <ul className="space-y-4">
              {['innovation', 'technology', 'useCases', 'demo', 'team'].map(key => (
                <li key={key}>
                  <Link to={`/${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`} className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-widest">{t('footer.contact')}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>Space Innovation Labs</li>
              <li>Seoul, South Korea, 06506</li>
              <li className="pt-4">
                <a href="mailto:sylshine08@gmail.com" className="text-cyan-400 hover:underline">sylshine08@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} AERIS-Grid Technologies. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>Secure Protocol V4.2 Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};