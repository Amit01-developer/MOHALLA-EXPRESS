import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { StatusBadge } from '../../components/StatusBadge';
import { useStore } from '../../store/useStore';
import { formatINR } from '../../utils/currency';
import { formatDateTime } from '../../utils/date';
import type { OrderStatus } from '../../types';

const STATUS_FILTERS: (OrderStatus | 'All')[] = [
  'All', 'Placed', 'Accepted', 'Preparing', 'Ready for Pickup',
  'Assigned', 'Picked Up', 'Out for Delivery', 'Delivered', 'Rejected',
];

export default function AdminOrdersPage() {
  const [state] = useStore();
  const [filter, setFilter] = useState<OrderStatus | 'All'>('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const orders = [...state.orders]
    .filter(o => filter === 'All' || o.status === filter)
    .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime());

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-5">All Orders</h1>

        {/* Filter */}
        <div className="mb-5">
          <select
            value={filter}
            onChange={e => setFilter(e.target.value as OrderStatus | 'All')}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green bg-white"
          >
            {STATUS_FILTERS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg-alt border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Order ID</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden md:table-cell">Customer</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden sm:table-cell">Store</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Total</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden lg:table-cell">Date</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map(order => {
                  const customer = state.users.find(u => u.id === order.customerId);
                  const isExpanded = expanded === order.id;
                  return (
                    <React.Fragment key={order.id}>
                      <tr className="hover:bg-bg-alt/50">
                        <td className="px-4 py-3 font-mono text-xs text-muted">{order.id}</td>
                        <td className="px-4 py-3 text-text hidden md:table-cell">{customer?.name ?? '—'}</td>
                        <td className="px-4 py-3 text-text hidden sm:table-cell">{order.storeName}</td>
                        <td className="px-4 py-3 font-bold text-navy">{formatINR(order.total)}</td>
                        <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                        <td className="px-4 py-3 text-muted hidden lg:table-cell">{formatDateTime(order.placedAt)}</td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setExpanded(isExpanded ? null : order.id)}
                            className="text-muted hover:text-text"
                          >
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr>
                          <td colSpan={7} className="px-4 pb-3 bg-bg-alt/30">
                            <div className="text-xs text-muted space-y-1 pt-1">
                              <p><strong>Items:</strong> {order.items.map(i => `${i.name} ×${i.quantity}`).join(', ')}</p>
                              <p><strong>Address:</strong> {order.deliveryAddress.line1}, {order.deliveryAddress.city}</p>
                              <p><strong>Payment:</strong> {order.paymentMethod} · {order.paymentStatus}</p>
                              {order.couponCode && <p><strong>Coupon:</strong> {order.couponCode}</p>}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
            {orders.length === 0 && (
              <p className="text-center text-muted py-10 text-sm">No orders found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
