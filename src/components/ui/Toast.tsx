import { Undo2, X } from 'lucide-react';
import { Button } from './Button';

interface ToastProps {
  message: string;
  onUndo?: () => void;
  onDismiss: () => void;
}

export function Toast({ message, onUndo, onDismiss }: ToastProps) {
  return (
    <div className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-2xl animate-fade-in">
      <span className="text-sm text-text">{message}</span>
      {onUndo && (
        <Button variant="ghost" size="sm" onClick={onUndo} className="text-accent">
          <Undo2 className="h-3.5 w-3.5" />
          Undo
        </Button>
      )}
      <button
        onClick={onDismiss}
        className="rounded p-1 text-text-muted hover:bg-surface-hover hover:text-text"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
