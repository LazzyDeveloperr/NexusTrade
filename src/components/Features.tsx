import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { Cpu, Maximize, Zap, Layers } from 'lucide-react';
import { MouseEvent } from 'react';

const features = [
  {
    icon: <Cpu size={24} className="text-blue-400" />,
    title: 'AI-Powered Insights',
    description: 'Get real-time sentiment analysis and predictive modeling powered by our proprietary neural networks.'
  },
  {
    icon: <Maximize size={24} className="text-purple-400" />,
    title: 'Advanced Charting',
    description: '100+ technical indicators, drawing tools, and multi-timeframe analysis straight out of the box.'
  },
  {
    icon: <Zap size={24} className="text-amber-400" />,
    title: 'Zero-Latency Execution',
    description: 'Direct market access with microsecond routing ensures you never miss a critical entry or exit.'
  },
  {
    icon: <Layers size={24} className="text-emerald-400" />,
    title: 'Multi-Asset Trading',
    description: 'Trade stocks, crypto, forex, and commodities all from a single unified global portfolio.'
  }
];

function FeatureCard({ feature, index }: { feature: any, index: number, key?: any }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass-panel p-8 rounded-3xl relative group overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(59, 130, 246, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner relative z-10">
        {feature.icon}
      </div>
      
      <h3 className="text-xl font-semibold mb-3 relative z-10">{feature.title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed relative z-10">
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="py-24 md:py-32 relative" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Built for the modern trader
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Everything you need to analyze the market, manage risk, and execute trades with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
