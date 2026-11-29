import { useState } from 'react';
import { Navbar } from '../../components/Navbar';
import { StatusBadge } from '../../components/StatusBadge';
import { useStore } from '../../store/useStore';
import { useSession } from '../../hooks/useSession';
import { formatINR } from '../../utils/currency';
import { formatDateTime } from '../../utils/date';
import type { Order, OrderStatus } from '../../types';

type Tab = 'All' | 'Placed' | 'Accepted' | 'Preparing' | 'Ready for Pickup';
const TABS: Tab[] = ['All', 'Placed', 'Accepted', 'Preparing', 'Ready for Pickup'];

export default function KiranaOrdersPage() {
  const [state, updateState] = useStore();
  const { session } = useSession();
  const [tab, setTab] = useState<Tab>('All');
  const [rejectModal, setRejectModal] = useState<{ orderId: string } | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const store = state.stores.find(s => s.ownerId === session?.userId);
  const orders = store
    ? [...state.orders]
        .filter(o => o.storeId === store.id && (tab === 'All' || o.status === tab))
        .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())
    : [];

  const updateStatus = (orderId: string, status: OrderStatus, extra?: Partial<Order>) => {
    updateState(prev => ({
      ...prev,
      orders: prev.orders.map(o =>
        o.id === orderId
          ? {
              ...o,
              ...extra,
              status,
              statusHistory: [...o.statusHistory, { status, timestamp: new Date().toISOString() }],
            }
          : o
      ),
    }));
  };

  const handleReject = () => {
    if (!rejectModal) return;
    updateStatus(rejectModal.orderId, 'Rejected', { rejectionReason: rejectReason || 'Rejected by store' });
    setRejectModal(null);
    setRejectReason('');
  };

  if (!store) {
    return (
      <div className="min-h-screen bg-bg"><Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <h2 className="text-xl font-bold">No store found.</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-5">Orders — {store.name}</h1>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t ? 'bg-navy text-white' : 'bg-white border border-gray-200 text-text hover:bg-bg-alt'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {orders.length === 0 ? (
          <p className="text-muted text-sm">No orders in this category.</p>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-xs font-mono text-muted">#{order.id}</span>
                    <StatusBadge status={order.status} />
                    <p className="text-xs text-muted mt-0.5">{formatDateTime(order.placedAt)}</p>
                  </div>
                  <span className="font-bold text-navy">{formatINR(order.total)}</span>
                </div>
                <div className="text-sm text-muted mb-3">
                  {order.items.map(i => `${i.name} ×${i.quantity}`).join(', ')}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {order.status === 'Placed' && (
                    <>
                      <button
                        onClick={() => updateStatus(order.id, 'Accepted')}
                        className="bg-fresh-green text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-500 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => setRejectModal({ orderId: order.id })}
                        className="bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-200 transition-colors"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {order.status === 'Accepted' && (
                    <button
                      onClick={() => updateStatus(order.id, 'Preparing')}
                      className="bg-yellow-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-yellow-600 transition-colors"
                    >
                      Mark Preparing
                    </button>
                  )}
                  {order.status === 'Preparing' && (
                    <button
                      onClick={() => updateStatus(order.id, 'Ready for Pickup')}
                      className="bg-orange-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-orange-600 transition-colors"
                    >
                      Mark Ready for Pickup
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reject modal */}
      {rejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <h3 className="font-bold text-text mb-3">Reason for Rejection</h3>
            <textarea
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              placeholder="e.g. Items out of stock..."
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleReject}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
              >
                Confirm Reject
              </button>
              <button
                onClick={() => setRejectModal(null)}
                className="flex-1 border border-gray-200 text-text py-2 rounded-lg text-sm font-semibold hover:bg-bg-alt transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
