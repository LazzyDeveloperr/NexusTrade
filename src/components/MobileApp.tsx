import { motion } from 'motion/react';
import { Smartphone, Check, Bell } from 'lucide-react';

export default function MobileApp() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent to-blue-900/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-panel rounded-[3rem] p-8 md:p-16 border border-blue-500/10 relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel mb-6 border-blue-500/30 text-blue-400 text-xs font-mono uppercase tracking-widest">
                <Smartphone size={14} />
                Trade Anywhere
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                Pocket-sized power.
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-md">
                Don't miss out on market movements. Full desktop-class trading tools, optimized for your mobile device.
              </p>
              
              <div className="flex gap-4">
                <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-semibold hover:bg-slate-200 transition-colors">
                  App Store
                </button>
                <button className="glass-panel px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
                  Google Play
                </button>
              </div>
            </div>

            {/* Mobile Mockup */}
            <div className="relative h-[500px] w-full flex justify-center lg:justify-end">
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-72 h-[580px] rounded-[3rem] border-[8px] border-slate-900 bg-[#0a0f1c] shadow-2xl relative overflow-hidden z-20"
              >
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20" />
                
                {/* Screen Content */}
                <div className="absolute inset-0 pt-10 px-4 bg-[#0a0f1c] flex flex-col gap-4">
                  <div className="flex justify-between items-center px-2">
                    <div>
                      <div className="text-[10px] text-slate-500 font-mono">PORTFOLIO</div>
                      <div className="text-2xl font-bold">$42,109.50</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-500/20" />
                  </div>

                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-4 mt-2">
                    <div className="text-white/70 text-xs mb-1">Today's Profit</div>
                    <div className="text-xl font-bold font-mono">+$1,245.00</div>
                  </div>

                  <div className="text-xs font-semibold text-slate-400 mt-2 px-2">Watchlist</div>
                  <div className="flex-1 space-y-3 overflow-hidden">
                    {['BTC', 'ETH', 'SOL', 'NVDA'].map((ticker) => (
                      <div key={ticker} className="flex justify-between items-center glass-panel p-3 rounded-xl border-white/5">
                        <div className="font-semibold text-sm">{ticker}</div>
                        <div className="w-16 h-4 bg-emerald-500/20 rounded-full" />
                      </div>
                    ))}
                  </div>

                  {/* Bottom nav */}
                  <div className="h-16 border-t border-white/10 flex justify-around items-center text-slate-500 pb-2 pt-2">
                    <div className="w-6 h-6 rounded bg-slate-700" />
                    <div className="w-6 h-6 rounded bg-slate-800" />
                    <div className="w-6 h-6 rounded bg-slate-800" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Element 1 - Order Filled */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute hidden md:flex left-0 lg:-left-12 top-1/4 glass-panel p-3 rounded-2xl items-center gap-3 shadow-2xl z-30 border-emerald-500/20 bg-slate-900/80 backdrop-blur-xl"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Check size={16} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Order Filled</div>
                  <div className="text-sm font-bold text-white">0.5 BTC</div>
                </div>
              </motion.div>

              {/* Floating Element 2 - Price Alert */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                className="absolute hidden md:flex -right-4 bottom-1/3 glass-panel p-3 rounded-2xl items-center gap-3 shadow-2xl z-30 border-blue-500/20 bg-slate-900/80 backdrop-blur-xl"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Bell size={16} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Price Alert</div>
                  <div className="text-sm font-bold text-white">ETH &gt; $3,500</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
