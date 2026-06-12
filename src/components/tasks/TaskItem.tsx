import { useState } from 'react';
import type { Task } from '../../types';
import { isOverdue } from '../../utils/taskHelpers';
import { Badge } from '../ui/Badge';
import { TaskEditor } from './TaskEditor';
import { Calendar, CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import { nextStatus } from '../../utils/taskHelpers';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { updateTask, deleteTask } = useTasks();
  const [editing, setEditing] = useState(false);
  const overdue = isOverdue(task);

  function cycleStatus() {
    updateTask({ ...task, status: nextStatus(task.status) });
  }

  const StatusIcon =
    task.status === 'done'
      ? CheckCircle2
      : task.status === 'in_progress'
        ? Circle
        : Circle;

  if (editing) {
    return (
      <TaskEditor
        task={task}
        onSave={(updated) => {
          updateTask(updated);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <div
      className={`group flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-border/80 hover:shadow-lg hover:shadow-black/20 ${
        task.status === 'done' ? 'opacity-60' : ''
      }`}
    >
      <button
        onClick={cycleStatus}
        className={`mt-0.5 shrink-0 transition-colors ${
          task.status === 'done'
            ? 'text-success'
            : task.status === 'in_progress'
              ? 'text-accent'
              : 'text-text-subtle hover:text-accent'
        }`}
        aria-label="Cycle status"
      >
        <StatusIcon
          className={`h-5 w-5 ${task.status === 'in_progress' ? 'fill-accent/20' : ''}`}
        />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setEditing(true)}
            className={`text-left text-sm font-medium ${
              task.status === 'done' ? 'line-through text-text-muted' : 'text-text'
            }`}
          >
            {task.title}
          </button>
          <Badge variant="priority" value={task.priority}>
            {task.priority}
          </Badge>
          <Badge variant="status" value={task.status} />
          {overdue && <Badge variant="overdue">Overdue</Badge>}
        </div>

        {task.description && (
          <p className="mt-1 text-sm text-text-muted line-clamp-2">
            {task.description}
          </p>
        )}

        {task.dueDate && (
          <div
            className={`mt-2 flex items-center gap-1 text-xs ${
              overdue ? 'text-danger' : 'text-text-subtle'
            }`}
          >
            <Calendar className="h-3 w-3" />
            {new Date(task.dueDate).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={() => setEditing(true)}
          className="rounded p-1.5 text-text-subtle hover:bg-surface-hover hover:text-text"
          aria-label="Edit task"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="rounded p-1.5 text-text-subtle hover:bg-danger/10 hover:text-danger"
          aria-label="Delete task"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
