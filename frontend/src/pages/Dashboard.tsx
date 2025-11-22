import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { createTask, deleteTask, fetchTasks, updateProfile, updateTask } from '../api';
import { Header } from '../components/Header';
import { ProfileCard } from '../components/ProfileCard';
import { TaskFilters } from '../components/TaskFilters';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { useAuth } from '../context/AuthContext';
import type { Task, TaskStatus } from '../types';

function DashboardPage() {
  const { user, refreshProfile } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<{ status: TaskStatus | ''; search: string }>({ status: '', search: '' });
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoadingTasks(true);
    fetchTasks({
      status: (filters.status as TaskStatus) || undefined,
      search: filters.search || undefined,
    })
      .then((data) => {
        if (isMounted) setTasks(data);
      })
      .catch((err) => setMessage(err?.response?.data?.message || 'Failed to load tasks'))
      .finally(() => {
        if (isMounted) setLoadingTasks(false);
      });
    return () => {
      isMounted = false;
    };
  }, [filters]);

  const stats = useMemo(() => {
    const open = tasks.filter((t) => t.status === 'open').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const done = tasks.filter((t) => t.status === 'done').length;
    return { open, inProgress, done };
  }, [tasks]);

  const handleCreate = async (payload: { title: string; description: string; status: TaskStatus }) => {
    setFormLoading(true);
    try {
      const newTask = await createTask(payload);
      setTasks((prev) => [newTask, ...prev]);
      setMessage('Task created.');
    } catch (err: any) {
      setMessage(err?.response?.data?.message || 'Failed to create task');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (payload: { title: string; description: string; status: TaskStatus }) => {
    if (!editingTask) return;
    setFormLoading(true);
    try {
      const updated = await updateTask(editingTask.id, payload);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setEditingTask(null);
      setMessage('Task updated.');
    } catch (err: any) {
      setMessage(err?.response?.data?.message || 'Failed to update task');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (task: Task) => {
    const confirm = window.confirm(`Delete "${task.title}"? This cannot be undone.`);
    if (!confirm) return;
    try {
      await deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
      setMessage('Task deleted.');
    } catch (err: any) {
      setMessage(err?.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleProfileUpdate = async (name: string) => {
    await updateProfile({ name });
    await refreshProfile();
  };

  const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const springy = { duration: 0.5, ease: easeOutExpo };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
        <motion.div
          className="grid gap-4 md:grid-cols-3"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08, delayChildren: 0.05, ...springy } },
          }}
        >
          <motion.div className="glass p-5" variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-500">Hello</p>
            <h1 className="text-2xl font-bold text-ink">Welcome back{user ? `, ${user.name}` : ''}</h1>
            <p className="mt-1 text-sm text-slate-600">
              Secure dashboard with JWT auth, Postgres-backed API, and task management with filters.
            </p>
            {message && (
              <motion.div
                className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-inner"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {message}
              </motion.div>
            )}
          </motion.div>
          <motion.div
            className="glass flex items-center justify-between p-5"
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Open</p>
              <h3 className="text-3xl font-bold text-ink">{stats.open}</h3>
              <p className="text-sm text-slate-600">Tasks ready to start</p>
            </div>
            <motion.div
              className="h-14 w-14 rounded-2xl bg-sky-100"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          <motion.div
            className="glass grid grid-cols-2 gap-3 p-5"
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">In progress</p>
              <h3 className="text-2xl font-bold text-ink">{stats.inProgress}</h3>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Done</p>
              <h3 className="text-2xl font-bold text-ink">{stats.done}</h3>
            </div>
            <div className="col-span-2 rounded-xl bg-gradient-to-r from-sky-500/10 to-mint-500/10 p-3 text-xs text-slate-600">
              All data served by the secured Express/Postgres API with JWT cookies.
            </div>
          </motion.div>
        </motion.div>

        {user && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={springy}>
            <ProfileCard user={user} onUpdateName={handleProfileUpdate} />
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={springy}>
          <TaskFilters search={filters.search} status={filters.status} onChange={setFilters} />
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-3">
          <motion.div
            className="glass p-5 lg:col-span-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springy}
          >
            <p className="text-sm font-semibold text-ink">{editingTask ? 'Edit task' : 'Create new task'}</p>
            <p className="text-xs text-slate-500">Titles validated on client and server for safe input.</p>
            <TaskForm
              initial={editingTask || undefined}
              submitLabel={editingTask ? 'Update task' : 'Create task'}
              loading={formLoading}
              onSubmit={editingTask ? handleUpdate : handleCreate}
              onCancel={editingTask ? () => setEditingTask(null) : undefined}
            />
          </motion.div>
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springy}
          >
            <TaskList tasks={tasks} loading={loadingTasks} onEdit={(t) => setEditingTask(t)} onDelete={handleDelete} />
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
