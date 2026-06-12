import { useState } from 'react';
import {
  FolderKanban,
  Menu,
  Plus,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import { INBOX_PROJECT_ID } from '../../utils/storage';
import { getProjectTaskCount, PROJECT_COLORS } from '../../utils/taskHelpers';
import { Button } from '../ui/Button';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const {
    state,
    setActiveProject,
    addProject,
    updateProject,
    deleteProject,
  } = useTasks();
  const [addingProject, setAddingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  function handleAddProject() {
    const name = newProjectName.trim();
    if (!name) return;
    const color =
      PROJECT_COLORS[state.projects.length % PROJECT_COLORS.length];
    addProject(name, color);
    setNewProjectName('');
    setAddingProject(false);
  }

  function startEdit(id: string, name: string) {
    setEditingId(id);
    setEditName(name);
  }

  function saveEdit(id: string) {
    const project = state.projects.find((p) => p.id === id);
    if (!project) return;
    const name = editName.trim();
    if (name) updateProject({ ...project, name });
    setEditingId(null);
  }

  const sidebarContent = (
    <>
      <div className="flex items-center justify-between border-b border-border px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
            <FolderKanban className="h-4 w-4 text-accent" />
          </div>
          <span className="font-semibold text-text">Projects</span>
        </div>
        <button
          className="md:hidden rounded p-1 text-text-muted hover:bg-surface-hover"
          onClick={onMobileClose}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3">
        <nav className="space-y-0.5">
          {state.projects.map((project) => {
            const count = getProjectTaskCount(state.tasks, project.id);
            const isActive = state.activeProjectId === project.id;
            const isEditing = editingId === project.id;

            return (
              <div key={project.id} className="group relative px-2">
                {isEditing ? (
                  <input
                    autoFocus
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onBlur={() => saveEdit(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(project.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    className="w-full rounded-lg border border-accent bg-surface px-3 py-2 text-sm text-text outline-none"
                  />
                ) : (
                  <button
                    onClick={() => {
                      setActiveProject(project.id);
                      onMobileClose();
                    }}
                    onDoubleClick={() => startEdit(project.id, project.name)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'bg-accent/15 text-text'
                        : 'text-text-muted hover:bg-surface-hover hover:text-text'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.color }}
                    />
                    <span className="flex-1 truncate text-sm font-medium">
                      {project.name}
                    </span>
                    {count > 0 && (
                      <span className="rounded-full bg-surface-hover px-2 py-0.5 text-xs text-text-subtle">
                        {count}
                      </span>
                    )}
                  </button>
                )}

                {project.id !== INBOX_PROJECT_ID && !isEditing && (
                  <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 group-hover:flex">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProject(project.id);
                      }}
                      className="rounded p-1 text-text-subtle hover:bg-danger/10 hover:text-danger"
                      aria-label="Delete project"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {addingProject ? (
          <div className="mt-2 px-2">
            <input
              autoFocus
              placeholder="Project name"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddProject();
                if (e.key === 'Escape') {
                  setAddingProject(false);
                  setNewProjectName('');
                }
              }}
              onBlur={() => {
                if (newProjectName.trim()) handleAddProject();
                else setAddingProject(false);
              }}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text outline-none focus:border-accent"
            />
          </div>
        ) : (
          <div className="mt-2 px-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-text-muted"
              onClick={() => setAddingProject(true)}
            >
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </div>
        )}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-text-subtle">
          <Settings className="h-4 w-4" />
          <span className="text-xs">Antigravity Tasks v1</span>
        </div>
      </div>
    </>
  );

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-border bg-surface transition-transform md:static md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

export function SidebarToggle({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="rounded-lg p-2 text-text-muted hover:bg-surface-hover md:hidden"
      aria-label="Open menu"
    >
      <Menu className="h-5 w-5" />
    </button>
  );
}
