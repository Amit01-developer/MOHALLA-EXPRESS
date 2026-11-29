import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { useSession } from '../hooks/useSession';
import type { UserRole } from '../types';

const ROLE_HOME: Record<UserRole, string> = {
  customer: '/shop',
  shopkeeper: '/kirana',
  delivery: '/delivery',
  admin: '/admin',
};

export default function LoginPage() {
  const [state] = useStore();
  const { login } = useSession();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    const user = state.users.find(
      u => u.email === email && u.password === password && u.role === role
    );

    if (!user) {
      setError('Invalid credentials or role. Please check and try again.');
      return;
    }

    if (!user.isActive) {
      setError('Your account has been deactivated. Please contact support.');
      return;
    }

    login({ userId: user.id, role: user.role, loginAt: new Date().toISOString() });
    navigate(ROLE_HOME[user.role]);
  };

  return (
    <div className="min-h-screen bg-bg-alt flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-1">
            <span className="text-navy font-extrabold text-xl">MOHALLA</span>
            <span className="text-fresh-green font-extrabold text-xl">EXPRESS</span>
          </Link>
          <h1 className="text-xl font-bold text-text mt-3">Welcome back</h1>
          <p className="text-sm text-muted mt-1">Sign in to your account</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-1">Role</label>
            <select
              value={role}
              onChange={e => setRole(e.target.value as UserRole)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green bg-bg-alt"
            >
              <option value="customer">Customer</option>
              <option value="shopkeeper">Shopkeeper</option>
              <option value="delivery">Delivery Partner</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-navy text-white py-2.5 rounded-lg font-semibold hover:bg-navy/90 transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-muted">
          <span>Demo credentials shown on login</span>
        </div>

        <div className="mt-4 p-3 bg-bg-alt rounded-lg text-xs text-muted space-y-1">
          <p><strong>Customer:</strong> priya@demo.com / demo123</p>
          <p><strong>Shopkeeper:</strong> ramesh@demo.com / demo123</p>
          <p><strong>Delivery:</strong> arjun@demo.com / demo123</p>
          <p><strong>Admin:</strong> admin@mohalla.in / admin123</p>
        </div>

        <p className="text-center text-sm text-muted mt-4">
          No account?{' '}
          <Link to="/register" className="text-fresh-green font-medium hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
