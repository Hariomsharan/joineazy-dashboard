import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, ExternalLink, AlertCircle, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate, isOverdue } from '../../utils/helpers';
import { ProgressBar } from '../common/ProgressBar';
import { EmptyState } from '../common/EmptyState';
import type{ Assignment } from '../../types';

export const StudentDashboard: React.FC = () => {
  const { currentUser, assignments, isSubmittedByStudent, submitAssignment } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted' | 'overdue'>('all');

  // Two-step modal state: step 0 = closed, step 1 = initial prompt, step 2 = final confirmation
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [confirmStep, setConfirmStep] = useState<0 | 1 | 2>(0);

  if (!currentUser) return null;

  const myAssignments = useMemo(
    () => assignments.filter((a) => a.assignedTo.includes(currentUser.id)),
    [assignments, currentUser.id]
  );

  const submittedCount = myAssignments.filter((a) => isSubmittedByStudent(a.id, currentUser.id)).length;

  const filtered = myAssignments.filter((a) => {
    const submitted = isSubmittedByStudent(a.id, currentUser.id);
    const overdue = isOverdue(a.dueDate, submitted);
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;
    if (filter === 'submitted') return submitted;
    if (filter === 'pending') return !submitted;
    if (filter === 'overdue') return overdue;
    return true;
  });

  const openConfirmation = (asg: Assignment) => {
    setActiveAssignment(asg);
    setConfirmStep(1);
  };

  const closeConfirmation = () => {
    setActiveAssignment(null);
    setConfirmStep(0);
  };

  const handleFinalSubmit = () => {
    if (activeAssignment) submitAssignment(activeAssignment.id);
    closeConfirmation();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header & Progress */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Welcome back, {currentUser.name.split(' ')[0]}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Track your assigned coursework and confirm submissions.
            </p>
          </div>
          <div className="w-full md:w-72">
            <ProgressBar completed={submittedCount} total={myAssignments.length} />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search assignments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['all', 'pending', 'submitted', 'overdue'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                filter === tab
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No assignments found"
          description="You don't have any assignments matching the current filter or search."
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((asg) => {
            const submitted = isSubmittedByStudent(asg.id, currentUser.id);
            const overdue = isOverdue(asg.dueDate, submitted);

            return (
              <div
                key={asg.id}
                className="flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-indigo-400/50 transition"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-base leading-snug">{asg.title}</h3>
                    {submitted ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Submitted
                      </span>
                    ) : overdue ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 shrink-0">
                        <AlertCircle className="w-3.5 h-3.5" /> Overdue
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 shrink-0">
                        <Clock className="w-3.5 h-3.5" /> Pending
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{asg.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Due: {formatDate(asg.dueDate)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={asg.driveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Drive Link
                    </a>

                    {!submitted && (
                      <button
                        onClick={() => openConfirmation(asg)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition"
                      >
                        Mark Submitted
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Two-step Confirmation Modal */}
      {activeAssignment && confirmStep > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-lg">
                {confirmStep === 1 ? 'Confirm Submission' : 'Final Confirmation'}
              </h3>
              <button onClick={closeConfirmation} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmStep === 1 ? (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                  Have you uploaded your files for <span className="font-semibold">{activeAssignment.title}</span> to the Google Drive folder?
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={closeConfirmation}
                    className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setConfirmStep(2)}
                    className="px-4 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
                  >
                    Yes, I have submitted
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                  Once confirmed, this assignment status will permanently change to <span className="font-semibold text-emerald-500">Submitted</span>. Are you sure?
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setConfirmStep(1)}
                    className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Go Back
                  </button>
                  <button
                    onClick={handleFinalSubmit}
                    className="px-4 py-2 text-sm rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                  >
                    Confirm & Submit
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};