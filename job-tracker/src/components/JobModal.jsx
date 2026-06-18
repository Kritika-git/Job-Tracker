import { useState, useEffect } from 'react';
import { STATUSES, STATUS_CONFIG } from '../constants';

const EMPTY = { company: '', job_desc: '', location: '', date_applied: '', status: 'applied' };

export default function JobModal({ job, onSave, onClose, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (job) {
      setForm({
        company: job.company || '',
        job_desc: job.job_desc || '',
        location: job.location || '',
        date_applied: job.date_applied || '',
        status: job.status || 'applied',
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [job]);

  const validate = () => {
    const e = {};
    if (!form.company.trim()) e.company = 'Company name is required';
    else if (form.company.length > 100) e.company = 'Max 100 characters';
    if (!form.job_desc.trim()) e.job_desc = 'Job description is required';
    else if (form.job_desc.length < 4) e.job_desc = 'Min 4 characters';
    else if (form.job_desc.length > 200) e.job_desc = 'Max 200 characters';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const payload = { ...form };
    if (!payload.date_applied) delete payload.date_applied;
    onSave(payload);
  };

  const field = (name, label, props = {}) => (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">{label}</label>
      {props.textarea ? (
        <textarea
          rows={3}
          className={`w-full bg-[#0F172A] border rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none ${errors[name] ? 'border-rose-500' : 'border-slate-700'}`}
          value={form[name]}
          onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
          placeholder={props.placeholder}
        />
      ) : (
        <input
          type={props.type || 'text'}
          className={`w-full bg-[#0F172A] border rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 ${errors[name] ? 'border-rose-500' : 'border-slate-700'}`}
          value={form[name]}
          onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
          placeholder={props.placeholder}
        />
      )}
      {errors[name] && <p className="mt-1 text-xs text-rose-400">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#1E293B] border border-slate-700/50 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
          <h2 className="text-base font-semibold text-slate-100">
            {job ? 'Edit Application' : 'New Application'}
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {field('company', 'Company', { placeholder: 'e.g. Anthropic' })}
          {field('location', 'Location', { placeholder: 'e.g. Remote, San Francisco, CA' })}
          {field('job_desc', 'Role / Description', { textarea: true, placeholder: 'e.g. Senior Frontend Engineer — React, TypeScript' })}

          <div className="grid grid-cols-2 gap-4">
            {field('date_applied', 'Date Applied', { type: 'date' })}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Status</label>
              <select
                className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={form.status}
                onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              >
                {STATUSES.map(s => (
                  <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-slate-700/50">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm text-slate-400 border border-slate-700 rounded-lg hover:bg-slate-700/30 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Saving…' : job ? 'Save Changes' : 'Add Application'}
          </button>
        </div>
      </div>
    </div>
  );
}
