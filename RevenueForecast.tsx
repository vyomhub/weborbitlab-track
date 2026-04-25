import { motion } from 'motion/react';
import { LineChart } from 'lucide-react';

export function RevenueForecast() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 h-full flex flex-col relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-2">
          <LineChart className="text-emerald-400" size={20} />
          <h2 className="text-lg font-bold text-white tracking-wide">Revenue Forecast</h2>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center relative z-10">
        <div className="mb-6">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Expected Deals</span>
          <div className="flex items-end gap-3 mt-1">
             <span className="text-4xl font-bold text-white">12</span>
             <span className="text-sm font-medium text-emerald-400 mb-1">High Prob</span>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Potential Revenue</span>
          <div className="text-5xl font-black mt-2 text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 to-teal-600 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
            $185.0K
          </div>
        </div>

        <div className="mt-8 bg-slate-800/50 rounded-xl p-3 border border-white/5 flex items-center justify-between">
           <span className="text-xs text-slate-400 font-medium">Probability Projection</span>
           <span className="text-sm font-bold text-emerald-400">78% Confidence</span>
        </div>
      </div>
    </motion.div>
  );
}
