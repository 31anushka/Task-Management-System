'use client';
import { useCallback, useEffect, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { TaskFilters } from '@/types';
import { cn } from '@/lib/utils';

interface TaskFiltersBarProps {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
  totalTasks: number;
}

export default function TaskFiltersBar({ filters, onChange, totalTasks }: TaskFiltersBarProps) {
  const [searchInput, setSearchInput] = useState(filters.search || '');

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput !== filters.search) {
        onChange({ ...filters, search: searchInput, page: 1 });
      }
    }, 350);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const handleStatus = useCallback((status: string) => {
    onChange({ ...filters, status: status as TaskFilters['status'], page: 1 });
  }, [filters, onChange]);

  const handlePriority = useCallback((priority: string) => {
    onChange({ ...filters, priority: priority as TaskFilters['priority'], page: 1 });
  }, [filters, onChange]);

  const clearFilters = () => {
    setSearchInput('');
    onChange({ page: 1, limit: filters.limit });
  };

  const hasFilters = filters.search || filters.status || filters.priority;

  const statusTabs = [
    { value: '', label: 'All' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'IN_PROGRESS', label: 'In Progress' },
    { value: 'COMPLETED', label: 'Completed' },
  ];

  return (
    <div className="space-y-3">
      {/* Search + Filter row */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="input pl-9 pr-8"
          />
          {searchInput && (
            <button
              onClick={() => setSearchInput('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <select
            value={filters.priority || ''}
            onChange={(e) => handlePriority(e.target.value)}
            className="input w-auto text-sm"
          >
            <option value="">All Priorities</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>

          <select
            value={`${filters.sortBy || 'createdAt'}:${filters.sortOrder || 'desc'}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split(':');
              onChange({ ...filters, sortBy, sortOrder: sortOrder as 'asc' | 'desc', page: 1 });
            }}
            className="input w-auto text-sm"
          >
            <option value="createdAt:desc">Newest first</option>
            <option value="createdAt:asc">Oldest first</option>
            <option value="dueDate:asc">Due date ↑</option>
            <option value="dueDate:desc">Due date ↓</option>
            <option value="priority:desc">Priority ↓</option>
            <option value="title:asc">Title A→Z</option>
          </select>
        </div>
      </div>

      {/* Status tabs + meta */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleStatus(tab.value)}
              className={cn(
                'px-3 py-1 text-xs font-medium rounded-md transition-all',
                (filters.status || '') === tab.value
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{totalTasks} task{totalTasks !== 1 ? 's' : ''}</span>
          {hasFilters && (
            <button onClick={clearFilters}
              className="flex items-center gap-1 text-xs text-brand-600 hover:text-brand-700">
              <SlidersHorizontal size={11} /> Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
