import { motion } from 'motion/react';
import { Activity } from 'lucide-react';

export function ActivityGraph() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 flex flex-col h-full relative"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="text-cyan-400" size={20} />
          <h2 className="text-lg font-bold text-white tracking-wide">Daily Activity</h2>
        </div>
        <div className="flex items-center bg-slate-800/50 rounded-lg p-1 border border-white/5 text-xs">
          <button className="px-3 py-1 rounded bg-cyan-500/20 text-cyan-400 font-medium">7D</button>
          <button className="px-3 py-1 rounded text-slate-400 hover:text-white">30D</button>
        </div>
      </div>

      <div className="flex-1 relative w-full flex items-end justify-between px-2 pb-4">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-4 opacity-10">
          {[...Array(5)].map((_, i) => (
             <div key={i} className="w-full h-px bg-slate-400" />
          ))}
        </div>

        {/* Abstract SVG path representing graph to avoid library overhead but look premium */}
        <div className="absolute inset-0 pb-4">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,90 Q15,70 30,85 T60,50 T80,60 T100,20 L100,100 L0,100 Z" fill="url(#gradient)" />
            <path d="M0,90 Q15,70 30,85 T60,50 T80,60 T100,20" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" className="drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          </svg>
        </div>
      </div>
      
      <div className="flex justify-between text-[10px] font-medium text-slate-500 px-2 mt-2">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
    </motion.div>
  );
}
