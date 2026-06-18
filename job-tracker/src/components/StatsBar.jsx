import { STATUS_CONFIG, STATUSES } from '../constants';

export default function StatsBar({ jobs }) {
  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = jobs.filter(j => j.status === s).length;
    return acc;
  }, {});
  const total = jobs.length;

  return (
    <div className="flex items-center gap-6 px-5 py-3 bg-[#1E293B] border border-slate-700/50 rounded-xl">
      <div className="text-center">
        <div className="text-2xl font-bold text-slate-100 leading-none">{total}</div>
        <div className="text-xs text-slate-500 mt-0.5">Total</div>
      </div>
      <div className="w-px h-8 bg-slate-700" />
      {STATUSES.map(s => {
        const cfg = STATUS_CONFIG[s];
        return (
          <div key={s} className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
            <div>
              <span className={`text-lg font-semibold leading-none ${cfg.color}`}>{counts[s]}</span>
              <span className="text-xs text-slate-500 ml-1">{cfg.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
