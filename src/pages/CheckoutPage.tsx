import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { useCartContext } from '../contexts/CartContext';
import { useSession } from '../hooks/useSession';
import { useStore } from '../store/useStore';
import { formatINR } from '../utils/currency';
import type { Order, OrderStatus, Address } from '../types';

interface LocationState {
  selectedAddressId?: string;
  appliedCoupon?: { code: string; discount: number } | null;
  deliveryFee?: number;
  discount?: number;
  grandTotal?: number;
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartContext();
  const { session } = useSession();
  const [state, updateState] = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const loc = (location.state as LocationState) ?? {};
  const deliveryFee = loc.deliveryFee ?? 30;
  const discount = loc.discount ?? 0;
  const grandTotal = loc.grandTotal ?? (total + deliveryFee - discount);
  const couponCode = loc.appliedCoupon?.code;

  const user = session ? state.users.find(u => u.id === session.userId) : null;
  const addresses: Address[] = user?.savedAddresses ?? [];
  const [selectedAddressId, setSelectedAddressId] = useState(loc.selectedAddressId ?? addresses[0]?.id ?? '');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Online'>('COD');
  const [error, setError] = useState('');

  const selectedAddress = addresses.find(a => a.id === selectedAddressId);

  const getWhatsAppText = () => {
    const lines = items.map(i => `${i.name} x${i.quantity} @ ${formatINR(i.price)}`).join('%0A');
    return encodeURIComponent(`Hi! I want to place an order:%0A${decodeURIComponent(lines)}%0ATotal: ${formatINR(grandTotal)}`);
  };

  const handlePlaceOrder = () => {
    setError('');
    if (!selectedAddress) {
      setError('Please select a delivery address.');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    const store = state.stores.find(s => s.id === items[0]?.storeId);
    if (!store) { setError('Store not found.'); return; }

    const orderId = `ord_${Date.now()}`;
    const now = new Date().toISOString();
    const status: OrderStatus = 'Placed';

    const newOrder: Order = {
      id: orderId,
      customerId: session!.userId,
      storeId: store.id,
      storeName: store.name,
      items: items.map(i => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        unit: i.unit,
        quantity: i.quantity,
        imageUrl: i.imageUrl,
      })),
      deliveryAddress: selectedAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'Online' ? 'Paid' : 'Pending',
      subtotal: total,
      deliveryFee,
      discount,
      total: grandTotal,
      couponCode,
      status,
      statusHistory: [{ status, timestamp: now }],
      placedAt: now,
      estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
    };

    updateState(prev => ({
      ...prev,
      orders: [...prev.orders, newOrder],
      activityFeed: [
        {
          id: `act_${Date.now()}`,
          type: 'order_placed',
          description: `New order #${orderId} placed at ${store.name}`,
          timestamp: now,
        },
        ...prev.activityFeed,
      ],
    }));

    clearCart();
    navigate(`/orders/${orderId}`, { state: { justPlaced: true } });
  };

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-text mb-6">Checkout</h1>

        {/* Address */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
          <h2 className="font-semibold text-text mb-3">Delivery Address</h2>
          {addresses.length === 0 ? (
            <p className="text-sm text-muted">No saved addresses found.</p>
          ) : (
            <div className="space-y-2">
              {addresses.map(addr => (
                <label key={addr.id} className="flex gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="addr"
                    value={addr.id}
                    checked={selectedAddressId === addr.id}
                    onChange={() => setSelectedAddressId(addr.id)}
                    className="mt-1 accent-fresh-green"
                  />
                  <div>
                    <p className="font-medium text-sm">{addr.label} — {addr.recipientName}</p>
                    <p className="text-xs text-muted">{addr.line1}, {addr.city} — {addr.pincode}</p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Payment */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
          <h2 className="font-semibold text-text mb-3">Payment Method</h2>
          <div className="flex flex-col gap-2">
            {(['COD', 'Online'] as const).map(method => (
              <label key={method} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                  className="accent-fresh-green"
                />
                <div>
                  <span className="font-medium text-sm text-text">
                    {method === 'COD' ? 'Cash on Delivery' : 'Online Payment'}
                  </span>
                  {method === 'Online' && (
                    <span className="ml-2 text-xs text-accent font-medium">(Simulated Online Payment)</span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
          <h2 className="font-semibold text-text mb-3">Order Summary</h2>
          <div className="space-y-1.5 text-sm">
            {items.map(i => (
              <div key={i.productId} className="flex justify-between text-muted">
                <span>{i.name} × {i.quantity}</span>
                <span>{formatINR(i.price * i.quantity)}</span>
              </div>
            ))}
            <div className="border-t border-gray-50 pt-2 flex justify-between text-muted">
              <span>Subtotal</span><span>{formatINR(total)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Delivery Fee</span><span>{formatINR(deliveryFee)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount {couponCode ? `(${couponCode})` : ''}</span>
                <span>-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-text text-base border-t border-gray-100 pt-2">
              <span>Total</span><span>{formatINR(grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/919876500000?text=${getWhatsAppText()}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full border-2 border-green-500 text-green-600 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors mb-3"
        >
          <MessageCircle size={18} />
          Order via WhatsApp (Demo: +91 9876500000)
        </a>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-2 text-sm mb-3">
            {error}
          </div>
        )}

        <button
          onClick={handlePlaceOrder}
          className="w-full bg-navy text-white py-3 rounded-xl font-bold hover:bg-navy/90 transition-colors text-base"
        >
          Place Order — {formatINR(grandTotal)}
        </button>
      </div>
    </div>
  );
}
