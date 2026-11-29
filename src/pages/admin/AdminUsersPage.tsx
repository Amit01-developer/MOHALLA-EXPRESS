import { useState } from 'react';
import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { formatDate } from '../../utils/date';
import type { UserRole } from '../../types';

type RoleFilter = 'all' | UserRole;

export default function AdminUsersPage() {
  const [state, updateState] = useStore();
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');

  const users = state.users.filter(u => u.role !== 'admin' && (roleFilter === 'all' || u.role === roleFilter));

  const toggleActive = (userId: string) => {
    updateState(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === userId ? { ...u, isActive: !u.isActive } : u),
    }));
  };

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-5">Users</h1>

        {/* Role tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {(['all', 'customer', 'shopkeeper', 'delivery'] as RoleFilter[]).map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors capitalize ${
                roleFilter === r ? 'bg-navy text-white' : 'bg-white border border-gray-200 text-text hover:bg-bg-alt'
              }`}
            >
              {r === 'all' ? 'All' : r}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg-alt border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden md:table-cell">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Role</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden sm:table-cell">Phone</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden lg:table-cell">Joined</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-bg-alt/50">
                    <td className="px-4 py-3 font-medium text-text">{u.name}</td>
                    <td className="px-4 py-3 text-muted hidden md:table-cell">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        u.role === 'customer' ? 'bg-blue-100 text-blue-700' :
                        u.role === 'shopkeeper' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted hidden sm:table-cell">{u.phone}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                        u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted hidden lg:table-cell">{formatDate(u.createdAt)}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleActive(u.id)}
                        className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
                          u.isActive
                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                            : 'bg-green-50 text-green-600 hover:bg-green-100'
                        }`}
                      >
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && (
              <p className="text-center text-muted py-10 text-sm">No users found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
