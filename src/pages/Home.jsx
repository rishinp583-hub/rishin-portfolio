import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Video, Film, Sparkles, ChevronRight } from 'lucide-react';
import rishinImg from '../assets/rishin.jpg';

/* ═══════════════════════════════════════════════════════════════════════
   NANO PARTICLE TRACKING ENGINE
   ─ Minimal, high-tech, clean mathematical physics
   ─ Smooth cursor attraction + velocity damping
   ─ Idle fallback (particles float calmly when mouse leaves)
   ─ Clean alpha clearing (no heavy blurring filters)
   ═══════════════════════════════════════════════════════════════════════ */
const NUM_PARTICLES = 160;
const ACCELERATION = 0.6;   // How aggressively particles pull toward mouse
const FRICTION = 0.92;      // Velocity damping (lower = more braking)
const MOUSE_RADIUS = 180;   // Distance threshold for cursor attraction
const DETECT_SPEED = 0.08;  // Speed of cursor tracking lerp

let PARTICLES = null;

function buildNanoSystem() {
  PARTICLES = Array.from({ length: NUM_PARTICLES }, () => {
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      baseRadius: Math.random() * 1.5 + 0.8,
      alpha: Math.random() * 0.4 + 0.3,
      // Unique frequency for subtle idle floating
      seedX: Math.random() * 100,
      seedY: Math.random() * 100,
    };
  });
}

const Home = ({ setActivePage }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, isActive: false });
  const lerpMouse = useRef({ x: 0, y: 0 });
  const animRef = useRef(null);

  useEffect(() => {
    buildNanoSystem();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isActive = true;
    };

    const onMouseLeave = () => {
      mouseRef.current.isActive = false;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    /* ─── Simulation & Render Loop ─────────────────────────────────── */
    const draw = () => {
      // 1. Clear with a crisp, minimal backdrop frame
      ctx.fillStyle = '#030303';
      ctx.fillRect(0, 0, W, H);

      const targetMouse = mouseRef.current;
      const lm = lerpMouse.current;

      // Smooth out the tracking target coordinate
      lm.x += (targetMouse.x - lm.x) * DETECT_SPEED;
      lm.y += (targetMouse.y - lm.y) * DETECT_SPEED;

      PARTICLES.forEach((p) => {
        p.seedX += 0.005;
        p.seedY += 0.005;

        if (targetMouse.isActive) {
          // Calculate vector pointing to the lerped cursor coordinate
          const dx = lm.x - p.x;
          const dy = lm.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MOUSE_RADIUS) {
            // Stronger pull the closer the particle is
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
            p.vx += (dx / dist) * force * ACCELERATION;
            p.vy += (dy / dist) * force * ACCELERATION;
          }
        }

        // Add organic ambient drift fluid dynamics
        p.vx += Math.sin(p.seedX) * 0.04;
        p.vy += Math.cos(p.seedY) * 0.04;

        // Apply friction brakes
        p.vx *= FRICTION;
        p.vy *= FRICTION;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Handle clean screen boundaries (wrap around smoothly)
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        // Draw crisp nano-dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha})`; // Sleek Cyber-Cyan tone
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  /* ─── Framer Motion variants ──────────────────────────────────────── */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const itemVariants = {
    hidden: { y: 26, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.75, ease: 'easeOut' } },
  };

  const services = [
    {
      icon: <Camera className="w-6 h-6 text-cyber-cyan" />,
      title: 'Cinematic Photography',
      desc: 'Atmospheric landscapes, moody portraits, and event coverages captured with professional-grade depth, tone, and framing.',
      cls: 'glass-panel-glow-cyan',
    },
    {
      icon: <Video className="w-6 h-6 text-cyber-purple" />,
      title: 'High-End Videography',
      desc: 'Visual storytelling through movement, angles, and rich custom lighting. Anamorphic vibes tailored for social media & commercials.',
      cls: 'glass-panel-glow-purple',
    },
    {
      icon: <Film className="w-6 h-6 text-cyber-pink" />,
      title: 'Premium Editing',
      desc: 'Transforming raw footages into breathtaking cinematic reels. Full mastery in advanced color-grading, pacing, and sound design.',
      cls: 'glass-panel',
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative overflow-hidden w-full pb-20"
    >
      {/* ── Nano Particles Canvas Background ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Subtle radial vignette – ensures great typography contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background: 'radial-gradient(circle at 50% 50%, transparent 40%, rgba(3,3,3,0.7) 100%)',
        }}
      />

      {/* ── Page content ── */}
      <div className="relative" style={{ zIndex: 2 }}>
        {/* ─ Hero ─────────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20">
          <div className="max-w-4xl mx-auto text-center space-y-6 flex flex-col items-center justify-center">
            <motion.div
              variants={itemVariants}
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] transition-shadow duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 mix-blend-overlay pointer-events-none" />
              <img src={rishinImg} alt="Rishinraj P" className="w-full h-full object-cover pointer-events-none select-none" />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-cyber-cyan uppercase backdrop-blur-sm"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-cyan-400" />
              <span>Available for Freelance Projects</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display font-black text-5xl sm:text-6xl xl:text-7xl tracking-tight text-white leading-[1.05]"
              style={{ textShadow: '0 2px 48px rgba(6,182,212,0.22)' }}
            >
              CREATIVE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyan-200 to-cyber-pink">
                VISUAL STORYTELLER
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-base sm:text-lg max-w-2xl font-sans font-light leading-relaxed mx-auto text-center"
              style={{ textShadow: '0 1px 14px rgba(0,0,0,0.95)' }}
            >
              I am <span className="text-white font-semibold">Rishinraj P</span>,
              a professional photographer, videographer, and video editor with
              2&nbsp;years of experience. I create highly immersive, high-tech,
              and futuristic visual experiences using advanced color grading and
              editing.
            </motion.p>

            {/* Workflow badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold">
                Workflow:
              </span>
              {[
                { col: 'bg-cyan-400',   text: 'text-cyan-300',   label: 'DaVinci Resolve' },
                { col: 'bg-purple-400', text: 'text-purple-300', label: 'CapCut Pro' },
              ].map(({ col, text, label }) => (
                <div
                  key={label}
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/8 shadow-inner backdrop-blur-sm"
                >
                  <div className={`w-2 h-2 rounded-full ${col} animate-pulse`} />
                  <span className={`text-xs font-mono ${text} font-medium`}>{label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-4 pt-4"
            >
              <button
                onClick={() => setActivePage('showcase')}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-cyber-pink text-black font-display font-bold text-sm tracking-wider uppercase cursor-pointer hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95 transition-all duration-300 flex items-center space-x-2"
                style={{ boxShadow: '0 0 30px rgba(6,182,212,0.20)' }}
              >
                <span>View My Work</span>
                <ChevronRight className="w-4 h-4 text-black stroke-[3px]" />
              </button>
              <button
                onClick={() => setActivePage('contact')}
                className="px-8 py-4 rounded-xl glass-panel border border-white/10 hover:border-cyan-500/50 text-white hover:text-cyber-cyan font-display font-semibold text-sm tracking-wider uppercase cursor-pointer transition-all duration-300 backdrop-blur-sm"
              >
                Let's Talk
              </button>
            </motion.div>
          </div>
        </div>

        {/* ─ Services ──────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-28 md:mt-36">
          <div className="text-center space-y-3 mb-16">
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs uppercase tracking-widest text-cyber-cyan font-bold"
            >
              My Expertise
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
            >
              HIGH-TECH PRODUCTION WORKFLOW
            </motion.h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-cyber-cyan to-cyber-pink mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(6,182,212,0.35)',
                  boxShadow: '0 16px 40px rgba(6,182,212,0.10)',
                }}
                transition={{ duration: 0.3 }}
                className={`p-8 rounded-2xl border border-white/5 bg-obsidian-900/80 backdrop-blur-sm flex flex-col text-left space-y-4 group cursor-default ${s.cls}`}
              >
                <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/10 group-hover:bg-gradient-to-tr group-hover:from-cyber-cyan group-hover:to-cyber-pink transition-all duration-300">
                  {s.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-white group-hover:text-cyber-cyan transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
