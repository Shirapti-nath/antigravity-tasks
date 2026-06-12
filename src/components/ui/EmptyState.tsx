import { Sparkles } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="animate-float mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface">
        <Sparkles className="h-7 w-7 text-accent" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-text">{title}</h3>
      <p className="max-w-sm text-sm text-text-muted">{description}</p>
    </div>
  );
}
