import { motion } from 'motion/react';
import { Target } from 'lucide-react';

const services = [
  { name: 'AI Receptionist', leads: 420, rate: 12.5, rev: '$45K', color: 'bg-purple-500', rank: 1 },
  { name: 'AI Automation', leads: 380, rate: 8.2, rev: '$32K', color: 'bg-cyan-500', rank: 2 },
  { name: 'Web Dev', leads: 850, rate: 3.1, rev: '$28K', color: 'bg-blue-500', rank: 3 },
  { name: 'Chatbot', leads: 210, rate: 2.0, rev: '$8K', color: 'bg-slate-500', rank: 4 },
];

export function Performance() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Target className="text-blue-400" size={20} />
          <h2 className="text-lg font-bold text-white tracking-wide">Service Performance</h2>
        </div>
      </div>

      <div className="flex-1 space-y-5">
        {services.map((svc) => (
          <div key={svc.name} className="relative">
            <div className="flex justify-between items-end mb-2">
              <div className="flex items-center gap-2">
                {svc.rank === 1 && <span className="text-[10px] bg-purple-500/20 text-purple-400 px-1.5 rounded border border-purple-500/30">BEST</span>}
                {svc.rank === 4 && <span className="text-[10px] bg-slate-500/20 text-slate-400 px-1.5 rounded border border-slate-500/30">WORST</span>}
                <span className="text-sm font-medium text-slate-200">{svc.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-white">{svc.rate}% <span className="text-[10px] text-slate-500 font-normal">Close Rate</span></span>
              </div>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(svc.rate / 15) * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full ${svc.color} shadow-[0_0_10px_currentColor] opacity-80`}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>{svc.leads} Leads</span>
              <span>{svc.rev} Won</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
