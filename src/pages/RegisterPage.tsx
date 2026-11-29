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

export default function RegisterPage() {
  const [, updateState] = useStore();
  const { login } = useSession();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required.';
    if (!email.trim()) e.email = 'Email is required.';
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email.';
    if (!/^\d{10}$/.test(phone)) e.phone = 'Phone must be exactly 10 digits.';
    if (password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (password !== confirm) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const id = `user_${Date.now()}`;
    const newUser = {
      id,
      role,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone,
      password,
      isActive: true,
      createdAt: new Date().toISOString(),
      savedAddresses: role === 'customer' ? [] : undefined,
      wishlist: role === 'customer' ? [] : undefined,
      isOnline: role === 'delivery' ? false : undefined,
      rating: role === 'delivery' ? 5.0 : undefined,
      totalDeliveries: role === 'delivery' ? 0 : undefined,
    };

    updateState(prev => ({ ...prev, users: [...prev.users, newUser] }));
    login({ userId: id, role, loginAt: new Date().toISOString() });
    navigate(ROLE_HOME[role]);
  };

  const field = (label: string, key: string, el: React.ReactNode) => (
    <div>
      <label className="block text-sm font-medium text-text mb-1">{label}</label>
      {el}
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-alt flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-1">
            <span className="text-navy font-extrabold text-xl">MOHALLA</span>
            <span className="text-fresh-green font-extrabold text-xl">EXPRESS</span>
          </Link>
          <h1 className="text-xl font-bold text-text mt-3">Create an Account</h1>
          <p className="text-sm text-muted mt-1">Join your neighbourhood delivery network</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {field('Role', 'role', (
            <select
              value={role}
              onChange={e => setRole(e.target.value as UserRole)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green bg-bg-alt"
            >
              <option value="customer">Customer</option>
              <option value="shopkeeper">Shopkeeper</option>
              <option value="delivery">Delivery Partner</option>
            </select>
          ))}

          {field('Full Name', 'name', (
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Priya Sharma"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          ))}

          {field('Email', 'email', (
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          ))}

          {field('Phone (10 digits)', 'phone', (
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="9876543210"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
              maxLength={10}
            />
          ))}

          {field('Password', 'password', (
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          ))}

          {field('Confirm Password', 'confirm', (
            <input
              type="password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              placeholder="Repeat your password"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          ))}

          <button
            type="submit"
            className="w-full bg-fresh-green text-white py-2.5 rounded-lg font-semibold hover:bg-emerald-500 transition-colors"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-muted mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-fresh-green font-medium hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
