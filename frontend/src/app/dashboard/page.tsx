'use client';
import { useState, useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import { Plus, RefreshCw } from 'lucide-react';
import { Task, TaskFilters, CreateTaskInput } from '@/types';
import { tasksApi } from '@/lib/tasks.api';
import { getErrorMessage } from '@/lib/utils';
import { useAuthStore } from '@/store/auth.store';

import TaskCard from '@/components/tasks/TaskCard';
import TaskModal from '@/components/tasks/TaskModal';
import DeleteDialog from '@/components/tasks/DeleteDialog';
import TaskFiltersBar from '@/components/tasks/TaskFiltersBar';
import PaginationBar from '@/components/tasks/PaginationBar';
import StatsCards from '@/components/tasks/StatsCards';

const DEFAULT_FILTERS: TaskFilters = { page: 1, limit: 10, sortBy: 'createdAt', sortOrder: 'desc' };

export default function DashboardPage() {
  const { user } = useAuthStore();

  // Data state
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 0, hasNext: false, hasPrev: false });
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  const fetchTasks = useCallback(async (f: TaskFilters) => {
    setIsLoading(true);
    try {
      const res = await tasksApi.getAll(f);
      setTasks(res.data);
      setPagination(res.pagination);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks(filters);
  }, [filters, fetchTasks]);

  const handleFiltersChange = (newFilters: TaskFilters) => {
    setFilters(newFilters);
  };

  const handleCreate = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleSave = async (data: CreateTaskInput) => {
    setIsMutating(true);
    try {
      if (editingTask) {
        await tasksApi.update(editingTask.id, data);
        toast.success('Task updated');
      } else {
        await tasksApi.create(data);
        toast.success('Task created');
      }
      setShowModal(false);
      setEditingTask(null);
      fetchTasks(filters);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsMutating(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingTask) return;
    setIsMutating(true);
    try {
      await tasksApi.delete(deletingTask.id);
      toast.success('Task deleted');
      setDeletingTask(null);
      fetchTasks(filters);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsMutating(false);
    }
  };

  const handleToggle = async (task: Task) => {
    try {
      const updated = await tasksApi.toggle(task.id);
      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
      toast.success(updated.status === 'COMPLETED' ? 'Marked complete ✓' : 'Marked as pending');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Good {getGreeting()},{' '}
            <span className="text-brand-600">{user?.name?.split(' ')[0]}</span> 👋
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">Here&apos;s what&apos;s on your plate today.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => fetchTasks(filters)} className="btn-secondary"
            title="Refresh" disabled={isLoading}>
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
          </button>
          <button onClick={handleCreate} className="btn-primary">
            <Plus size={15} /> New Task
          </button>
        </div>
      </div>

      {/* Stats */}
      <StatsCards tasks={tasks} total={pagination.total} />

      {/* Filters */}
      <div className="card p-4 mb-4">
        <TaskFiltersBar
          filters={filters}
          onChange={handleFiltersChange}
          totalTasks={pagination.total}
        />
      </div>

      {/* Task list */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card p-4 animate-pulse">
              <div className="flex gap-3">
                <div className="w-5 h-5 bg-slate-100 rounded-full mt-0.5" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-100 rounded w-2/3" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Plus size={28} className="text-slate-300" />
          </div>
          <h3 className="text-base font-semibold text-slate-900 mb-1">
            {filters.search || filters.status || filters.priority ? 'No matching tasks' : 'No tasks yet'}
          </h3>
          <p className="text-sm text-slate-500 mb-4">
            {filters.search || filters.status || filters.priority
              ? 'Try adjusting your filters or search query.'
              : 'Create your first task to get started.'}
          </p>
          {!filters.search && !filters.status && !filters.priority && (
            <button onClick={handleCreate} className="btn-primary mx-auto">
              <Plus size={15} /> Create Task
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2 animate-fade-in">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={setDeletingTask}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {!isLoading && tasks.length > 0 && (
        <PaginationBar
          pagination={pagination}
          onPageChange={(p) => setFilters(f => ({ ...f, page: p }))}
        />
      )}

      {/* Modals */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => { setShowModal(false); setEditingTask(null); }}
          onSave={handleSave}
          isLoading={isMutating}
        />
      )}

      {deletingTask && (
        <DeleteDialog
          taskTitle={deletingTask.title}
          onConfirm={handleDelete}
          onCancel={() => setDeletingTask(null)}
          isLoading={isMutating}
        />
      )}
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 18) return 'afternoon';
  return 'evening';
}
