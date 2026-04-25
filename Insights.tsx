import { motion } from 'motion/react';
import { BrainCircuit, TrendingUp, TrendingDown, Lightbulb } from 'lucide-react';

export function Insights() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 h-full flex flex-col"
    >
      <div className="flex items-center gap-2 mb-6">
        <BrainCircuit className="text-purple-400" size={20} />
        <h2 className="text-lg font-bold text-white tracking-wide">Smart Insights</h2>
      </div>

      <div className="flex-1 space-y-4">
        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-emerald-400" />
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">What's Working</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            AI Automation campaigns have a <span className="text-emerald-400 font-bold">32% higher</span> reply rate than Web Dev.
          </p>
        </div>

        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown size={16} className="text-red-400" />
            <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider">What's Failing</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            Follow-up delay is averaging <span className="text-red-400 font-bold">48 hours</span> (Target is {'<24h'}).
          </p>
        </div>

        <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-2 opacity-10">
             <Lightbulb size={40} className="text-cyan-400" />
           </div>
          <div className="flex items-center gap-2 mb-2 relative z-10">
            <Lightbulb size={16} className="text-cyan-400" />
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Action Suggestions</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-300 relative z-10">
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1 text-[10px]">▶</span>
              <span>Double outreach volume for AI Automation leads immediately.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1 text-[10px]">▶</span>
              <span>Implement auto-responder for incoming hot leads to reduce delay.</span>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
