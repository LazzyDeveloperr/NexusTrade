import { motion } from 'motion/react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "NexusTrade's execution speed is unmatched. I've completely migrated my algorithms to their API and latency dropped by 40%.",
      author: "Sarah J.",
      role: "Quant Trader",
    },
    {
      quote: "The cleanest UI I've ever used. The charting tools are responsive and don't lag even when I have 20 indicators loaded.",
      author: "Michael T.",
      role: "Day Trader",
    },
    {
      quote: "Finally, a platform that gives me access to crypto and traditional equities in one unified portfolio. Life-changing.",
      author: "Elena R.",
      role: "Portfolio Manager",
    },
    {
      quote: "Their Lightning Engine 2.0 is incredible. I've never experienced such rapid order fulfillment on any other platform.",
      author: "David L.",
      role: "Prop Trader",
    }
  ];

  const duplicatedReviews = [...reviews, ...reviews, ...reviews, ...reviews];

  return (
    <section className="py-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-center text-3xl font-bold tracking-tight">Trusted by top traders</h2>
      </div>
      
      <div className="relative flex overflow-hidden">
        {/* Gradients for fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 px-6 w-max"
        >
          {duplicatedReviews.map((review, i) => (
            <div key={i} className="glass-panel p-8 rounded-3xl flex flex-col justify-between w-[350px] shrink-0 border border-white/5 hover:border-white/20 transition-colors">
              <div>
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[...Array(5)].map((_, j) => <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
                </div>
                <p className="text-slate-300 mb-8 leading-relaxed text-sm">"{review.quote}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 p-[2px] bg-gradient-to-tr from-blue-500 to-purple-500">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center font-bold text-xs" >{review.author.charAt(0)}</div>
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">{review.author}</div>
                  <div className="text-xs text-slate-500">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
