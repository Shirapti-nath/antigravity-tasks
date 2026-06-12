import { useState, type RefObject } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

interface QuickAddBarProps {
  inputRef?: RefObject<HTMLInputElement | null>;
}

export function QuickAddBar({ inputRef }: QuickAddBarProps) {
  const { addTask } = useTasks();
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    addTask(value);
    setValue('');
  }

  return (
    <div className="shrink-0 border-t border-border bg-surface/80 px-4 py-4 backdrop-blur md:px-6">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-3xl items-center gap-3 rounded-xl border border-border bg-bg px-4 py-3 shadow-lg shadow-black/20 transition-colors focus-within:border-accent"
      >
        <Plus className="h-5 w-5 shrink-0 text-accent" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Add a task... (Enter to save, N to focus)"
          className="flex-1 bg-transparent text-sm text-text placeholder:text-text-subtle outline-none"
        />
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-xs text-text-subtle sm:inline">
          Enter
        </kbd>
      </form>
    </div>
  );
}
