import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Camera, Film, Compass, Award } from 'lucide-react';

const Navbar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height to make navbar compact
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'showcase', label: 'Showcase' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav 
      className={`fixed left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl rounded-2xl border transition-all duration-500 ${
        isScrolled 
          ? 'top-2 py-2 glass-panel bg-obsidian-950/85 shadow-cyan-500/5 border-cyan-500/20' 
          : 'top-5 py-4 glass-panel border-white/10 shadow-black/60'
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => { setActivePage('home'); setIsOpen(false); }}
            className="flex items-center space-x-2.5 cursor-pointer group select-none"
          >
            <motion.div 
              whileHover={{ rotate: -15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="p-2 rounded-xl flex items-center justify-center bg-gradient-to-tr from-cyber-pink to-cyber-cyan shadow-lg shadow-cyber-cyan/10 border border-white/10"
            >
              <Camera className="w-5 h-5 text-black stroke-[2.5px]" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-display font-black tracking-widest text-lg md:text-xl text-white group-hover:text-cyber-cyan transition-colors duration-300">
                RISHIN
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-cyber-pink font-bold">
                Visual Studio
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-1 p-1 bg-white/5 rounded-full border border-white/5">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`relative px-4 py-1.5 rounded-full font-display text-xs font-bold tracking-wider uppercase transition-colors duration-300 cursor-pointer ${
                      isActive ? 'text-black font-extrabold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-pink shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Glowing CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(236,72,153,0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActivePage('contact')}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-pink-500 to-cyber-pink text-white font-bold text-xs uppercase tracking-widest cursor-pointer shadow-md shadow-pink-500/20 border border-white/10"
            >
              Hire Me
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors duration-300"
            >
              {isOpen ? <X className="h-5 w-5 text-cyber-cyan" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2 mt-2 border-t border-white/5">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePage(item.id);
                      setIsOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-display text-xs font-bold tracking-wide uppercase transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-r from-cyan-950/40 to-pink-950/40 text-cyan-400 border border-cyan-500/20 shadow-inner' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {item.id === 'home' && <Compass className="w-4 h-4 text-cyber-cyan" />}
                      {item.id === 'showcase' && <Film className="w-4 h-4 text-cyber-pink" />}
                      {item.id === 'about' && <Camera className="w-4 h-4 text-cyber-cyan" />}
                      {item.id === 'contact' && <Award className="w-4 h-4 text-cyber-pink" />}
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}
              
              <button
                onClick={() => {
                  setActivePage('contact');
                  setIsOpen(false);
                }}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-cyber-pink text-white font-bold text-xs uppercase tracking-widest text-center shadow-lg shadow-cyan-500/25 border border-white/10"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
