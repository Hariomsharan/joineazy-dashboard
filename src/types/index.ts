export type Role = 'admin' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string; 
  driveLink: string;
  createdBy: string;
  assignedTo: string[];
  createdAt: string;
}

export interface Submission {
  assignmentId: string;
  studentId: string;
  submittedAt: string;
}

export interface AppState {
  currentUser: User | null;
  assignments: Assignment[];
  submissions: Submission[];
  darkMode: boolean;
}