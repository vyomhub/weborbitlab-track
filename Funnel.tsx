import { motion } from 'motion/react';
import { ArrowRight, AlertOctagon } from 'lucide-react';

const stages = [
  { name: 'Leads', count: '12,450', conv: '100%', drop: null },
  { name: 'Contacted', count: '8,240', conv: '66%', drop: '34%' },
  { name: 'Replied', count: '1,432', conv: '17%', drop: '82%' },
  { name: 'Interested', count: '94', conv: '6.5%', drop: '93%', isLeak: true },
  { name: 'Meeting', count: '42', conv: '44%', drop: '55%' },
  { name: 'Proposal', count: '28', conv: '66%', drop: '33%' },
  { name: 'Closed', count: '12', conv: '42%', drop: '57%' },
];

export function Funnel() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6 h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-6">
         <h2 className="text-lg font-bold text-white tracking-wide">Conversion Funnel</h2>
         <span className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-400">Last 30 Days</span>
      </div>

      <div className="flex-1 flex items-center justify-between gap-2 overflow-x-auto pb-4 custom-scrollbar">
        {stages.map((stage, idx) => (
          <div key={stage.name} className="flex items-center flex-shrink-0">
            <div className={`relative p-4 rounded-xl border flex flex-col w-32 ${
              stage.isLeak 
                ? 'bg-red-500/5 border-red-500/30' 
                : 'bg-slate-800/40 border-white/5'
            }`}>
              {stage.isLeak && (
                <div className="absolute -top-3 -right-3 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-[0_0_10px_rgba(239,68,68,0.5)] flex items-center gap-1 border border-red-400">
                  <AlertOctagon size={10} />
                  BIGGEST LEAK
                </div>
              )}
              
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">{stage.name}</span>
              <span className={`text-xl font-bold mb-2 ${stage.isLeak ? 'text-red-400' : 'text-white'}`}>{stage.count}</span>
              
              <div className="mt-auto space-y-1 border-t border-white/5 pt-2">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">Conv.</span>
                  <span className="text-cyan-400 font-medium">{stage.conv}</span>
                </div>
                {stage.drop && (
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-500">Drop</span>
                    <span className="text-red-400 font-medium">-{stage.drop}</span>
                  </div>
                )}
              </div>
            </div>

            {idx < stages.length - 1 && (
              <div className="px-2 text-slate-600">
                <ArrowRight size={16} />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
