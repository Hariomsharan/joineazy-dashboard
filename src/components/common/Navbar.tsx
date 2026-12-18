import React from 'react';
import { LogOut, Moon, Sun, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';

export const Navbar: React.FC = () => {
  const { currentUser, logout, darkMode, toggleDarkMode } = useApp();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-600 text-white">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight">Joineazy</h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Assignment Dashboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {currentUser && (
            <>
              <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-xs font-bold">
                  {getInitials(currentUser.name)}
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold leading-tight">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 capitalize leading-tight">
                    {currentUser.role}
                  </p>
                </div>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Switch</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};