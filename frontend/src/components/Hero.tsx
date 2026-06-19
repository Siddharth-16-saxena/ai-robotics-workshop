import React from 'react';
import { Play, Sparkles, Star, ShieldCheck, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-radial-gradient"
    >
      {/* Decorative Glow Elements */}
      <div className="bg-glow-primary top-1/4 left-1/4" />
      <div className="bg-glow-secondary bottom-1/4 right-1/4" />
      <div className="bg-glow-accent top-1/2 left-2/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Copy (Left) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 border border-slate-800 backdrop-blur-md mb-6 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs sm:text-sm font-semibold text-slate-300">
              Limited Seats Available for Summer 2026!
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white"
          >
            AI & Robotics <br />
            <span className="text-gradient">Summer Workshop</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed"
          >
            Learn robotics, AI fundamentals, and build exciting hands-on projects through a
            guided 4-week online workshop designed for creators of tomorrow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
          >
            <a href="#register" className="btn-primary">
              Enroll Now
            </a>
            <a href="#curriculum" className="btn-secondary">
              <Play className="w-4 h-4 text-accent" /> Explore Curriculum
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-800/80 w-full"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary-light">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">5,000+</p>
                <p className="text-xs text-slate-400">Students Guided</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent-light">
                <Star className="w-5 h-5 fill-accent-light" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">4.9 / 5.0</p>
                <p className="text-xs text-slate-400">Parent Rating</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-secondary/10 text-secondary-light">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">100% Certified</p>
                <p className="text-xs text-slate-400">Accredited Program</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Interactive Animation (Right) */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-72 h-72 sm:w-96 sm:h-96"
          >
            {/* Background spinning ring */}
            <div className="absolute inset-0 border-2 border-dashed border-slate-800 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-8 border border-dashed border-slate-700/60 rounded-full animate-[spin_40s_linear_infinite_reverse]" />

            {/* Floating Main Robot SVG Illustration */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 200 200"
                className="w-56 h-56 sm:w-72 sm:h-72 drop-shadow-[0_0_35px_rgba(79,70,229,0.3)]"
              >
                {/* Robot Head Outer */}
                <rect x="50" y="60" width="100" height="90" rx="20" fill="url(#botGrad)" stroke="#1E293B" strokeWidth="2" />
                {/* Robot Ears */}
                <rect x="38" y="90" width="12" height="30" rx="4" fill="#6366F1" />
                <rect x="150" y="90" width="12" height="30" rx="4" fill="#6366F1" />
                {/* Antennas */}
                <line x1="100" y1="60" x2="100" y2="30" stroke="#A855F7" strokeWidth="4" strokeLinecap="round" />
                <circle cx="100" cy="24" r="8" fill="#22D3EE" />
                {/* Visor Area */}
                <rect x="65" y="80" width="70" height="30" rx="10" fill="#0F172A" />
                {/* Glowing Eyes */}
                <circle cx="85" cy="95" r="6" fill="#22D3EE" className="animate-pulse" />
                <circle cx="115" cy="95" r="6" fill="#22D3EE" className="animate-pulse" />
                {/* Smile mouth */}
                <path d="M 85,125 Q 100,135 115,125" fill="none" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" />

                {/* Color gradients definitions */}
                <defs>
                  <linearGradient id="botGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="50%" stopColor="#0F172A" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Orbiting Tech Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Floating chip 1 */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-accent shadow-premium hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              {/* Floating chip 2 */}
              <div className="absolute bottom-10 left-6 p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-primary-light shadow-premium hover:scale-110 transition-transform">
                <Star className="w-5 h-5 fill-primary-light" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
