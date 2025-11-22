import { useState } from 'react';
import type { FormEvent } from 'react';
import type { User } from '../types';

interface Props {
  user: User;
  onUpdateName: (name: string) => Promise<void>;
}

export function ProfileCard({ user, onUpdateName }: Props) {
  const [name, setName] = useState(user.name);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setStatus('Name cannot be empty.');
      return;
    }
    setLoading(true);
    try {
      await onUpdateName(name.trim());
      setStatus('Profile updated.');
    } catch (err: any) {
      setStatus(err?.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass relative flex flex-col gap-4 p-6">
      <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-sky-100 blur-2xl" />
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-500">Account</p>
          <h2 className="text-xl font-bold text-ink">Your profile</h2>
          <p className="text-sm text-slate-500">Manage display details and review your identity.</p>
        </div>
        <div className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">Authenticated</div>
      </div>
      <div className="relative z-10">
        <div className="grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          <div>
            <p className="font-semibold text-slate-800">Email</p>
            <p className="mt-1">{user.email}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Member since</p>
            <p className="mt-1">{new Date(user.created_at || '').toLocaleDateString()}</p>
          </div>
        </div>
        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-semibold text-slate-700">Display name</label>
            <input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
            {status && <p className="text-xs font-medium text-slate-600">{status}</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
