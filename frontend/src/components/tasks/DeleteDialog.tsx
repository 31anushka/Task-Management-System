'use client';
import { Loader2, Trash2 } from 'lucide-react';

interface DeleteDialogProps {
  taskTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function DeleteDialog({ taskTitle, onConfirm, onCancel, isLoading }: DeleteDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative w-full max-w-sm card p-6 animate-scale-in">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <Trash2 size={18} className="text-red-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">Delete Task</h2>
            <p className="text-sm text-slate-500">This action cannot be undone.</p>
          </div>
        </div>
        <p className="text-sm text-slate-600 mb-5 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
          &ldquo;<span className="font-medium text-slate-900">{taskTitle}</span>&rdquo;
        </p>
        <div className="flex gap-2">
          <button onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
          <button onClick={onConfirm} disabled={isLoading} className="btn-danger flex-1">
            {isLoading ? <><Loader2 size={14} className="animate-spin" /> Deleting…</> : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
