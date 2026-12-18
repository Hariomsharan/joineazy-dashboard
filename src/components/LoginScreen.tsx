import React from 'react';
import { GraduationCap, ShieldCheck, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getInitials } from '../utils/helpers';

export const LoginScreen: React.FC = () => {
  const { users, login } = useApp();
  const admins = users.filter((u) => u.role === 'admin');
  const students = users.filter((u) => u.role === 'student');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-10">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-600 text-white mb-4 shadow-lg shadow-indigo-600/20">
            <BookOpen className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Joineazy Portal</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
            Select a mock profile below to explore the Assignment & Review Dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Admins */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="font-semibold text-sm uppercase tracking-wider">Admins (Professors)</h2>
            </div>
            <div className="space-y-2.5">
              {admins.map((admin) => (
                <button
                  key={admin.id}
                  onClick={() => login(admin.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-sm shrink-0">
                    {getInitials(admin.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">{admin.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{admin.department}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Students */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-emerald-600 dark:text-emerald-400">
              <GraduationCap className="w-5 h-5" />
              <h2 className="font-semibold text-sm uppercase tracking-wider">Students</h2>
            </div>
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {students.map((stu) => (
                <button
                  key={stu.id}
                  onClick={() => login(stu.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 transition text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0">
                    {getInitials(stu.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">{stu.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{stu.email}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};