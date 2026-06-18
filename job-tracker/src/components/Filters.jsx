import { STATUSES, STATUS_CONFIG } from '../constants';

export default function Filters({ filters, onChange }) {
  const set = (key, val) => onChange({ ...filters, [key]: val, page: 1 });

  return (
    <aside className="w-56 shrink-0 space-y-5">
      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Status</p>
        <div className="space-y-1">
          <button
            onClick={() => set('status', '')}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${!filters.status ? 'bg-blue-600/20 text-blue-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/30'}`}
          >
            All
          </button>
          {STATUSES.map(s => {
            const cfg = STATUS_CONFIG[s];
            const active = filters.status === s;
            return (
              <button
                key={s}
                onClick={() => set('status', s)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition-colors ${active ? `${cfg.bg} ${cfg.color}` : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/30'}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                {cfg.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Sort by</p>
        <select
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={filters.sort_by || 'id'}
          onChange={e => set('sort_by', e.target.value)}
        >
          <option value="id">Date added</option>
          <option value="company">Company</option>
          <option value="date_applied">Date applied</option>
        </select>
        <div className="flex mt-2 rounded-lg overflow-hidden border border-slate-700">
          {['asc', 'desc'].map(o => (
            <button
              key={o}
              onClick={() => set('sort_order', o)}
              className={`flex-1 py-1.5 text-xs font-medium transition-colors ${filters.sort_order === o ? 'bg-slate-700 text-slate-100' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {o === 'asc' ? '↑ Asc' : '↓ Desc'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Company search</p>
        <input
          type="text"
          placeholder="Filter by company…"
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={filters.company || ''}
          onChange={e => set('company', e.target.value)}
        />
      </div>
      <div>
  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Location</p>
  <input
    type="text"
    placeholder="Filter by location…"
    className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
    value={filters.location || ''}
    onChange={e => set('location', e.target.value)}
  />
</div>
    </aside>
  );
}
