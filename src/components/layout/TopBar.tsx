import { Search, Target } from 'lucide-react';
import { useRef } from 'react';
import { useTasks } from '../../context/TaskContext';
import type { TaskFilter } from '../../types';
import { SidebarToggle } from './Sidebar';

interface TopBarProps {
  onOpenSidebar: () => void;
  searchRef?: React.RefObject<HTMLInputElement | null>;
}

const FILTERS: { id: TaskFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'done', label: 'Done' },
];

export function TopBar({ onOpenSidebar, searchRef }: TopBarProps) {
  const { state, setFilter, setSearch, setFocusMode } = useTasks();
  const internalRef = useRef<HTMLInputElement>(null);
  const inputRef = searchRef ?? internalRef;

  const activeProject = state.projects.find(
    (p) => p.id === state.activeProjectId,
  );

  return (
    <header className="flex shrink-0 flex-col gap-3 border-b border-border px-4 py-4 md:px-6">
      <div className="flex items-center gap-3">
        <SidebarToggle onOpen={onOpenSidebar} />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-semibold text-text">
            {activeProject?.name ?? 'Tasks'}
          </h1>
          <p className="text-xs text-text-subtle">
            {state.focusMode ? 'Focus mode — high priority & due today' : 'Manage your tasks'}
          </p>
        </div>
        <button
          onClick={() => setFocusMode(!state.focusMode)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors ${
            state.focusMode
              ? 'bg-accent/20 text-accent'
              : 'text-text-muted hover:bg-surface-hover hover:text-text'
          }`}
          title="Focus mode"
        >
          <Target className="h-4 w-4" />
          <span className="hidden sm:inline">Focus</span>
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search tasks... (press /)"
            value={state.search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-3 text-sm text-text placeholder:text-text-subtle outline-none focus:border-accent"
          />
        </div>

        <div className="flex rounded-lg border border-border bg-bg p-0.5">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                state.filter === f.id
                  ? 'bg-surface text-text'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
