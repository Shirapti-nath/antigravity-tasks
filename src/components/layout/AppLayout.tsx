import { useRef, useState } from 'react';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { useTasks } from '../../context/TaskContext';
import { Toast } from '../ui/Toast';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { TaskList } from '../tasks/TaskList';
import { QuickAddBar } from '../tasks/QuickAddBar';

export function AppLayout() {
  const { stats, toast, dismissToast } = useTasks();
  const [mobileOpen, setMobileOpen] = useState(false);
  const quickAddRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcuts({
    onNewTask: () => quickAddRef.current?.focus(),
    onFocusSearch: () => searchRef.current?.focus(),
    onEscape: () => {
      quickAddRef.current?.blur();
      searchRef.current?.blur();
    },
  });

  return (
    <div className="flex h-full bg-bg">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      <main className="flex min-w-0 flex-1 flex-col">
        <TopBar
          onOpenSidebar={() => setMobileOpen(true)}
          searchRef={searchRef}
        />

        <div className="flex min-h-0 flex-1 flex-col">
          <TaskList />
        </div>

        <footer className="shrink-0 border-t border-border px-4 py-2 md:px-6">
          <p className="text-xs text-text-subtle">
            {stats.active} active · {stats.doneToday} done today
            {stats.overdue > 0 && (
              <span className="text-warning"> · {stats.overdue} overdue</span>
            )}
          </p>
        </footer>

        <QuickAddBar inputRef={quickAddRef} />
      </main>

      {toast && (
        <Toast
          message={toast.message}
          onUndo={toast.onUndo}
          onDismiss={dismissToast}
        />
      )}
    </div>
  );
}
