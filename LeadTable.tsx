import { motion } from 'motion/react';
import { Filter, MoreHorizontal } from 'lucide-react';

const leads = [
  { id: 1, name: 'Elena Rostova', company: 'GlobalTech', service: 'AI Receptionist', status: 'Negotiating', statusColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30', interest: 'Hot', date: 'Today', action: 'Send Contract' },
  { id: 2, name: 'Marcus Chen', company: 'BuildFlow', service: 'Web Dev', status: 'Contacted', statusColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30', interest: 'Warm', date: 'Yesterday', action: 'Follow Up' },
  { id: 3, name: 'Sarah Jenkins', company: 'Nexus Labs', service: 'AI Automation', status: 'Meeting Set', statusColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', interest: 'Hot', date: 'Oct 24', action: 'Prep Deck' },
  { id: 4, name: 'David Silva', company: 'Pioneer', service: 'Chatbot', status: 'New', statusColor: 'bg-slate-500/20 text-slate-400 border-slate-500/30', interest: 'Cold', date: 'Oct 20', action: 'Initial Outreach' },
];

export function LeadTable() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex flex-col"
    >
      <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-white tracking-wide">Active Pipeline</h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 transition-colors">
            <Filter size={14} /> Service
          </button>
          <button className="flex items-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 transition-colors">
            <Filter size={14} /> Status
          </button>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-slate-900/20">
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">Lead</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">Service</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">Interest</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">Last Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">Next Action</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                <td className="px-6 py-4">
                  <div className="font-semibold text-white text-sm">{lead.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{lead.company}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-300">{lead.service}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md border ${lead.statusColor}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${
                      lead.interest === 'Hot' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 
                      lead.interest === 'Warm' ? 'bg-yellow-400' : 'bg-slate-500'
                    }`} />
                    <span className="text-xs font-medium text-slate-300">{lead.interest}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-400">{lead.date}</td>
                <td className="px-6 py-4">
                  <button className="bg-white/5 hover:bg-white/10 text-cyan-400 text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/5 transition-colors">
                    {lead.action}
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                   <button className="text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                     <MoreHorizontal size={18} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
