import React from 'react';
import { motion } from 'framer-motion';
import { Award, Layers, Target, Clock, Laptop, Zap } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const stats = [
    { label: "Experience", value: "2 Years", icon: <Clock className="w-5 h-5 text-cyber-cyan" /> },
    { label: "Projects Completed", value: "80+", icon: <Target className="w-5 h-5 text-cyber-purple" /> },
    { label: "Software Mastered", value: "DaVinci & CapCut", icon: <Laptop className="w-5 h-5 text-cyber-pink" /> },
    { label: "Customer Rating", value: "99%", icon: <Award className="w-5 h-5 text-cyan-300" /> }
  ];

  const skillBars = [
    { name: "DaVinci Resolve Editing & Color", level: "95%", glowColor: "shadow-cyan-500/20", progressColor: "from-cyan-500 to-cyan-400" },
    { name: "CapCut Pro Dynamic Reels", level: "92%", glowColor: "shadow-purple-500/20", progressColor: "from-purple-500 to-purple-400" },
    { name: "Cinematography & Framing", level: "88%", glowColor: "shadow-pink-500/20", progressColor: "from-pink-500 to-pink-400" },
    { name: "Lighting & Mood Direction", level: "85%", glowColor: "shadow-cyan-500/20", progressColor: "from-cyan-400 to-purple-400" },
    { name: "Sound Design & SFX Sync", level: "90%", glowColor: "shadow-purple-500/20", progressColor: "from-purple-500 to-cyan-400" }
  ];

  const milestones = [
    {
      year: "2024 - Present",
      title: "Lead Visual Creator / Editor",
      description: "Working as a freelance photographer, videographer, and editor for corporate events, cinematic reels, and ad campaigns. Specialized in high-end DaVinci color grading."
    },
    {
      year: "2023 - 2024",
      title: "Commercial Editor & Videographer",
      description: "Captured wedding films, dynamic Instagram Reels, and YouTube commercial edits. Fine-tuned rapid CapCut-style storytelling techniques."
    },
    {
      year: "2022 - 2023",
      title: "Creative Foundations & Practice",
      description: "Academic training and hands-on portfolio shoots. Mastered camera gear operations, studio lighting rigs, and professional editing baselines."
    }
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-glow-purple opacity-20 pointer-events-none" />

      {/* Title */}
      <div className="text-center space-y-3 mb-16">
        <motion.p
          variants={itemVariants}
          className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold"
        >
          My Profile
        </motion.p>
        <motion.h2
          variants={itemVariants}
          className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
        >
          ABOUT THE CREATIVE FORCE
        </motion.h2>
        <div className="w-16 h-[2px] bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full" />
      </div>

      {/* HUD Info Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -4, borderColor: 'rgba(168,85,247,0.3)' }}
            className="p-6 rounded-2xl border border-white/5 bg-obsidian-900 flex flex-col items-center justify-center text-center shadow-md relative overflow-hidden group"
          >
            {/* Hex grid backplate on group hover */}
            <div className="absolute inset-0 cyber-grid opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
            <div className="p-3 bg-white/5 rounded-xl mb-4 group-hover:bg-gradient-to-tr group-hover:from-cyber-purple group-hover:to-cyber-cyan group-hover:text-black transition-all duration-300">
              {stat.icon}
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold mb-1">
              {stat.label}
            </span>
            <span className="font-display font-black text-xl sm:text-2xl text-white group-hover:text-cyan-400 transition-colors duration-300">
              {stat.value}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Main Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Journey Timeline */}
        <div className="lg:col-span-6 space-y-8 text-left">
          <motion.div variants={itemVariants} className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/30">
              <Layers className="w-4 h-4 text-cyber-purple" />
            </div>
            <h3 className="font-display font-bold text-xl text-white tracking-wide uppercase">
              Chronicle of Creation
            </h3>
          </motion.div>

          <div className="relative border-l border-white/10 pl-6 ml-3 space-y-12">
            {milestones.map((milestone, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="relative"
              >
                {/* Milestone Node */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-obsidian-950 border-2 border-cyber-purple flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
                </div>

                <span className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-bold bg-cyan-950/20 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                  {milestone.year}
                </span>
                
                <h4 className="font-display font-bold text-lg text-white mt-4">
                  {milestone.title}
                </h4>
                
                <p className="text-slate-400 text-sm leading-relaxed mt-2">
                  {milestone.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Skill Dashboard HUD */}
        <div className="lg:col-span-6 space-y-8 text-left glass-panel border border-white/5 p-8 rounded-3xl relative">
          {/* Cyber glowing scan overlay */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-glow-cyan opacity-15 pointer-events-none" />

          <motion.div variants={itemVariants} className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30">
              <Zap className="w-4 h-4 text-cyber-cyan" />
            </div>
            <h3 className="font-display font-bold text-xl text-white tracking-wide uppercase">
              HUD Skill Matrix
            </h3>
          </motion.div>

          <div className="space-y-6">
            {skillBars.map((skill, idx) => (
              <motion.div key={idx} variants={itemVariants} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-display text-slate-300 font-medium">{skill.name}</span>
                  <span className="font-mono text-cyber-cyan font-bold">{skill.level}</span>
                </div>
                
                {/* Custom glowing progress bar */}
                <div className="w-full h-2.5 bg-black/80 rounded-full overflow-hidden border border-white/5 p-[2px]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: skill.level }}
                    transition={{ delay: 0.2 + idx * 0.1, duration: 1.2, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.progressColor} shadow-[0_0_8px_rgba(6,182,212,0.4)] ${skill.glowColor}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Core Work Philosophy block */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 p-4 rounded-2xl bg-black/40 border border-white/5 font-mono text-[11px] leading-relaxed text-slate-500 space-y-1"
          >
            <div>&gt; SYSTEM STATUS: FULL OPERATIONAL CAPACITY</div>
            <div>&gt; EXPERIENCE INDEX: 2.0 CYCLES (YEARS)</div>
            <div>&gt; PREFERRED SUITES: DAVINCI RESOLVE / CAPCUT STUDIO</div>
            <div>&gt; CORE PRINCIPLE: CINEMATIC PERFECTION IS IN THE DETAILS</div>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
};

export default About;
