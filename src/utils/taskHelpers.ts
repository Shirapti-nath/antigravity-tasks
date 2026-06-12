import type { Task, TaskFilter } from '../types';

export function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'done') return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
}

export function isDueToday(task: Task): boolean {
  if (!task.dueDate) return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.dueDate.slice(0, 10) === today;
}

export function getProjectTaskCount(tasks: Task[], projectId: string): number {
  return tasks.filter((t) => t.projectId === projectId && t.status !== 'done').length;
}

export function filterTasks(
  tasks: Task[],
  projectId: string | null,
  filter: TaskFilter,
  search: string,
  focusMode: boolean,
): Task[] {
  let result = tasks;

  if (projectId) {
    result = result.filter((t) => t.projectId === projectId);
  }

  if (filter === 'active') {
    result = result.filter((t) => t.status !== 'done');
  } else if (filter === 'done') {
    result = result.filter((t) => t.status === 'done');
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description?.toLowerCase().includes(q) ?? false),
    );
  }

  if (focusMode) {
    result = result.filter((t) => t.priority === 'high' || isDueToday(t));
  }

  return result.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

export function getStats(tasks: Task[], projectId: string | null) {
  const scoped = projectId ? tasks.filter((t) => t.projectId === projectId) : tasks;
  const active = scoped.filter((t) => t.status !== 'done').length;
  const today = new Date().toISOString().slice(0, 10);
  const doneToday = scoped.filter(
    (t) => t.status === 'done' && t.updatedAt.slice(0, 10) === today,
  ).length;
  const overdue = scoped.filter((t) => isOverdue(t)).length;

  return { active, doneToday, overdue };
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function nextStatus(current: Task['status']): Task['status'] {
  if (current === 'todo') return 'in_progress';
  if (current === 'in_progress') return 'done';
  return 'todo';
}

export const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
} as const;

export const STATUS_LABELS = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
} as const;

export const PROJECT_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#f59e0b',
  '#22c55e',
  '#06b6d4',
  '#ef4444',
];
