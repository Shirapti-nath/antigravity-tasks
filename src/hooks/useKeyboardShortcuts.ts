import { useEffect } from 'react';

interface ShortcutHandlers {
  onNewTask?: () => void;
  onFocusSearch?: () => void;
  onEscape?: () => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      if (e.key === 'Escape' && handlers.onEscape) {
        handlers.onEscape();
        return;
      }

      if (isInput) return;

      if (e.key === 'n' && handlers.onNewTask) {
        e.preventDefault();
        handlers.onNewTask();
      }

      if (e.key === '/' && handlers.onFocusSearch) {
        e.preventDefault();
        handlers.onFocusSearch();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
