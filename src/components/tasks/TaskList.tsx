import { useTasks } from '../../context/TaskContext';
import { EmptyState } from '../ui/EmptyState';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const { visibleTasks, state } = useTasks();

  if (visibleTasks.length === 0) {
    const hasSearch = state.search.trim().length > 0;
    const hasFilter = state.filter !== 'all';
    const focus = state.focusMode;

    let title = 'No tasks yet';
    let description =
      'Add your first task using the input below. Press N to focus the quick-add bar.';

    if (hasSearch) {
      title = 'No matching tasks';
      description = 'Try a different search term or clear the filter.';
    } else if (focus) {
      title = 'Nothing to focus on';
      description =
        'Focus mode shows high-priority tasks and items due today. Add priorities or due dates to see them here.';
    } else if (hasFilter) {
      title = 'No tasks in this view';
      description = 'Switch filters or add a new task to get started.';
    }

    return <EmptyState title={title} description={description} />;
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-2">
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
