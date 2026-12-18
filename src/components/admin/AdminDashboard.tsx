import React, { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink, Calendar, CheckCircle2, Clock, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/helpers';
import { ProgressBar } from '../common/ProgressBar';
import { EmptyState } from '../common/EmptyState';
import type{ Assignment } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { currentUser, students, assignments, isSubmittedByStudent, createAssignment, updateAssignment, deleteAssignment } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Assignment | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [driveLink, setDriveLink] = useState('');
  const [assignedTo, setAssignedTo] = useState<string[]>([]);
  const [error, setError] = useState('');

  if (!currentUser) return null;

  const myAssignments = useMemo(
    () => assignments.filter((a) => a.createdBy === currentUser.id),
    [assignments, currentUser.id]
  );

  const openCreateModal = () => {
    setEditing(null);
    setTitle('');
    setDescription('');
    setDueDate('');
    setDriveLink('');
    setAssignedTo(students.map((s) => s.id));
    setError('');
    setIsModalOpen(true);
  };

  const openEditModal = (asg: Assignment) => {
    setEditing(asg);
    setTitle(asg.title);
    setDescription(asg.description);
    setDueDate(asg.dueDate);
    setDriveLink(asg.driveLink);
    setAssignedTo(asg.assignedTo);
    setError('');
    setIsModalOpen(true);
  };

  const toggleStudent = (id: string) => {
    setAssignedTo((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !dueDate || !driveLink.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (assignedTo.length === 0) {
      setError('Assign to at least one student.');
      return;
    }

    const payload = { title: title.trim(), description: description.trim(), dueDate, driveLink: driveLink.trim(), assignedTo };
    if (editing) updateAssignment(editing.id, payload);
    else createAssignment(payload);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold">{currentUser.name}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage assignments you created and monitor student completion rates.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition shrink-0"
        >
          <Plus className="w-4 h-4" /> New Assignment
        </button>
      </div>

      {myAssignments.length === 0 ? (
        <EmptyState
          title="No assignments created yet"
          description="Click 'New Assignment' to create your first task and assign it to students."
        />
      ) : (
        <div className="space-y-4">
          {myAssignments.map((asg) => {
            const assignedStudents = students.filter((s) => asg.assignedTo.includes(s.id));
            const submittedCount = assignedStudents.filter((s) => isSubmittedByStudent(asg.id, s.id)).length;
            const isExpanded = expandedId === asg.id;

            return (
              <div
                key={asg.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-base">{asg.title}</h3>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3.5 h-3.5" /> Due {formatDate(asg.dueDate)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{asg.description}</p>
                    <a
                      href={asg.driveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline mt-2"
                    >
                      <ExternalLink className="w-3 h-3" /> Submission Drive Folder
                    </a>
                  </div>

                  <div className="w-full lg:w-60">
                    <ProgressBar
                      completed={submittedCount}
                      total={assignedStudents.length}
                      label={`${submittedCount}/${assignedStudents.length} completed`}
                    />
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : asg.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Students {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => openEditModal(asg)}
                      aria-label="Edit assignment"
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteAssignment(asg.id)}
                      aria-label="Delete assignment"
                      className="p-2 rounded-lg border border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {assignedStudents.map((stu) => {
                      const done = isSubmittedByStudent(asg.id, stu.id);
                      return (
                        <div
                          key={stu.id}
                          className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">{stu.name}</p>
                            <p className="text-[11px] text-slate-500 truncate">{stu.email}</p>
                          </div>
                          {done ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 shrink-0 ml-2">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Done
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400 shrink-0 ml-2">
                              <Clock className="w-3.5 h-3.5" /> Pending
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">{editing ? 'Edit Assignment' : 'Create Assignment'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && <p className="mb-3 text-xs text-rose-500 bg-rose-50 dark:bg-rose-950/40 p-2.5 rounded-lg">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g., Next.js App Router Task"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Brief instructions for students..."
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Google Drive Link</label>
                  <input
                    type="url"
                    value={driveLink}
                    onChange={(e) => setDriveLink(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium">Assign To</label>
                  <button
                    type="button"
                    onClick={() =>
                      setAssignedTo(assignedTo.length === students.length ? [] : students.map((s) => s.id))
                    }
                    className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {assignedTo.length === students.length ? 'Clear all' : 'Select all'}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                  {students.map((stu) => (
                    <label key={stu.id} className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={assignedTo.includes(stu.id)}
                        onChange={() => toggleStudent(stu.id)}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="truncate">{stu.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
                >
                  {editing ? 'Save Changes' : 'Create Assignment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};