import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Video, Film, Sparkles, ChevronRight } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════════════
   INTERSTELLAR GALAXY ENGINE
   ─ 2-arm barred spiral (like Gargantua's galaxy)
   ─ Warm golden bulge → amber arms → cool blue-white edges
   ─ Proper elliptical disk projection (viewed at ~38° from face-on)
   ─ Slowly rotating on its own axis
   ─ Mouse creates genuine parallax depth (pan + perspective tilt)
   ─ Blazing core with 4-point lens-flare diffraction spikes
   ─ Dark dust-lane arcs between arms
   ─ Motion-blur trail instead of hard clearRect
   ─ Batched ctx.filter passes (no per-arc shadowBlur)
═══════════════════════════════════════════════════════════════════════ */

const LERP      = 0.016;   // mouse smoothing  (lower = slower/smoother)
const G_SCALE   = 0.44;    // galaxy radius as fraction of min(W,H)
const TILT      = 0.60;    // vertical compression (1=face-on, 0=edge-on)
const NUM_BG    = 700;     // background star count
const NUM_PARTS = 2800;    // galaxy arm particles
const NUM_ARMS  = 2;       // 2-arm barred spiral

// ─── One-time particle data (survives hot-reloads) ───────────────────
let BG_STARS = null;
let ARM_PARTS = null;

function buildGalaxy() {
  /* Background stars — cold, blue-white, scattered across entire canvas */
  BG_STARS = Array.from({ length: NUM_BG }, () => {
    const rng = Math.random();
    return {
      nx  : Math.random(),          // 0..1 of canvas
      ny  : Math.random(),
      size: Math.pow(Math.random(), 2.5) * 1.6 + 0.15,
      tw  : Math.random() * Math.PI * 2,
      col : rng < 0.55 ? '#ddeeff'
          : rng < 0.75 ? '#b8d4ff'
          : rng < 0.90 ? '#ffe8d0'
          : '#ffffff',
      br  : 0.15 + Math.random() * 0.85,
      par : 0.4 + Math.random() * 0.6, // parallax factor
    };
  });

  /* Galaxy arm particles — 2-arm barred spiral, Interstellar palette */
  ARM_PARTS = [];
  for (let i = 0; i < NUM_PARTS; i++) {
    const arm = i % NUM_ARMS;
    const t   = Math.pow(Math.random(), 0.50); // bias toward centre

    // Archimedean spiral angle
    const windAngle = t * Math.PI * 5.2;
    const armBase   = (arm / NUM_ARMS) * Math.PI; // 180° apart
    const scatter   = (Math.random() - 0.5) * (0.55 + t * 1.4);
    const theta     = armBase + windAngle + scatter;

    // ── Interstellar palette ──────────────────────────────────────────
    // Core (t≈0) : overexposed white-gold
    // Inner arm   : warm amber
    // Mid arm     : white (hot young stars)
    // Outer arm   : cool blue-white
    // Edge (t≈1)  : dim steel-blue
    let cr, cg, cb;
    if (t < 0.10) {
      cr = 255; cg = 248; cb = 210; // near-white hot core
    } else if (t < 0.28) {
      const f = (t - 0.10) / 0.18;
      cr = 255;
      cg = Math.round(248 - 58 * f);  // 248 → 190
      cb = Math.round(210 - 130 * f); // 210 → 80  (golden amber)
    } else if (t < 0.52) {
      const f = (t - 0.28) / 0.24;
      cr = 255;
      cg = Math.round(190 + 65 * f);  // 190 → 255 (back to white)
      cb = Math.round(80  + 175 * f); // 80  → 255
    } else if (t < 0.78) {
      const f = (t - 0.52) / 0.26;
      cr = Math.round(255 - 60 * f);  // 255 → 195
      cg = Math.round(255 - 25 * f);  // 255 → 230
      cb = 255;                        // stays cool blue-white
    } else {
      const f = (t - 0.78) / 0.22;
      cr = Math.round(195 - 65 * f);  // 195 → 130
      cg = Math.round(230 - 50 * f);  // 230 → 180
      cb = Math.round(255 - 55 * f);  // 255 → 200
    }

    ARM_PARTS.push({
      theta,
      r     : t,                         // 0..1 fraction of gs
      size  : (1.3 - t * 0.75) * 1.6 + 0.2,
      alpha : (0.12 + (1 - t) * 0.78) * (0.3 + Math.random() * 0.7),
      drift : (Math.random() - 0.5) * 0.00007,
      cr, cg, cb,
      _px: 0, _py: 0,
    });
  }

  // Draw far particles first (painter's algorithm)
  ARM_PARTS.sort((a, b) => b.r - a.r);
}

/* ═══════════════════════════════════════════════════════════════════════
   React Component
═══════════════════════════════════════════════════════════════════════ */
const Home = ({ setActivePage }) => {
  const canvasRef = useRef(null);
  const smMouse   = useRef({ x: 0, y: 0 });
  const rmMouse   = useRef({ x: -1, y: -1 });
  const animRef   = useRef(null);
  const tRef      = useRef(0);

  useEffect(() => {
    if (!BG_STARS) buildGalaxy();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = (canvas.width  = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    // Centre mouse on mount to avoid startup jump
    smMouse.current = { x: W / 2, y: H / 2 };
    rmMouse.current = { x: W / 2, y: H / 2 };

    const onResize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    const onMouse = (e) => { rmMouse.current = { x: e.clientX, y: e.clientY }; };

    window.addEventListener('resize',    onResize);
    window.addEventListener('mousemove', onMouse);

    /* ─── Main render loop ─────────────────────────────────────────── */
    const draw = () => {
      tRef.current += 0.0014;
      const T = tRef.current;

      // ① Smooth-lerp mouse
      const sm = smMouse.current;
      const rm = rmMouse.current;
      sm.x += (rm.x - sm.x) * LERP;
      sm.y += (rm.y - sm.y) * LERP;

      const ox = sm.x / W - 0.5;   // −0.5 … +0.5
      const oy = sm.y / H - 0.5;

      // ② Motion-blur ghost trail (no hard clearRect)
      ctx.globalAlpha = 0.13;
      ctx.fillStyle   = '#000008';
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;

      const gs  = Math.min(W, H) * G_SCALE;
      const gcx = W / 2 + ox * W * 0.025;   // subtle camera pan
      const gcy = H / 2 + oy * H * 0.025;

      // Perspective tilt shifts with mouse (you orbit the galaxy)
      const tiltY    = TILT  + oy * 0.07;
      const rotAngle = T * 0.0018 + ox * 0.042;   // spin + mouse horizontal lean

      /* ─────────────────────────────────────────────────────────────── */
      /* ③ BACKGROUND STARS — parallax depth                           */
      /* ─────────────────────────────────────────────────────────────── */
      BG_STARS.forEach((s) => {
        const px  = (s.nx * W + ox * s.par * 30) % W;
        const py  = (s.ny * H + oy * s.par * 30) % H;
        const tw  = 0.55 + 0.45 * Math.sin(T * 1.1 + s.tw);
        ctx.globalAlpha = s.br * 0.65 * tw;
        ctx.fillStyle   = s.col;
        ctx.beginPath();
        ctx.arc(px < 0 ? px + W : px, py < 0 ? py + H : py, s.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      /* ─────────────────────────────────────────────────────────────── */
      /* ④ OUTER GALAXY HALO — diffuse light bleed into space          */
      /* ─────────────────────────────────────────────────────────────── */
      ctx.filter = 'blur(55px)';
      const halo = ctx.createRadialGradient(gcx, gcy, 0, gcx, gcy, gs * 1.6);
      halo.addColorStop(0,   'rgba(255,210,110,0.09)');
      halo.addColorStop(0.4, 'rgba(100,140,255,0.04)');
      halo.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.ellipse(gcx, gcy, gs * 1.6, gs * 1.6 * tiltY, rotAngle, 0, Math.PI * 2);
      ctx.fill();
      ctx.filter = 'none';

      /* ─────────────────────────────────────────────────────────────── */
      /* ⑤ INCLINED GALAXY DISK (all arm/dust work inside here)        */
      /* ─────────────────────────────────────────────────────────────── */
      ctx.save();
      ctx.translate(gcx, gcy);
      ctx.rotate(rotAngle);
      ctx.scale(1, tiltY);        // ← this creates the elliptical disk perspective

      /* --- PASS A: broad soft glow (large blurred arcs) ------------- */
      ctx.filter = 'blur(7px)';
      ctx.globalAlpha = 0.22;
      ARM_PARTS.forEach((p) => {
        p.theta += p.drift;
        const a   = p.theta + T * 0.011;
        p._px = Math.cos(a) * p.r * gs;
        p._py = Math.sin(a) * p.r * gs;
        ctx.fillStyle = `rgb(${p.cr},${p.cg},${p.cb})`;
        ctx.beginPath();
        ctx.arc(p._px, p._py, p.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.filter = 'none';
      ctx.globalAlpha = 1;

      /* --- PASS B: crisp sharp dots --------------------------------- */
      ARM_PARTS.forEach((p) => {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `rgb(${p.cr},${p.cg},${p.cb})`;
        ctx.beginPath();
        ctx.arc(p._px, p._py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      /* --- PASS C: dust lanes (dark arcs between arms) -------------- */
      ctx.filter = 'blur(10px)';
      ctx.globalAlpha = 0.30;
      for (let d = 0; d < 4; d++) {
        const dBase  = (d / 4) * Math.PI * 2 + Math.PI * 0.5;
        const dAngle = dBase + T * 0.011;
        const dR0    = gs * (0.12 + d * 0.07);
        const dR1    = gs * (0.22 + d * 0.08);
        ctx.strokeStyle = 'rgba(0,0,6,0.55)';
        ctx.lineWidth   = gs * 0.055;
        ctx.beginPath();
        ctx.arc(0, 0, (dR0 + dR1) * 0.5, dAngle, dAngle + Math.PI * 0.75);
        ctx.stroke();
      }
      ctx.filter = 'none';
      ctx.globalAlpha = 1;

      /* --- Galactic central bulge (warm golden sphere) -------------- */
      ctx.filter = 'blur(28px)';
      const bulge = ctx.createRadialGradient(0, 0, 0, 0, 0, gs * 0.20);
      bulge.addColorStop(0,   'rgba(255,248,210,0.98)');
      bulge.addColorStop(0.25,'rgba(255,210,110,0.80)');
      bulge.addColorStop(0.55,'rgba(220,130,55,0.45)');
      bulge.addColorStop(0.80,'rgba(140,70,20,0.15)');
      bulge.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.fillStyle = bulge;
      ctx.beginPath();
      ctx.arc(0, 0, gs * 0.20, 0, Math.PI * 2);
      ctx.fill();
      ctx.filter = 'none';

      ctx.restore(); // ← end inclined disk transform

      /* ─────────────────────────────────────────────────────────────── */
      /* ⑥ CORE BLOOM — spherical (not tilted with disk)               */
      /* ─────────────────────────────────────────────────────────────── */
      // Wide orange-gold bloom
      ctx.filter = 'blur(22px)';
      {
        const g = ctx.createRadialGradient(gcx, gcy, 0, gcx, gcy, gs * 0.09);
        g.addColorStop(0,   'rgba(255,255,255,1.0)');
        g.addColorStop(0.20,'rgba(255,240,170,0.85)');
        g.addColorStop(0.50,'rgba(255,160,60,0.45)');
        g.addColorStop(0.80,'rgba(180,80,20,0.15)');
        g.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gcx, gcy, gs * 0.09, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.filter = 'none';

      // Tight bright core point
      {
        const g = ctx.createRadialGradient(gcx, gcy, 0, gcx, gcy, gs * 0.013);
        g.addColorStop(0,   'rgba(255,255,255,1)');
        g.addColorStop(0.5, 'rgba(255,248,220,0.8)');
        g.addColorStop(1,   'rgba(255,255,255,0)');
        ctx.globalAlpha = 0.97;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gcx, gcy, gs * 0.013, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      /* ─────────────────────────────────────────────────────────────── */
      /* ⑦ LENS-FLARE DIFFRACTION SPIKES (4-point star)                */
      /* ─────────────────────────────────────────────────────────────── */
      const spikeLen = gs * 0.20;
      for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI + T * 0.18;
        // Long spike
        const gL = ctx.createLinearGradient(
          gcx, gcy,
          gcx + Math.cos(ang) * spikeLen,
          gcy + Math.sin(ang) * spikeLen
        );
        gL.addColorStop(0,   'rgba(255,248,210,0.55)');
        gL.addColorStop(0.35,'rgba(255,230,160,0.18)');
        gL.addColorStop(1,   'rgba(255,230,160,0)');
        ctx.strokeStyle = gL;
        ctx.lineWidth   = 1.2;
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.moveTo(gcx, gcy);
        ctx.lineTo(gcx + Math.cos(ang) * spikeLen, gcy + Math.sin(ang) * spikeLen);
        ctx.stroke();
        // Opposite spike (slightly shorter)
        const gR = ctx.createLinearGradient(
          gcx, gcy,
          gcx - Math.cos(ang) * spikeLen * 0.75,
          gcy - Math.sin(ang) * spikeLen * 0.75
        );
        gR.addColorStop(0,   'rgba(255,248,210,0.40)');
        gR.addColorStop(1,   'rgba(255,230,160,0)');
        ctx.strokeStyle = gR;
        ctx.beginPath();
        ctx.moveTo(gcx, gcy);
        ctx.lineTo(gcx - Math.cos(ang) * spikeLen * 0.75, gcy - Math.sin(ang) * spikeLen * 0.75);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize',    onResize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  /* ─── Framer Motion variants ──────────────────────────────────────── */
  const containerVariants = {
    hidden : { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };
  const itemVariants = {
    hidden : { y: 26, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.75, ease: 'easeOut' } },
  };

  const services = [
    {
      icon : <Camera className="w-6 h-6 text-cyber-cyan" />,
      title: 'Cinematic Photography',
      desc : 'Atmospheric landscapes, moody portraits, and event coverages captured with professional-grade depth, tone, and framing.',
      cls  : 'glass-panel-glow-cyan',
    },
    {
      icon : <Video className="w-6 h-6 text-cyber-purple" />,
      title: 'High-End Videography',
      desc : 'Visual storytelling through movement, angles, and rich custom lighting. Anamorphic vibes tailored for social media & commercials.',
      cls  : 'glass-panel-glow-purple',
    },
    {
      icon : <Film className="w-6 h-6 text-cyber-pink" />,
      title: 'Premium Editing',
      desc : 'Transforming raw footages into breathtaking cinematic reels. Full mastery in advanced color-grading, pacing, and sound design.',
      cls  : 'glass-panel',
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative overflow-hidden w-full pb-20"
    >
      {/* ── Interstellar Galaxy Canvas ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Radial vignette – keeps text readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            'radial-gradient(ellipse 85% 65% at 50% 44%, transparent 15%, rgba(3,3,3,0.42) 65%, rgba(3,3,3,0.88) 100%)',
        }}
      />

      {/* ── Page content ── */}
      <div className="relative" style={{ zIndex: 2 }}>

        {/* ─ Hero ─────────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20">
          <div className="max-w-4xl mx-auto text-center space-y-6 flex flex-col items-center justify-center">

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
