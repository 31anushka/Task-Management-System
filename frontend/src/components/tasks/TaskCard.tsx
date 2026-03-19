'use client';
import { Task } from '@/types';
import { cn, formatDate, STATUS_LABELS, PRIORITY_LABELS, STATUS_COLORS, PRIORITY_COLORS } from '@/lib/utils';
import { Calendar, Edit2, Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggle: (task: Task) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const isCompleted = task.status === 'COMPLETED';

  return (
    <div className={cn(
      'card p-4 group transition-all duration-200 hover:shadow-md hover:border-slate-300',
      isCompleted && 'opacity-70'
    )}>
      <div className="flex items-start gap-3">
        {/* Toggle button */}
        <button
          onClick={() => onToggle(task)}
          className="mt-0.5 flex-shrink-0 text-slate-300 hover:text-brand-500 transition-colors"
          title={isCompleted ? 'Mark as pending' : 'Mark as complete'}
        >
          {isCompleted
            ? <CheckCircle2 size={20} className="text-emerald-500" />
            : task.status === 'IN_PROGRESS'
              ? <Clock size={20} className="text-blue-400" />
              : <Circle size={20} />
          }
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={cn(
              'text-sm font-medium text-slate-900 leading-snug',
              isCompleted && 'line-through text-slate-400'
            )}>
              {task.title}
            </h3>
            {/* Actions - visible on hover */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button onClick={() => onEdit(task)}
                className="p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                title="Edit">
                <Edit2 size={13} />
              </button>
              <button onClick={() => onDelete(task)}
                className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Delete">
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {task.description && (
            <p className="mt-1 text-xs text-slate-500 line-clamp-2">{task.description}</p>
          )}

          {/* Badges + Date */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className={cn('badge', STATUS_COLORS[task.status])}>
              {STATUS_LABELS[task.status]}
            </span>
            <span className={cn('badge', PRIORITY_COLORS[task.priority])}>
              {PRIORITY_LABELS[task.priority]}
            </span>
            {task.dueDate && (
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Calendar size={11} />
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
