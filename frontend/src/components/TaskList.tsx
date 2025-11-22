import { AnimatePresence, motion } from 'framer-motion';
import type { Task } from '../types';

interface Props {
  tasks: Task[];
  loading?: boolean;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

function StatusBadge({ status }: { status: Task['status'] }) {
  const color =
    status === 'done' ? 'bg-green-100 text-green-700' : status === 'in_progress' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700';
  const label = status === 'in_progress' ? 'In progress' : status === 'done' ? 'Done' : 'Open';
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{label}</span>;
}

export function TaskList({ tasks, loading, onEdit, onDelete }: Props) {
  if (loading) {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="animate-pulse rounded-2xl border border-slate-100 bg-white/70 p-4 shadow-sm"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="h-4 w-1/2 rounded bg-slate-200" />
            <div className="mt-3 h-3 w-full rounded bg-slate-200" />
            <div className="mt-3 flex justify-between">
              <div className="h-6 w-20 rounded-full bg-slate-200" />
              <div className="h-8 w-32 rounded bg-slate-200" />
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (!tasks.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-6 text-center text-sm text-slate-500 shadow-inner">
        No tasks yet. Create your first item to track progress.
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-500">#{task.id}</p>
                <h3 className="text-lg font-semibold text-ink">{task.title}</h3>
              </div>
              <StatusBadge status={task.status} />
            </div>
            {task.description && <p className="mt-2 text-sm text-slate-600">{task.description}</p>}
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Updated {new Date(task.updated_at).toLocaleString()}</span>
              <div className="flex gap-2">
                <button className="btn-secondary px-3 py-1 text-xs" onClick={() => onEdit(task)}>
                  Edit
                </button>
                <button className="btn-primary px-3 py-1 text-xs" onClick={() => onDelete(task)}>
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
