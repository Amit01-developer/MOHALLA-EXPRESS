import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { StatusBadge } from '../components/StatusBadge';
import { useStore } from '../store/useStore';
import { formatINR } from '../utils/currency';
import { formatDateTime } from '../utils/date';
import type { OrderStatus } from '../types';

const statusOrder: OrderStatus[] = [
  'Placed', 'Accepted', 'Preparing', 'Ready for Pickup',
  'Assigned', 'Picked Up', 'Out for Delivery', 'Delivered',
];

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [state] = useStore();

  const order = state.orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <h2 className="text-xl font-bold text-text mb-2">Order not found</h2>
          <Link to="/orders" className="text-fresh-green hover:underline text-sm">← Back to orders</Link>
        </div>
      </div>
    );
  }

  const isRejected = order.status === 'Rejected';

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link to="/orders" className="flex items-center gap-1 text-sm text-muted hover:text-text mb-6">
          <ArrowLeft size={15} /> Back to Orders
        </Link>

        <div className="flex items-start justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-text">Order #{order.id}</h1>
            <p className="text-sm text-muted mt-0.5">{formatDateTime(order.placedAt)}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        {isRejected && order.rejectionReason && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-sm text-red-600">
            <strong>Rejected:</strong> {order.rejectionReason}
          </div>
        )}

        {/* Store & Items */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
          <h2 className="font-semibold text-text mb-3">{order.storeName}</h2>
          <div className="space-y-2">
            {order.items.map(item => (
              <div key={item.productId} className="flex justify-between text-sm">
                <span className="text-text">{item.name} × {item.quantity} <span className="text-muted">({item.unit})</span></span>
                <span className="font-medium">{formatINR(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-50 mt-3 pt-3 space-y-1 text-sm">
            <div className="flex justify-between text-muted"><span>Subtotal</span><span>{formatINR(order.subtotal)}</span></div>
            <div className="flex justify-between text-muted"><span>Delivery Fee</span><span>{formatINR(order.deliveryFee)}</span></div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatINR(order.discount)}</span></div>
            )}
            <div className="flex justify-between font-bold text-text"><span>Total</span><span>{formatINR(order.total)}</span></div>
          </div>
        </div>

        {/* Address & Payment */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
          <h2 className="font-semibold text-text mb-2">Delivery Address</h2>
          <p className="text-sm text-text">{order.deliveryAddress.recipientName}</p>
          <p className="text-sm text-muted">{order.deliveryAddress.line1}, {order.deliveryAddress.city} — {order.deliveryAddress.pincode}</p>
          <div className="mt-3 pt-3 border-t border-gray-50 flex gap-6 text-sm">
            <div>
              <span className="text-muted">Payment</span>
              <p className="font-medium text-text">{order.paymentMethod}</p>
            </div>
            <div>
              <span className="text-muted">Status</span>
              <p className="font-medium text-text">{order.paymentStatus}</p>
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-text mb-4">Order Timeline</h2>
          {isRejected ? (
            <div className="space-y-3">
              {order.statusHistory.map((entry, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-red-100">
                    <XCircle size={14} className="text-red-500" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-text">{entry.status}</p>
                    <p className="text-xs text-muted">{formatDateTime(entry.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {statusOrder.map(step => {
                const hit = order.statusHistory.find(h => h.status === step);
                const isCurrent = order.status === step;
                const done = !!hit;
                return (
                  <div key={step} className="flex gap-3 items-start">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${done ? 'bg-fresh-green' : 'bg-gray-100'}`}>
                      {done ? (
                        <CheckCircle size={14} className="text-white" />
                      ) : (
                        <Clock size={14} className="text-gray-400" />
                      )}
                    </div>
                    <div>
                      <p className={`font-medium text-sm ${isCurrent ? 'text-fresh-green' : done ? 'text-text' : 'text-muted'}`}>
                        {step} {isCurrent && '← Current'}
                      </p>
                      {hit && <p className="text-xs text-muted">{formatDateTime(hit.timestamp)}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
