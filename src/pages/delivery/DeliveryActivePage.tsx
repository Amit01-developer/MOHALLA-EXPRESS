import { Link } from 'react-router-dom';
import { MapPin, Package } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { StatusBadge } from '../../components/StatusBadge';
import { useStore } from '../../store/useStore';
import { useSession } from '../../hooks/useSession';
import { formatINR } from '../../utils/currency';
import type { OrderStatus } from '../../types';

export default function DeliveryActivePage() {
  const [state, updateState] = useStore();
  const { session } = useSession();

  const activeOrders = state.orders.filter(
    o => o.deliveryPartnerId === session?.userId && o.status !== 'Delivered' && o.status !== 'Rejected'
  );

  const updateStatus = (orderId: string, status: OrderStatus) => {
    updateState(prev => ({
      ...prev,
      orders: prev.orders.map(o =>
        o.id === orderId
          ? {
              ...o,
              status,
              statusHistory: [...o.statusHistory, { status, timestamp: new Date().toISOString() }],
            }
          : o
      ),
    }));
  };

  if (activeOrders.length === 0) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <Package size={56} className="text-gray-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-text mb-1">No active delivery</h2>
          <p className="text-muted text-sm mb-5">Accept an order from the dashboard.</p>
          <Link to="/delivery" className="text-fresh-green font-medium hover:underline">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-6">Active Deliveries</h1>
        <div className="space-y-4">
          {activeOrders.map(order => {
            const orderStore = state.stores.find(s => s.id === order.storeId);
            return (
              <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-mono text-muted">#{order.id}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <span className="font-bold text-navy">{formatINR(order.total)}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="bg-bg-alt rounded-lg p-3">
                    <p className="text-xs text-muted mb-1 flex items-center gap-1"><MapPin size={11} /> Pickup</p>
                    <p className="font-medium text-text">{orderStore?.name ?? order.storeName}</p>
                    <p className="text-xs text-muted">{orderStore?.address}</p>
                  </div>
                  <div className="bg-bg-alt rounded-lg p-3">
                    <p className="text-xs text-muted mb-1 flex items-center gap-1"><MapPin size={11} /> Deliver to</p>
                    <p className="font-medium text-text">{order.deliveryAddress.recipientName}</p>
                    <p className="text-xs text-muted">{order.deliveryAddress.line1}, {order.deliveryAddress.city}</p>
                  </div>
                </div>

                <div className="text-xs text-muted mb-4">
                  <strong>Items:</strong> {order.items.map(i => `${i.name} ×${i.quantity}`).join(', ')}
                </div>

                {order.status === 'Assigned' && (
                  <button
                    onClick={() => updateStatus(order.id, 'Picked Up')}
                    className="w-full bg-teal-500 text-white py-2.5 rounded-lg font-semibold hover:bg-teal-600 transition-colors"
                  >
                    Mark Picked Up
                  </button>
                )}
                {order.status === 'Picked Up' && (
                  <button
                    onClick={() => updateStatus(order.id, 'Out for Delivery')}
                    className="w-full bg-cyan-500 text-white py-2.5 rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
                  >
                    Mark Out for Delivery
                  </button>
                )}
                {order.status === 'Out for Delivery' && (
                  <button
                    onClick={() => updateStatus(order.id, 'Delivered')}
                    className="w-full bg-fresh-green text-white py-2.5 rounded-lg font-semibold hover:bg-emerald-500 transition-colors"
                  >
                    Mark Delivered ✓
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
