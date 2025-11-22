import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/dashboard" className="flex items-center gap-2 text-lg font-semibold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-mint-500 text-white shadow-md">
            S
          </span>
          <span>SkyNote Dashboard</span>
        </Link>
        <div className="flex items-center gap-4">
          {user && (
            <div className="hidden text-sm font-medium text-slate-600 sm:flex sm:flex-col sm:items-end">
              <span className="text-ink">{user.name}</span>
              <span className="text-xs text-slate-500">{user.email}</span>
            </div>
          )}
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </div>
    </header>
  );
}
