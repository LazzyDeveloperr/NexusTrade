import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Activity, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel mb-8 border-blue-500/30 bg-blue-500/10"
          >
            <Zap size={14} className="text-blue-400" />
            <span className="text-xs font-medium text-blue-300 uppercase tracking-widest">New: Lightning Engine 2.0</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05]"
          >
            Trade Smarter. <br className="hidden md:block" />
            <span className="text-gradient">Faster. Better.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light"
          >
            Real-time market insights with zero-lag execution. Institutional-grade trading tools designed for everyone.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] group">
              Start Trading Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-panel hover:bg-white/5 text-white font-medium transition-colors group">
              View Live Demo
              <Activity size={18} className="text-slate-400 group-hover:text-white transition-colors" />
            </button>
          </motion.div>
        </div>

        {/* Floating tech icons */}
        <motion.div
           animate={{ y: [0, -20, 0] }}
           transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
           className="hidden md:flex absolute top-1/4 left-[10%] w-16 h-16 rounded-full glass-panel border border-white/10 items-center justify-center text-blue-400 opacity-60 backdrop-blur-xl z-0"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </motion.div>

        <motion.div
           animate={{ y: [0, 20, 0] }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
           className="hidden md:flex absolute top-1/3 right-[10%] w-14 h-14 rounded-full glass-panel border border-white/10 items-center justify-center text-purple-400 opacity-60 backdrop-blur-xl z-0"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 22 12 17 22 22 12 2"></polygon></svg>
        </motion.div>

        <motion.div
           animate={{ y: [0, -15, 0] }}
           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
           className="hidden md:flex absolute bottom-[15%] left-[20%] w-12 h-12 rounded-full glass-panel border border-white/10 items-center justify-center text-emerald-400 opacity-60 backdrop-blur-xl z-0"
        >
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="m18 20-6-4-6 4"></path><path d="m4 10 8-4 8 4"></path></svg>
        </motion.div>

        {/* Hero Illustration / Abstract Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 mx-auto max-w-5xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-10 h-full w-full pointer-events-none bottom-0" />
          <div className="glass-panel rounded-2xl md:rounded-[2rem] p-4 md:p-6 shadow-2xl overflow-hidden relative">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
              <div className="flex gap-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-xs font-mono text-slate-500">BTC/USD • LIVE</div>
            </div>

            {/* Mock Chart Area */}
            <div className="h-[300px] md:h-[400px] w-full relative flex items-end">
              {/* Grid lines */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-[0.03]">
                {Array.from({length: 24}).map((_, i) => (
                  <div key={i} className="border-t border-l border-white" />
                ))}
              </div>
              
              {/* Animated Chart using Framer Motion */}
              <svg width="100%" height="100%" viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute bottom-0 z-0">
                <defs>
                  <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                  </linearGradient>
                  
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                <motion.path 
                  d="M0,300 L0,200 C100,180 150,220 250,150 C350,80 400,250 500,180 C600,110 650,150 750,100 C850,50 900,120 1000,80 L1000,300 Z" 
                  fill="url(#chart-gradient)" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5, delay: 1 }}
                />
                <motion.path 
                  d="M0,200 C100,180 150,220 250,150 C350,80 400,250 500,180 C600,110 650,150 750,100 C850,50 900,120 1000,80" 
                  fill="none" 
                  stroke="#3b82f6" 
                  strokeWidth="4" 
                  vectorEffect="non-scaling-stroke" 
                  filter="url(#glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
                />
              </svg>

              {/* Floating UI Elements */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ 
                  opacity: { duration: 0.4, delay: 2 },
                  scale: { duration: 0.4, delay: 2 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2.4 }
                }}
                className="absolute top-10 pr-0 right-10 glass-panel rounded-xl p-3 md:p-4 shadow-xl z-20"
              >
                <div className="text-xs text-slate-400 mb-1">Current Price</div>
                <div className="text-xl md:text-2xl font-semibold text-emerald-400">$64,230.50</div>
                <div className="text-xs text-emerald-500 flex items-center gap-1 mt-1">
                  <ArrowRight size={10} className="-rotate-45" /> +2.4%
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
