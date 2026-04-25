import { motion } from 'motion/react';
import { KPIs } from './widgets/KPIs';
import { Funnel } from './widgets/Funnel';
import { UrgencyPanel } from './widgets/UrgencyPanel';
import { Insights } from './widgets/Insights';
import { Mistakes } from './widgets/Mistakes';
import { Performance } from './widgets/Performance';
import { ActivityGraph } from './widgets/ActivityGraph';
import { RevenueForecast } from './widgets/RevenueForecast';
import { LeadTable } from './widgets/LeadTable';

export function Dashboard({ view }: { view: string }) {
  const getHeaderTitle = () => {
    switch (view) {
      case 'Overview': return { title: 'Command Center', sub: 'Real-time systems overview and lead priority.' };
      case 'Leads': return { title: 'Lead Management', sub: 'Manage and prioritize active leads.' };
      case 'Pipeline': return { title: 'Sales Pipeline', sub: 'Conversion tracking and funnel metrics.' };
      case 'Analytics': return { title: 'Analytics', sub: 'Performance metrics and insights.' };
      case 'Mistakes': return { title: 'Mistake Detection', sub: 'Identify and fix systemic issues.' };
      case 'Tasks': return { title: 'Active Tasks', sub: 'Urgent actions and required follow-ups.' };
      case 'Revenue': return { title: 'Revenue', sub: 'Financial projections and goals.' };
      default: return { title: view, sub: 'View details' };
    }
  };

  const { title, sub } = getHeaderTitle();

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-4">
      <div className="max-w-[1600px] mx-auto space-y-4">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight mb-1">{title}</h1>
            <p className="text-slate-400 font-medium">{sub}</p>
          </div>
          <div className="flex gap-3">
             <button className="bg-white/5 hover:bg-white/10 text-white font-medium px-4 py-2 rounded-xl transition-all border border-white/5">
                Generate Report
             </button>
             <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold px-5 py-2 rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] border border-cyan-400/20">
                Start Call Blitz
             </button>
          </div>
        </div>

        {/* Global KPIs */}
        {(view === 'Overview' || view === 'Analytics') && <KPIs />}

        {/* Primary Row */}
        {(view === 'Overview' || view === 'Pipeline' || view === 'Tasks' || view === 'Leads') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {(view === 'Overview' || view === 'Pipeline') && (
              <div className={view === 'Pipeline' ? "lg:col-span-12" : "lg:col-span-8"}>
                 <Funnel />
              </div>
            )}
            {(view === 'Overview' || view === 'Tasks' || view === 'Leads') && (
              <div className={(view === 'Tasks' || view === 'Leads') ? "lg:col-span-12" : "lg:col-span-4"}>
                 <UrgencyPanel />
              </div>
            )}
          </div>
        )}

        {/* Secondary Row: AI Analysis */}
        {(view === 'Overview' || view === 'Mistakes' || view === 'Analytics') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {(view === 'Overview' || view === 'Mistakes') && (
              <div className={view === 'Mistakes' ? "lg:col-span-6" : "lg:col-span-4"}>
                 <Insights />
              </div>
            )}
            {(view === 'Overview' || view === 'Mistakes') && (
              <div className={view === 'Mistakes' ? "lg:col-span-6" : "lg:col-span-4"}>
                 <Mistakes />
              </div>
            )}
            {(view === 'Overview' || view === 'Analytics') && (
              <div className={view === 'Analytics' ? "lg:col-span-12" : "lg:col-span-4"}>
                 <Performance />
              </div>
            )}
          </div>
        )}

        {/* Tertiary Row: Forecasting & Trends */}
        {(view === 'Overview' || view === 'Revenue' || view === 'Analytics') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
             <div className={(view === 'Analytics' || view === 'Revenue') ? "lg:col-span-8" : "lg:col-span-8"}>
               <ActivityGraph />
             </div>
             {(view === 'Overview' || view === 'Revenue') && (
               <div className={view === 'Revenue' ? "lg:col-span-4" : "lg:col-span-4"}>
                 <RevenueForecast />
               </div>
             )}
          </div>
        )}

        {/* Action Table */}
        {(view === 'Overview' || view === 'Leads' || view === 'Pipeline') && (
          <LeadTable />
        )}

      </div>
    </div>
  );
}
