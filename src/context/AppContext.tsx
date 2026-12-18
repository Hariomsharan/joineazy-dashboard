import React, { createContext, useContext, useEffect, useState } from 'react';
import type{ AppState, Assignment, Submission, User } from '../types';
import { SEED_ASSIGNMENTS, SEED_SUBMISSIONS, SEED_USERS } from '../data/seedData';

const STORAGE_KEY = 'joineazy_dashboard_v1';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  students: User[];
  assignments: Assignment[];
  submissions: Submission[];
  darkMode: boolean;
  isLoading: boolean;
  login: (userId: string) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  submitAssignment: (assignmentId: string) => void;
  createAssignment: (data: Omit<Assignment, 'id' | 'createdBy' | 'createdAt'>) => void;
  updateAssignment: (id: string, data: Omit<Assignment, 'id' | 'createdBy' | 'createdAt'>) => void;
  deleteAssignment: (id: string) => void;
  isSubmittedByStudent: (assignmentId: string, studentId: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const loadInitialState = (): AppState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.error('Failed to read localStorage:', err);
  }
  return {
    currentUser: null,
    assignments: SEED_ASSIGNMENTS,
    submissions: SEED_SUBMISSIONS,
    darkMode: true,
  };
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [isLoading, setIsLoading] = useState(false);

  const students = SEED_USERS.filter((u) => u.role === 'student');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.darkMode]);

  const simulateLoading = (callback: () => void) => {
    setIsLoading(true);
    setTimeout(() => {
      callback();
      setIsLoading(false);
    }, 300);
  };

  const login = (userId: string) => {
    const user = SEED_USERS.find((u) => u.id === userId) || null;
    simulateLoading(() => setState((prev) => ({ ...prev, currentUser: user })));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUser: null }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const submitAssignment = (assignmentId: string) => {
    if (!state.currentUser || state.currentUser.role !== 'student') return;
    const studentId = state.currentUser.id;
    const alreadyExists = state.submissions.some(
      (s) => s.assignmentId === assignmentId && s.studentId === studentId
    );
    if (alreadyExists) return;

    simulateLoading(() => {
      const newSubmission: Submission = {
        assignmentId,
        studentId,
        submittedAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, submissions: [...prev.submissions, newSubmission] }));
    });
  };

  const createAssignment = (data: Omit<Assignment, 'id' | 'createdBy' | 'createdAt'>) => {
    if (!state.currentUser || state.currentUser.role !== 'admin') return;
    const newAsg: Assignment = {
      ...data,
      id: `asg-${Date.now()}`,
      createdBy: state.currentUser.id,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, assignments: [newAsg, ...prev.assignments] }));
  };

  const updateAssignment = (id: string, data: Omit<Assignment, 'id' | 'createdBy' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) => (a.id === id ? { ...a, ...data } : a)),
    }));
  };

  const deleteAssignment = (id: string) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.filter((a) => a.id !== id),
      submissions: prev.submissions.filter((s) => s.assignmentId !== id),
    }));
  };

  const isSubmittedByStudent = (assignmentId: string, studentId: string) => {
    return state.submissions.some((s) => s.assignmentId === assignmentId && s.studentId === studentId);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser: state.currentUser,
        users: SEED_USERS,
        students,
        assignments: state.assignments,
        submissions: state.submissions,
        darkMode: state.darkMode,
        isLoading,
        login,
        logout,
        toggleDarkMode,
        submitAssignment,
        createAssignment,
        updateAssignment,
        deleteAssignment,
        isSubmittedByStudent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};