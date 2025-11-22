import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { TaskStatus } from '../types';

interface Props {
  initial?: {
    title?: string;
    description?: string;
    status?: TaskStatus;
  };
  submitLabel?: string;
  loading?: boolean;
  onSubmit: (payload: { title: string; description: string; status: TaskStatus }) => Promise<void> | void;
  onCancel?: () => void;
}

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

export function TaskForm({ initial, submitLabel = 'Save task', loading, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [status, setStatus] = useState<TaskStatus>(initial?.status || 'open');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initial?.title || '');
    setDescription(initial?.description || '');
    setStatus(initial?.status || 'open');
  }, [initial]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    setError('');
    await onSubmit({ title: title.trim(), description: description.trim(), status });
    if (!initial) {
      setTitle('');
      setDescription('');
      setStatus('open');
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-3"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {error && (
        <motion.div
          className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.div>
      )}
      <div>
        <label className="text-sm font-semibold text-slate-700">Title</label>
        <input
          className="input mt-1"
          placeholder="Ship onboarding experience"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700">Description</label>
        <textarea
          className="input mt-1 min-h-[80px]"
          placeholder="What needs to be done?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <label className="text-sm font-semibold text-slate-700">Status</label>
          <select className="input w-40" value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          {onCancel && (
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : submitLabel}
          </button>
        </div>
      </div>
    </motion.form>
  );
}
