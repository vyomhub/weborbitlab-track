import { motion } from 'motion/react';
import { Mail, MessageSquare, ThumbsUp, Calendar, CheckCircle2, DollarSign } from 'lucide-react';

const kpis = [
  { icon: Mail, label: 'Emails Sent', value: '2,450', change: '+12%', trend: 'up', color: 'text-blue-400' },
  { icon: MessageSquare, label: 'Replies', value: '432', change: '+5%', trend: 'up', color: 'text-indigo-400' },
  { icon: ThumbsUp, label: 'Positive Replies', value: '87', change: '+18%', trend: 'up', color: 'text-emerald-400' },
  { icon: Calendar, label: 'Meetings Booked', value: '14', change: '-2%', trend: 'down', color: 'text-red-400' },
  { icon: CheckCircle2, label: 'Deals Closed', value: '5', change: '+10%', trend: 'up', color: 'text-cyan-400' },
  { icon: DollarSign, label: 'Rev (Month)', value: '$42.5K', change: '+24%', trend: 'up', color: 'text-teal-400', glow: true },
];

export function KPIs() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {kpis.map((kpi, idx) => (
        <motion.div
          key={kpi.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={`glass-card p-4 relative overflow-hidden group hover:border-${kpi.color.split('-')[1]}-500/30 transition-colors cursor-default`}
        >
          {kpi.glow && (
            <div className="absolute inset-0 bg-teal-500/10 blur-xl rounded-full" />
          )}
          <div className="flex justify-between items-start mb-2 relative z-10">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{kpi.label}</span>
            <kpi.icon size={14} className={kpi.color} />
          </div>
          <div className="relative z-10">
            <h3 className={`text-2xl font-bold text-white mb-1 ${kpi.glow ? 'text-glow text-teal-300' : ''}`}>
              {kpi.value}
            </h3>
            <div className={`flex items-center gap-1 text-xs font-medium ${
              kpi.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
            }`}>
              <span>{kpi.change}</span>
              <span className="text-slate-500 font-normal">vs yest</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
