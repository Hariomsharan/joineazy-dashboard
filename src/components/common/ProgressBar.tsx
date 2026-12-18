import React from 'react';

interface ProgressBarProps {
  completed: number;
  total: number;
  label?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ completed, total, label }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center text-sm mb-1.5">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {label || `${completed} of ${total} submitted`}
        </span>
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">{percentage}%</span>
      </div>
      <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};