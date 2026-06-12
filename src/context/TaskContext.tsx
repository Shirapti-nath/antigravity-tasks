import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { AppState, Project, Task, TaskAction, TaskFilter } from '../types';
import { INBOX_PROJECT_ID, loadState, saveState } from '../utils/storage';
import { filterTasks, generateId, getStats } from '../utils/taskHelpers';

function taskReducer(state: AppState, action: TaskAction): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    case 'RESTORE_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload],
        activeProjectId: action.payload.id,
      };
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? action.payload : p,
        ),
      };
    case 'DELETE_PROJECT': {
      const deletedId = action.payload;
      if (deletedId === INBOX_PROJECT_ID) return state;
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== deletedId),
        tasks: state.tasks.map((t) =>
          t.projectId === deletedId ? { ...t, projectId: INBOX_PROJECT_ID } : t,
        ),
        activeProjectId:
          state.activeProjectId === deletedId
            ? INBOX_PROJECT_ID
            : state.activeProjectId,
      };
    }
    case 'SET_ACTIVE_PROJECT':
      return { ...state, activeProjectId: action.payload };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_FOCUS_MODE':
      return { ...state, focusMode: action.payload };
    default:
      return state;
  }
}

interface ToastState {
  message: string;
  onUndo?: () => void;
}

interface TaskContextValue {
  state: AppState;
  visibleTasks: Task[];
  stats: ReturnType<typeof getStats>;
  addTask: (title: string) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addProject: (name: string, color: string) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  setActiveProject: (id: string | null) => void;
  setFilter: (filter: TaskFilter) => void;
  setSearch: (search: string) => void;
  setFocusMode: (enabled: boolean) => void;
  toast: ToastState | null;
  dismissToast: () => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, undefined, loadState);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const dismissToast = useCallback(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const showUndoToast = useCallback(
    (task: Task) => {
      dismissToast();
      setToast({
        message: 'Task deleted',
        onUndo: () => {
          dispatch({ type: 'RESTORE_TASK', payload: task });
          dismissToast();
        },
      });
      toastTimer.current = setTimeout(dismissToast, 5000);
    },
    [dismissToast],
  );

  const addTask = useCallback(
    (title: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;
      const now = new Date().toISOString();
      const projectId = state.activeProjectId ?? INBOX_PROJECT_ID;
      const task: Task = {
        id: generateId(),
        projectId,
        title: trimmed,
        status: 'todo',
        priority: 'medium',
        createdAt: now,
        updatedAt: now,
      };
      dispatch({ type: 'ADD_TASK', payload: task });
    },
    [state.activeProjectId],
  );

  const updateTask = useCallback((task: Task) => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: { ...task, updatedAt: new Date().toISOString() },
    });
  }, []);

  const deleteTask = useCallback(
    (id: string) => {
      const task = state.tasks.find((t) => t.id === id);
      if (!task) return;
      dispatch({ type: 'DELETE_TASK', payload: id });
      showUndoToast(task);
    },
    [state.tasks, showUndoToast],
  );

  const addProject = useCallback((name: string, color: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const project: Project = {
      id: generateId(),
      name: trimmed,
      color,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_PROJECT', payload: project });
  }, []);

  const updateProject = useCallback((project: Project) => {
    dispatch({ type: 'UPDATE_PROJECT', payload: project });
  }, []);

  const deleteProject = useCallback((id: string) => {
    dispatch({ type: 'DELETE_PROJECT', payload: id });
  }, []);

  const setActiveProject = useCallback((id: string | null) => {
    dispatch({ type: 'SET_ACTIVE_PROJECT', payload: id });
  }, []);

  const setFilter = useCallback((filter: TaskFilter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const setSearch = useCallback((search: string) => {
    dispatch({ type: 'SET_SEARCH', payload: search });
  }, []);

  const setFocusMode = useCallback((enabled: boolean) => {
    dispatch({ type: 'SET_FOCUS_MODE', payload: enabled });
  }, []);

  const visibleTasks = useMemo(
    () =>
      filterTasks(
        state.tasks,
        state.activeProjectId,
        state.filter,
        state.search,
        state.focusMode,
      ),
    [state.tasks, state.activeProjectId, state.filter, state.search, state.focusMode],
  );

  const stats = useMemo(
    () => getStats(state.tasks, state.activeProjectId),
    [state.tasks, state.activeProjectId],
  );

  const value = useMemo(
    () => ({
      state,
      visibleTasks,
      stats,
      addTask,
      updateTask,
      deleteTask,
      addProject,
      updateProject,
      deleteProject,
      setActiveProject,
      setFilter,
      setSearch,
      setFocusMode,
      toast,
      dismissToast,
    }),
    [
      state,
      visibleTasks,
      stats,
      addTask,
      updateTask,
      deleteTask,
      addProject,
      updateProject,
      deleteProject,
      setActiveProject,
      setFilter,
      setSearch,
      setFocusMode,
      toast,
      dismissToast,
    ],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}
