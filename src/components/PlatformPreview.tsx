import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, LayoutDashboard, Wallet, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';

const tabs = [
  { id: 'charts', label: 'Pro Charts', icon: <LineChart size={16} /> },
  { id: 'portfolio', label: 'Portfolio', icon: <Wallet size={16} /> },
  { id: 'orders', label: 'Order Book', icon: <LayoutDashboard size={16} /> },
];

const generateChartData = (tf: string) => {
  const baseValue = 64230.50;
  let volatility = 0;
  switch (tf) {
    case '1H': volatility = 100; break;
    case '1D': volatility = 500; break;
    case '1W': volatility = 2000; break;
    case '1M': volatility = 5000; break;
    case '1Y': volatility = 15000; break;
    default: volatility = 500;
  }

  return Array.from({ length: 40 }).map((_, i) => {
    const isUp = Math.random() > 0.4;
    const height = 15 + Math.random() * 75;
    const value = baseValue + (Math.random() - 0.5) * volatility;
    const percentage = (Math.random() * 3 + 0.1).toFixed(2);
    return { id: i, isUp, height, value, percentage };
  });
};

export default function PlatformPreview() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [activeTimeframe, setActiveTimeframe] = useState('1D');
  const [chartData, setChartData] = useState(() => generateChartData('1D'));
  const [selectedDataPoint, setSelectedDataPoint] = useState<any>(null);

  const handleTimeframeChange = (tf: string) => {
    setActiveTimeframe(tf);
    setChartData(generateChartData(tf));
    setSelectedDataPoint(null);
  };

  return (
    <section className="py-24 md:py-32 relative bg-[#01040A]" id="platform">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            A workspace designed for pros
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Experience the most intuitive and powerful trading interface ever built. Completely customizable.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex glass-panel p-1 rounded-full border-white/10">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute inset-0 bg-blue-600 rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Interface Mockup */}
          <div className="glass-panel rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl overflow-hidden bg-slate-900/50 aspect-[16/10] md:aspect-[16/9] relative">
            <div className="flex h-10 border-b border-white/5 items-center px-4 bg-slate-950/50 gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            
            <div className="p-4 md:p-6 w-full h-full relative">
              <AnimatePresence mode="wait">
                {activeTab === 'charts' && (
                  <motion.div
                    key="charts"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full flex flex-col"
                  >
                    <div className="flex justify-between items-end mb-6">
                      <div>
                        <div className="text-slate-400 text-xs font-mono mb-1">BITCOIN / USD</div>
                        <div className="text-3xl font-bold flex items-center gap-3 transition-all duration-300">
                          ${selectedDataPoint ? selectedDataPoint.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '64,230.50'} 
                          <span className={`text-sm font-medium px-2 py-1 rounded transition-colors ${selectedDataPoint ? (selectedDataPoint.isUp ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10') : 'text-emerald-500 bg-emerald-500/10'}`}>
                            {selectedDataPoint ? (selectedDataPoint.isUp ? '+' : '-') : '+'}{selectedDataPoint ? selectedDataPoint.percentage : '2.41'}%
                          </span>
                        </div>
                      </div>
                      <div className="hidden sm:flex gap-2">
                        {['1H', '1D', '1W', '1M', '1Y'].map((tf) => (
                          <div 
                            key={tf} 
                            onClick={() => handleTimeframeChange(tf)}
                            className={`px-3 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${tf === activeTimeframe ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white glass-panel'}`}
                          >
                            {tf}
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Simulated chart bars */}
                    <div className="flex-1 border border-white/5 rounded-xl bg-[#030712]/50 flex items-end justify-between px-2 pb-6 pt-16 gap-[2px] sm:gap-1 overflow-hidden relative shadow-inner backdrop-blur-md">
                      {/* Grid Lines */}
                      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-6 opacity-20 z-0">
                        {[...Array(4)].map((_, i) => (
                          <div key={i} className="w-full border-t border-dashed border-slate-500" />
                        ))}
                      </div>

                      {chartData.map((dataItem, i) => {
                        const isSelected = selectedDataPoint?.id === dataItem.id;
                        return (
                          <div
                            key={dataItem.id}
                            className={`w-full h-full flex flex-col justify-end relative group cursor-crosshair z-10`}
                            onMouseEnter={() => setSelectedDataPoint(dataItem)}
                            onMouseLeave={() => setSelectedDataPoint(null)}
                            onClick={() => setSelectedDataPoint(dataItem)}
                          >
                            {/* Hover highlight column */}
                            <div className={`absolute inset-y-0 w-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-t-sm ${isSelected ? 'opacity-100 bg-white/10' : ''}`} />
                            
                            <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${dataItem.height}%` }}
                              transition={{ type: "spring", bounce: 0.2, duration: 0.8, delay: i * 0.01 }}
                              className={`w-full rounded-t-sm transition-all duration-300 relative overflow-hidden ${dataItem.isUp ? 'bg-gradient-to-t from-emerald-900/40 to-emerald-500' : 'bg-gradient-to-t from-rose-900/40 to-rose-500'} ${isSelected ? (dataItem.isUp ? 'to-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)]' : 'to-rose-400 shadow-[0_0_15px_rgba(251,113,133,0.6)]') : ''}`} 
                            >
                              {/* Inner shine */}
                              <div className="absolute top-0 inset-x-0 h-1 bg-white/30" />
                            </motion.div>
                            
                            {isSelected && (
                              <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className={`absolute z-20 w-max -translate-x-1/2 left-1/2 mb-3 whitespace-nowrap text-[10px] sm:text-xs font-mono font-bold px-2 py-1.5 rounded-md bg-slate-900/90 backdrop-blur-xl border shadow-xl pointer-events-none ${dataItem.isUp ? 'text-emerald-400 border-emerald-500/50' : 'text-rose-400 border-rose-500/50'}`}
                                style={{ bottom: `${dataItem.height}%` }}
                              >
                                ${dataItem.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-b border-r transform rotate-45 border-inherit" />
                              </motion.div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'portfolio' && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="text-slate-400 text-xs font-mono mb-1">UNIFIED BALANCE</div>
                        <div className="text-4xl font-bold">$124,592.80</div>
                      </div>
                      <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 p-1.5 rounded-full transition-colors">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-[2px]">
                          <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {[
                        { name: 'Bitcoin', sym: 'BTC', val: '$84,200.00', amt: '1.3109', change: '+2.4%', up: true },
                        { name: 'Ethereum', sym: 'ETH', val: '$24,103.50', amt: '7.02', change: '-1.2%', up: false },
                        { name: 'USDC', sym: 'USDC', val: '$16,289.30', amt: '16,289.30', change: '0.0%', up: true }
                      ].map((asset, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.1 }}
                          className="glass-panel p-4 rounded-xl flex justify-between items-center hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20" />
                            <div>
                              <div className="font-semibold text-sm">{asset.name}</div>
                              <div className="text-xs text-slate-500">{asset.sym}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-sm">{asset.val}</div>
                            <div className={`text-xs ${asset.up ? 'text-emerald-400' : 'text-rose-400'}`}>{asset.change}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col h-full"
                  >
                     <div className="text-slate-400 text-xs font-mono mb-4">RECENT ACTIVITY</div>
                     <div className="space-y-1 flex-1 overflow-auto">
                        {[...Array(6)].map((_, i) => {
                          const isBuy = Math.random() > 0.5;
                          return (
                            <motion.div 
                              key={i} 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: i * 0.05 }}
                              className="grid grid-cols-4 text-xs p-3 rounded-lg hover:bg-white/5 border-b border-white/5 border-dashed"
                            >
                              <div className="flex items-center gap-2">
                                {isBuy ? <ArrowDownRight size={14} className="text-emerald-400"/> : <ArrowUpRight size={14} className="text-rose-400"/>}
                                <span className={isBuy ? 'text-emerald-400' : 'text-rose-400'}>{isBuy ? 'BUY' : 'SELL'}</span>
                              </div>
                              <div className="font-mono text-slate-300">BTC/USD</div>
                              <div className="font-mono text-slate-300 text-right">0.024</div>
                              <div className="text-right flex items-center justify-end gap-1 text-slate-500"><Clock size={10}/> Just now</div>
                            </motion.div>
                          )
                        })}
                     </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
