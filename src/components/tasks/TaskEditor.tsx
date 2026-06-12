import { useState } from 'react';
import type { Task, TaskPriority, TaskStatus } from '../../types';
import { PRIORITY_LABELS, STATUS_LABELS } from '../../utils/taskHelpers';
import { Button } from '../ui/Button';

interface TaskEditorProps {
  task: Task;
  onSave: (task: Task) => void;
  onCancel: () => void;
}

export function TaskEditor({ task, onSave, onCancel }: TaskEditorProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? '');
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [dueDate, setDueDate] = useState(task.dueDate?.slice(0, 10) ?? '');

  function handleSave() {
    const trimmed = title.trim();
    if (!trimmed) {
      onCancel();
      return;
    }
    onSave({
      ...task,
      title: trimmed,
      description: description.trim() || undefined,
      priority,
      status,
      dueDate: dueDate || undefined,
    });
  }

  return (
    <div className="rounded-xl border border-accent/40 bg-surface p-4 animate-fade-in">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSave();
          }
          if (e.key === 'Escape') onCancel();
        }}
        className="mb-3 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm font-medium text-text outline-none focus:border-accent"
        placeholder="Task title"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
        placeholder="Description (optional)"
        className="mb-3 w-full resize-none rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text outline-none focus:border-accent"
      />

      <div className="mb-4 flex flex-wrap gap-3">
        <label className="flex flex-col gap-1 text-xs text-text-subtle">
          Priority
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="rounded-lg border border-border bg-bg px-2 py-1.5 text-sm text-text outline-none"
          >
            {(Object.keys(PRIORITY_LABELS) as TaskPriority[]).map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs text-text-subtle">
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
            className="rounded-lg border border-border bg-bg px-2 py-1.5 text-sm text-text outline-none"
          >
            {(Object.keys(STATUS_LABELS) as TaskStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs text-text-subtle">
          Due date
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-lg border border-border bg-bg px-2 py-1.5 text-sm text-text outline-none"
          />
        </label>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" size="sm" onClick={handleSave}>
          Save
        </Button>
      </div>
    </div>
  );
}
