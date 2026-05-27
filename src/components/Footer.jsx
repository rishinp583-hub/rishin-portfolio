import React from 'react';
import { Mail, Phone, Camera, Heart } from 'lucide-react';

// Custom inline SVG icons since lucide v1.0+ removed brand icons
const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const Footer = ({ setActivePage }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-white/5 bg-obsidian-950 mt-auto overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-glow-purple opacity-20 pointer-events-none" />
      
      {/* Hexagon grid helper */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-tr from-cyber-purple to-cyber-cyan rounded-lg flex items-center justify-center">
                <Camera className="w-4 h-4 text-black" />
              </div>
              <span className="font-display font-black tracking-widest text-lg text-white">RISHIN</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Capturing moments in their rawest, most cinematic forms. 2+ years of professional photography, cinematography, and editing. Based in Kerala, India.
            </p>
            <div className="flex space-x-4 pt-2">
              {/* Facebook Link */}
              <a 
                href="https://www.facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                title="RISHIN Photography"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 shadow-sm"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              {/* Instagram placeholder link */}
              <a 
                href="https://www.instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-purple-400 hover:bg-purple-500/10 border border-white/5 hover:border-purple-500/30 transition-all duration-300 shadow-sm"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              {/* Youtube / Video portfolio link */}
              <a 
                href="https://www.youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-pink-400 hover:bg-pink-500/10 border border-white/5 hover:border-pink-500/30 transition-all duration-300 shadow-sm"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold tracking-wider uppercase text-sm mb-4">Navigation</h3>
            <ul className="space-y-2">
              {['Home', 'Showcase', 'About', 'Contact'].map((page) => (
                <li key={page}>
                  <button 
                    onClick={() => setActivePage(page.toLowerCase())}
                    className="text-slate-400 hover:text-cyan-400 text-sm transition-colors duration-300 font-medium cursor-pointer"
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-display font-semibold tracking-wider uppercase text-sm mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li>
                <a 
                  href="mailto:rishinp583@gmail.com"
                  className="flex items-center space-x-3 text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm group"
                >
                  <Mail className="w-4 h-4 text-cyber-cyan group-hover:animate-pulse" />
                  <span className="truncate">rishinp583@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:9995688203"
                  className="flex items-center space-x-3 text-slate-400 hover:text-purple-400 transition-colors duration-300 text-sm group"
                >
                  <Phone className="w-4 h-4 text-cyber-purple group-hover:animate-pulse" />
                  <span>+91 99956 88203</span>
                </a>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="font-mono text-xs uppercase tracking-wider text-slate-500"> Kerala, India </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs font-mono">
            &copy; {currentYear} RISHIN Photography. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs flex items-center gap-1 font-mono">
            Designed with <Heart className="w-3.5 h-3.5 text-cyber-pink fill-cyber-pink animate-pulse" /> for Rishinraj P
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
