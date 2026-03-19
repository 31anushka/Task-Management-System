'use client';
import { Task } from '@/types';
import { CheckCircle2, Circle, Clock, ListTodo } from 'lucide-react';

interface StatsCardsProps {
  tasks: Task[];
  total: number;
}

export default function StatsCards({ tasks, total }: StatsCardsProps) {
  const completed = tasks.filter(t => t.status === 'COMPLETED').length;
  const inProgress = tasks.filter(t => t.status === 'IN_PROGRESS').length;
  const pending = tasks.filter(t => t.status === 'PENDING').length;

  const stats = [
    { label: 'Total', value: total, icon: ListTodo, color: 'text-slate-600', bg: 'bg-slate-100' },
    { label: 'Pending', value: pending, icon: Circle, color: 'text-slate-500', bg: 'bg-slate-100' },
    { label: 'In Progress', value: inProgress, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {stats.map(({ label, value, icon: Icon, color, bg }) => (
        <div key={label} className="card p-4 flex items-center gap-3">
          <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
            <Icon size={17} className={color} />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-900 leading-none">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
