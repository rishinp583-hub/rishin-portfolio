import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle, Database } from 'lucide-react';

// Custom Facebook inline SVG icon to solve lucide v1.0+ brand removals
const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const contactOptions = [
    {
      icon: <Mail className="w-5 h-5 text-cyber-cyan" />,
      label: "Secure Transmission Email",
      value: "rishinp583@gmail.com",
      link: "mailto:rishinp583@gmail.com",
      hoverClass: "hover:border-cyan-500/30"
    },
    {
      icon: <Phone className="w-5 h-5 text-cyber-purple" />,
      label: "Direct Comm Line",
      value: "+91 99956 88203",
      link: "tel:9995688203",
      hoverClass: "hover:border-purple-500/30"
    },
    {
      icon: <FacebookIcon className="w-5 h-5 text-cyber-pink" />,
      label: "Facebook Channel",
      value: "RISHIN Photography",
      link: "https://www.facebook.com",
      hoverClass: "hover:border-pink-500/30"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full text-left">
      {/* Background Glows */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-glow-cyan opacity-20 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-glow-purple opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-3 mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-cyber-pink font-bold">
          Signal Uplink
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
          CONNECT WITH THE STUDIO
        </h2>
        <div className="w-16 h-[2px] bg-gradient-to-r from-cyber-pink to-cyber-purple mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        
        {/* Left Side: Contact Channels */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-display font-bold text-xl text-white tracking-wider uppercase mb-6 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Operational Uplinks</span>
          </h3>

          <div className="space-y-4">
            {contactOptions.map((opt, idx) => (
              <a
                key={idx}
                href={opt.link}
                target={opt.link.startsWith('http') ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`block p-6 rounded-2xl bg-obsidian-900 border border-white/5 transition-all duration-300 group cursor-pointer ${opt.hoverClass}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-gradient-to-tr group-hover:from-cyber-cyan group-hover:to-cyber-purple group-hover:text-black transition-all duration-300">
                    {opt.icon}
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1">
                      {opt.label}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {opt.value}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Quick HUD specs console */}
          <div className="p-6 rounded-2xl bg-black/40 border border-white/5 font-mono text-[10px] text-slate-600 leading-relaxed space-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-slate-500 uppercase tracking-widest text-[9px]">Server Uplink Status</span>
            </div>
            <div>&gt; HOST DEPLOYMENT: KERALA, IN</div>
            <div>&gt; RESPONSE INDEX: HIGH CAPACITY &lt; 24H</div>
            <div>&gt; CRYPTO SECURED PORT TRANSMISSION ACTIVE</div>
          </div>
        </div>

        {/* Right Side: Data Transmission Form */}
        <div className="lg:col-span-7 glass-panel border border-white/5 p-8 rounded-3xl relative overflow-hidden">
          {/* Futuristic subtle grid backdrop overlay */}
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

          <h3 className="font-display font-bold text-xl text-white tracking-wider uppercase mb-8">
            TRANSMIT COMPOSITION INQUIRY
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold">Ident Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-600 font-sans text-sm focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold">Signal Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. mail@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-600 font-sans text-sm focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold">Inquiry Core Subject</label>
              <input
                type="text"
                required
                placeholder="e.g. Cinematic Reel editing project"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-600 font-sans text-sm focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all duration-300"
              />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold">Transmission Message</label>
              <textarea
                rows={5}
                required
                placeholder="Outline details of photography shoot, editor expectations, timeline..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-600 font-sans text-sm focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center space-x-3 px-6 py-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-semibold tracking-wider uppercase font-display"
                >
                  <CheckCircle className="w-5 h-5 text-cyan-400 animate-bounce" />
                  <span>TRANSMISSION SECURED & SENT SUCCESSFULLY</span>
                </motion.div>
              ) : (
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-cyber-purple text-black font-display font-bold text-sm tracking-widest uppercase cursor-pointer hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  {status === 'sending' ? (
                    <span>UPLINKING SIGNAL DATA...</span>
                  ) : (
                    <>
                      <span>INITIATE TRANSMISSION</span>
                      <Send className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
