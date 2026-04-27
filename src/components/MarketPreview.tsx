import { motion } from 'motion/react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const mockData = [
  { pair: 'BTC-USD', price: '64,230.50', change: '+2.41%', isUp: true, volume: '24.5B' },
  { pair: 'ETH-USD', price: '3,450.20', change: '+1.85%', isUp: true, volume: '12.1B' },
  { pair: 'SOL-USD', price: '142.60', change: '-4.20%', isUp: false, volume: '3.4B' },
  { pair: 'AAPL', price: '185.92', change: '+0.52%', isUp: true, volume: '58M' },
  { pair: 'TSLA', price: '172.40', change: '-1.12%', isUp: false, volume: '112M' },
  { pair: 'NVDA', price: '890.20', change: '+3.40%', isUp: true, volume: '84M' },
];

export default function MarketPreview() {
  return (
    <section className="py-10 border-y border-white/5 bg-slate-900/20 overflow-hidden relative" id="markets">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030712] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030712] to-transparent z-10" />
      
      <div className="flex">
        <motion.div 
          animate={{ x: [0, -1000] }} /* Arbitrary distance to scroll */
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 px-6 shrink-0"
        >
          {/* Double the list for infinite scroll effect */}
          {[...mockData, ...mockData, ...mockData].map((asset, index) => (
            <div 
              key={index} 
              className="glass-panel min-w-[240px] p-4 rounded-xl flex flex-col gap-2 cursor-pointer hover:bg-white/5 transition-colors"
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold text-sm">{asset.pair}</span>
                <span className="text-xs text-slate-500 font-mono">Vol {asset.volume}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xl font-medium tracking-tight">${asset.price}</span>
                <span className={`flex items-center text-xs font-medium ${asset.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {asset.isUp ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                  {asset.change}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
