# Antigravity Tasks

A productivity-focused task management app with an Antigravity-inspired dark UI. Add, edit, and delete tasks organized by projects — all persisted locally in your browser.

## Features

- **Full CRUD** — create, inline-edit, and delete tasks with undo
- **Projects** — Antigravity-style sidebar with project lists and active task counts
- **Priorities & due dates** — low/medium/high badges and overdue highlighting
- **Status workflow** — todo → in progress → done (click the status icon)
- **Search & filters** — real-time search plus All / Active / Done tabs
- **Focus mode** — surface high-priority and due-today tasks only
- **Keyboard shortcuts** — `N` focus quick-add, `/` focus search, `Esc` cancel
- **Stats strip** — active count, done today, overdue at a glance
- **Responsive** — collapsible sidebar on mobile

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- Lucide React icons
- localStorage persistence

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `N` | Focus quick-add bar |
| `/` | Focus search |
| `Enter` | Save task (in quick-add or editor) |
| `Esc` | Cancel / blur inputs |

## Data Storage

Tasks and projects are saved to `localStorage` under the key `antigravity-tasks-v1`. No backend or account required — works fully offline.
