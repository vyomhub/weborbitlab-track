import { motion } from 'motion/react';
import { Zap, Clock, CalendarX, ArrowUpRight } from 'lucide-react';

const actions = [
  { id: 1, type: 'hot', icon: Zap, color: 'text-orange-400', bg: 'bg-orange-500/10', title: 'Acme Corp', sub: 'Replied "Looks interesting" 2h ago', action: 'Draft Reply' },
  { id: 2, type: 'stale', icon: Clock, color: 'text-red-400', bg: 'bg-red-500/10', title: 'Stark Industries', sub: 'No reply for 4 days', action: 'Send Bump' },
  { id: 3, type: 'pending', icon: CalendarX, color: 'text-yellow-400', bg: 'bg-yellow-500/10', title: 'Wayne Ent.', sub: 'Expressed interest, no meeting booked', action: 'Send Link' },
  { id: 4, type: 'hot', icon: Zap, color: 'text-orange-400', bg: 'bg-orange-500/10', title: 'Daily Planet', sub: 'Opened pricing 5 times today', action: 'Call Now' },
];

export function UrgencyPanel() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card flex flex-col h-full relative overflow-hidden"
    >
      {/* Background Warning Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-3xl rounded-full" />

      <div className="p-6 border-b border-white/5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
          <h2 className="text-lg font-bold text-white tracking-wide">ACT NOW</h2>
        </div>
        <span className="text-xs font-semibold bg-orange-500/20 text-orange-400 px-2 py-1 rounded">4 Pending</span>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-3 relative z-10 custom-scrollbar">
        {actions.map((act) => (
          <div key={act.id} className="group bg-slate-800/30 hover:bg-slate-800/60 border border-white/5 hover:border-white/10 rounded-xl p-3 flex items-start gap-3 transition-colors cursor-pointer">
            <div className={`p-2 rounded-lg ${act.bg} ${act.color} shrink-0`}>
              <act.icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-200 truncate">{act.title}</h4>
              <p className="text-xs text-slate-500 truncate mt-0.5">{act.sub}</p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white px-3 py-1.5 rounded-lg flex items-center gap-1 shrink-0">
              {act.action}
              <ArrowUpRight size={12} />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
