import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

function Counter({ from, to, duration, suffix = "", prefix = "" }: { from: number, to: number, duration: number, suffix?: string, prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // Easing out sine
        const easeOut = Math.sin((progress * Math.PI) / 2);
        setCount(Math.floor(easeOut * (to - from) + from));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glowing line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent transform -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          <div className="px-8 py-6 md:py-0 text-center flex flex-col items-center">
            <h4 className="text-sm text-slate-400 font-mono uppercase tracking-wider mb-2">Quarterly Volume</h4>
            <div className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-2">
              <Counter from={0} to={250} duration={2} prefix="$" suffix="B+" />
            </div>
            <p className="text-xs text-slate-500">Traded securely on NexusTrade</p>
          </div>

          <div className="px-8 py-6 md:py-0 text-center flex flex-col items-center">
            <h4 className="text-sm text-slate-400 font-mono uppercase tracking-wider mb-2">Active Users</h4>
            <div className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-2">
              <Counter from={0} to={2} duration={2} suffix="M+" />
            </div>
            <p className="text-xs text-slate-500">Traders worldwide trust us</p>
          </div>

          <div className="px-8 py-6 md:py-0 text-center flex flex-col items-center">
            <h4 className="text-sm text-slate-400 font-mono uppercase tracking-wider mb-2">Execution Speed</h4>
            <div className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-2">
              <Counter from={150} to={12} duration={2.5} suffix="ms" />
            </div>
            <p className="text-xs text-slate-500">Average latency per trade</p>
          </div>

        </div>
      </div>
    </section>
  );
}
