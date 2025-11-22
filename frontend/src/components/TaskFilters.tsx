import type { TaskStatus } from '../types';

interface Props {
  search: string;
  status: TaskStatus | '';
  onChange: (value: { search: string; status: TaskStatus | '' }) => void;
}

export function TaskFilters({ search, status, onChange }: Props) {
  return (
    <div className="glass flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex-1">
          <label className="text-xs font-semibold uppercase text-slate-500">Search</label>
          <input
            className="input mt-1"
            placeholder="Search by title or description"
            value={search}
            onChange={(e) => onChange({ search: e.target.value, status })}
          />
        </div>
        <div className="w-full sm:w-48">
          <label className="text-xs font-semibold uppercase text-slate-500">Status</label>
          <select
            className="input mt-1"
            value={status}
            onChange={(e) => onChange({ search, status: e.target.value as TaskStatus | '' })}
          >
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="btn-secondary" onClick={() => onChange({ search: '', status: '' })}>
          Reset
        </button>
      </div>
    </div>
  );
}
