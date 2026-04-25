import { Bell, Search, Zap, Calendar } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between mb-4 z-40 relative px-4">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Search leads, pipelines, actions..." 
            className="w-full bg-[#0f172a]/50 border border-white/10 rounded-full py-1.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-medium text-emerald-400 uppercase tracking-wider">System Operational</span>
        </div>

        <div className="flex items-center gap-2 bg-white/5 rounded-full p-1 border border-white/5">
          <button className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white">Today</button>
          <button className="px-3 py-1 rounded-full text-xs font-medium text-slate-400 hover:text-slate-200">7D</button>
          <button className="px-3 py-1 rounded-full text-xs font-medium text-slate-400 hover:text-slate-200">30D</button>
        </div>

        <div className="flex items-center gap-3 border-l border-white/10 pl-6">
          <button className="text-slate-400 hover:text-cyan-400 transition-colors relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-2h h-2 bg-red-500 rounded-full border-2 border-[#070a11]" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-white/10 overflow-hidden">
             {/* Placeholder for avatar */}
             <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-slate-300">ME</div>
          </div>
        </div>
      </div>
    </header>
  );
}
