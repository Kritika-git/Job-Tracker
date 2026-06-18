import { useState, useEffect, useCallback, useRef } from 'react';
import { jobsApi } from './api/jobs';
import JobCard from './components/JobCard';
import JobModal from './components/JobModal';
import Filters from './components/Filters';
import StatsBar from './components/StatsBar';
import Pagination from './components/Pagination';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';

const DEFAULT_FILTERS = { status: '', company: '', location: '', sort_by: 'id', sort_order: 'desc', page: 1, page_size: 9 };

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalJob, setModalJob] = useState(undefined);
  const [deleteJob, setDeleteJob] = useState(null);
  const [toast, setToast] = useState(null);
  const debounceRef = useRef(null);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const fetchJobs = useCallback(async (f) => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobsApi.list(f);
      setJobs(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchJobs(filters), filters.company || filters.location ? 400 : 0);
    return () => clearTimeout(debounceRef.current);
  }, [filters, fetchJobs]);

  const handleSave = async (data) => {
    setActionLoading(true);
    try {
      if (modalJob?.id) {
        await jobsApi.update(modalJob.id, data);
        showToast('Application updated');
      } else {
        await jobsApi.create(data);
        showToast('Application added');
      }
      setModalJob(undefined);
      fetchJobs(filters);
    } catch (e) {
      showToast(e.message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    setActionLoading(true);
    try {
      await jobsApi.delete(deleteJob.id);
      showToast('Application deleted');
      setDeleteJob(null);
      fetchJobs(filters);
    } catch (e) {
      showToast(e.message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-300">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-100 leading-none">Job Tracker</h1>
              <p className="text-xs text-slate-500 mt-0.5">Your application pipeline</p>
            </div>
          </div>
          <button
            onClick={() => setModalJob(null)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Application
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-6">
        <div className="mb-6">
          <StatsBar jobs={jobs} />
        </div>

        <div className="flex gap-6">
          <Filters filters={filters} onChange={setFilters} />

          <div className="flex-1 min-w-0">
            {loading && (
              <div className="flex items-center justify-center py-16 text-slate-500 text-sm">
                <svg className="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Loading applications...
              </div>
            )}

            {error && (
              <div className="flex items-center gap-3 px-4 py-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error} — is the backend running on port 8000?
              </div>
            )}

            {!loading && !error && jobs.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-slate-400 font-medium">No applications found</p>
                <p className="text-slate-600 text-sm mt-1">Add your first job application to get started.</p>
                <button
                  onClick={() => setModalJob(null)}
                  className="mt-4 px-4 py-2 text-sm text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/10 transition-colors"
                >
                  + Add Application
                </button>
              </div>
            )}

            {!loading && !error && jobs.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {jobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onEdit={j => setModalJob(j)}
                    onDelete={j => setDeleteJob(j)}
                  />
                ))}
              </div>
            )}

            <Pagination
              page={filters.page}
              pageSize={filters.page_size}
              count={jobs.length}
              onChange={p => setFilters(f => ({ ...f, page: p }))}
            />
          </div>
        </div>
      </main>

      {modalJob !== undefined && (
        <JobModal
          job={modalJob}
          onSave={handleSave}
          onClose={() => setModalJob(undefined)}
          loading={actionLoading}
        />
      )}

      <ConfirmDialog
        job={deleteJob}
        onConfirm={handleDelete}
        onCancel={() => setDeleteJob(null)}
        loading={actionLoading}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  );
}
