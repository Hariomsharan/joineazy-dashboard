# Joineazy – Assignment & Review Dashboard

A responsive role-based Assignment Management Dashboard built with **React, TypeScript, Tailwind CSS**, and **Context API** with `localStorage` persistence.

## Setup Steps
1. `git clone https://github.com/Hariomsharan/joineazy-dashboard.git`
2. `cd joineazy-dashboard`
3. `npm install`
4. `npm run dev`

## Folder Structure
- `src/components/common/` – Shared UI (`Navbar`, `ProgressBar`, `EmptyState`)
- `src/components/student/` – Student dashboard & two-step confirmation modal
- `src/components/admin/` – Admin CRUD modal & expandable per-student tracking
- `src/context/` – Centralized state + `localStorage` sync
- `src/data/` – Seeded 2 Admins, 3 Students, initial assignments
- `src/types/` – TypeScript interfaces
- `src/utils/` – Date formatting, overdue detection, initials helper

## Key Design Decisions
- **Normalized State**: `submissions` is stored separately from `assignments` using `(assignmentId, studentId)` pairs to avoid deeply nested mutations and make status lookups O(N).
- **Role-Based Scoping**: Derived selectors (`useMemo`) ensure students only see assignments assigned to them and admins only see assignments they created.
- **Two-Step Submission Flow**: A stateful modal (`confirmStep: 0 | 1 | 2`) prevents accidental submissions.