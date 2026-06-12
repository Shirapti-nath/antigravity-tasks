import type { AppState } from '../types';

export const STORAGE_KEY = 'antigravity-tasks-v1';

export const INBOX_PROJECT_ID = 'inbox-default';

export function createDefaultState(): AppState {
  const now = new Date().toISOString();
  return {
    projects: [
      {
        id: INBOX_PROJECT_ID,
        name: 'Inbox',
        color: '#6366f1',
        createdAt: now,
      },
    ],
    tasks: [],
    activeProjectId: INBOX_PROJECT_ID,
    filter: 'all',
    search: '',
    focusMode: false,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();

    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = createDefaultState();

    return {
      projects: parsed.projects?.length ? parsed.projects : defaults.projects,
      tasks: parsed.tasks ?? [],
      activeProjectId: parsed.activeProjectId ?? defaults.activeProjectId,
      filter: parsed.filter ?? 'all',
      search: '',
      focusMode: false,
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: AppState): void {
  const { search, focusMode, ...persisted } = state;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
}
