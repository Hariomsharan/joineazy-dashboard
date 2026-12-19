import type { Assignment, Submission, User } from '../types/index';

export const SEED_USERS: User[] = [
  { id: 'admin-1', name: 'Dr. Arvind Sharma', email: 'arvind.sharma@uni.edu', role: 'admin', department: 'Computer Science' },
  { id: 'admin-2', name: 'Prof. Neha Verma', email: 'neha.verma@uni.edu', role: 'admin', department: 'Software Engineering' },
  { id: 'stu-1', name: 'Hariom', email: 'hariom@student.edu', role: 'student', department: 'CSE Final Year' },
  { id: 'stu-2', name: 'Aditi', email: 'aditi@student.edu', role: 'student', department: 'CSE Final Year' },
  { id: 'stu-3', name: 'Rohit', email: 'rohit@student.edu', role: 'student', department: 'CSE Final Year' },
];

export const SEED_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg-1',
    title: 'React State Management Architecture',
    description: 'Build a clean Context API or Redux Toolkit architecture diagram and working demo handling async state updates.',
    dueDate: '2026-12-22',
    driveLink: 'https://drive.google.com/drive/folders/example1',
    createdBy: 'admin-1',
    assignedTo: ['stu-1', 'stu-2', 'stu-3'],
    createdAt: '2026-12-10T10:00:00Z',
  },
  {
    id: 'asg-2',
    title: 'REST API Design & Postman Collection',
    description: 'Document CRUD endpoints with proper HTTP status codes, error payloads, and authentication headers.',
    dueDate: '2026-12-14',
    driveLink: 'https://drive.google.com/drive/folders/example2',
    createdBy: 'admin-1',
    assignedTo: ['stu-1', 'stu-2', 'stu-3'],
    createdAt: '2026-12-05T09:30:00Z',
  },
  {
    id: 'asg-3',
    title: 'Tailwind Responsive Layout Challenge',
    description: 'Recreate a multi-column analytics dashboard that adapts seamlessly across mobile, tablet, and desktop.',
    dueDate: '2026-12-28',
    driveLink: 'https://drive.google.com/drive/folders/example3',
    createdBy: 'admin-2',
    assignedTo: ['stu-1',],
    createdAt: '2026-12-12T14:00:00Z',
  },
];

export const SEED_SUBMISSIONS: Submission[] = [
  { assignmentId: 'asg-1', studentId: 'stu-1', submittedAt: '2026-12-15T11:20:00Z' },
  { assignmentId: 'asg-1', studentId: 'stu-2', submittedAt: '2026-12-16T09:10:00Z' },
  { assignmentId: 'asg-2', studentId: 'stu-2', submittedAt: '2026-12-13T18:45:00Z' },
];