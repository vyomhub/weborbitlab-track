import { 
  LayoutDashboard, 
  Users, 
  Workflow, 
  LineChart, 
  AlertTriangle, 
  CheckSquare, 
  DollarSign, 
  Settings, 
  Plus 
} from 'lucide-react';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: Users, label: 'Leads' },
  { icon: Workflow, label: 'Pipeline' },
  { icon: LineChart, label: 'Analytics' },
  { icon: AlertTriangle, label: 'Mistakes', alert: true },
  { icon: CheckSquare, label: 'Tasks' },
  { icon: DollarSign, label: 'Revenue' },
];

export function Sidebar({ currentView, onViewChange }: { currentView: string; onViewChange: (view: string) => void }) {
  return (
    <aside className="w-56 glass rounded-2xl flex flex-col shrink-0 overflow-hidden relative z-10 transition-all">
      <div className="h-16 flex items-center px-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <div className="w-3 h-3 bg-white rounded-full" />
          </div>
          <div>
            <h1 className="font-bold text-white tracking-wide leading-none">WebOrbitLab</h1>
            <span className="text-[10px] text-cyan-400 font-medium uppercase tracking-wider">Mission Control</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]">
          <Plus size={18} />
          Create Lead
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = currentView === item.label;
          return (
            <motion.a
              key={item.label}
              href="#"
              onClick={(e) => { e.preventDefault(); onViewChange(item.label); }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                isActive 
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium shadow-[inset_0_0_20px_rgba(6,182,212,0.05)]' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} className={isActive ? 'text-cyan-400' : 'text-slate-500'} />
                <span className="text-sm">{item.label}</span>
              </div>
              {item.alert && (
                <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              )}
            </motion.a>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all">
          <Settings size={18} />
          <span className="text-sm">Settings</span>
        </a>
      </div>
    </aside>
  );
}
