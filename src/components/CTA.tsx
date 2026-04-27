import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
          Start Trading in <span className="text-gradient">Minutes</span>
        </h2>
        
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Join millions of traders shaping the future of finance. Open your account today with no minimum deposit.
        </p>

        <form className="max-w-md mx-auto relative flex items-center">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full rounded-full pl-6 pr-[140px] py-3.5 bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-colors backdrop-blur-sm shadow-inner"
            required
          />
          <button type="submit" className="absolute right-1.5 top-1.5 bottom-1.5 flex items-center justify-center gap-2 px-6 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)] group">
            Get Started
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
}
