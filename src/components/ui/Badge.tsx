import type { TaskPriority, TaskStatus } from '../../types';

interface BadgeProps {
  variant: 'priority' | 'status' | 'overdue';
  value?: TaskPriority | TaskStatus;
  children?: React.ReactNode;
}

const priorityStyles: Record<TaskPriority, string> = {
  low: 'bg-zinc-700/50 text-zinc-300',
  medium: 'bg-indigo-500/20 text-indigo-300',
  high: 'bg-amber-500/20 text-amber-300',
};

const statusStyles: Record<TaskStatus, string> = {
  todo: 'bg-zinc-700/50 text-zinc-300',
  in_progress: 'bg-blue-500/20 text-blue-300',
  done: 'bg-green-500/20 text-green-300',
};

export function Badge({ variant, value, children }: BadgeProps) {
  let style = 'bg-surface-hover text-text-muted';

  if (variant === 'priority' && value) {
    style = priorityStyles[value as TaskPriority];
  } else if (variant === 'status' && value) {
    style = statusStyles[value as TaskStatus];
  } else if (variant === 'overdue') {
    style = 'bg-red-500/20 text-red-300';
  }

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${style}`}
    >
      {children}
    </span>
  );
}
