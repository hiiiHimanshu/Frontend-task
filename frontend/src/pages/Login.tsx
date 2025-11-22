import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { login, user, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setFormError('Email and password are required.');
      return;
    }
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }
    setFormError('');
    setLoading(true);
    try {
      await login(email, password);
      const from = (location.state as any)?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } catch {
      // error handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <motion.div
        className="glass relative w-full max-w-md px-8 py-10"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="absolute -left-10 -top-10 h-20 w-20 rounded-full bg-sky-100 blur-2xl" />
        <div className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-mint-100 blur-2xl" />
        <div className="relative z-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-500">Welcome Back</p>
          <h1 className="text-2xl font-bold text-ink">Secure login to continue</h1>
          <p className="mt-1 text-sm text-slate-500">Use the credentials you registered with to access the dashboard.</p>

          {(formError || error) && (
            <div className="mt-4 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
              {formError || error}
            </div>
          )}

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-semibold text-slate-700">Email</label>
              <input
                className="input mt-1"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <input
                className="input mt-1"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>
            <button className="btn-primary w-full" type="submit" disabled={loading}>
              {loading ? 'Signing you in...' : 'Login'}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-slate-600">
            Need an account?{' '}
            <Link className="font-semibold text-sky-600 hover:text-sky-700" to="/register">
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default LoginPage;
