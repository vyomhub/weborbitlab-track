import { motion } from 'motion/react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

const mistakes = [
  {
    title: 'Too many emails, too few replies',
    problem: 'Sequence "Q3 Outbound" sent 2k emails with 0.5% reply rate.',
    impact: 'Domain reputation is at risk of being flagged as spam.',
    fix: 'Pause sequence. Rewrite Subject Lines & clear list.',
    color: 'text-red-400',
    bg: 'bg-red-500/10'
  },
  {
    title: 'Leads stuck in "Proposal"',
    problem: '12 high-value leads have been in Proposal stage > 14 days.',
    impact: 'Potential $85k revenue leak due to lack of follow-up.',
    fix: 'Trigger automated "Checking In" sequence for stale proposals.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10'
  }
];

export function Mistakes() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 h-full flex flex-col border-red-500/20 cover"
    >
      <div className="flex items-center gap-2 mb-6">
        <ShieldAlert className="text-red-400" size={20} />
        <h2 className="text-lg font-bold text-white tracking-wide">Mistake Detector</h2>
      </div>

      <div className="flex-1 space-y-4">
        {mistakes.map((m, i) => (
          <div key={i} className="bg-slate-800/40 border border-white/5 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className={m.color} />
              <h3 className="text-sm font-bold text-white">{m.title}</h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Problem</span>
                <p className="text-xs text-slate-300">{m.problem}</p>
              </div>
              
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Why it matters</span>
                <p className="text-xs text-red-300/80">{m.impact}</p>
              </div>

              <div className={`${m.bg} ${m.color} px-3 py-2 rounded border border-current/20 text-xs font-medium`}>
                <span className="font-bold mr-1">Fix:</span> {m.fix}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
