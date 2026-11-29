import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { useCartContext } from '../contexts/CartContext';
import { useSession } from '../hooks/useSession';
import { useStore } from '../store/useStore';
import { formatINR } from '../utils/currency';
import type { Address } from '../types';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCartContext();
  const { session } = useSession();
  const [state] = useStore();
  const navigate = useNavigate();

  const user = session ? state.users.find(u => u.id === session.userId) : null;
  const addresses: Address[] = user?.savedAddresses ?? [];

  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id ?? '');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  const deliveryFee = 30;
  const discount = appliedCoupon?.discount ?? 0;
  const grandTotal = total + deliveryFee - discount;

  const applyCoupon = () => {
    setCouponError('');
    if (!couponCode.trim()) return;
    const coupon = state.coupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase());
    if (!coupon) { setCouponError('Invalid coupon code.'); return; }
    if (!coupon.isActive) { setCouponError('This coupon is no longer active.'); return; }
    if (new Date(coupon.expiryDate) < new Date()) { setCouponError('This coupon has expired.'); return; }
    if (coupon.usageCount >= coupon.maxUsage) { setCouponError('Coupon usage limit reached.'); return; }
    if (total < coupon.minimumOrder) { setCouponError(`Minimum order of ${formatINR(coupon.minimumOrder)} required.`); return; }

    const disc = coupon.discountType === 'flat'
      ? coupon.discountValue
      : Math.floor(total * coupon.discountValue / 100);
    setAppliedCoupon({ code: coupon.code, discount: disc });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <ShoppingBag size={64} className="text-gray-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-text mb-2">Your cart is empty</h2>
          <p className="text-muted text-sm mb-6">Browse your local kirana stores to add items.</p>
          <Link
            to="/shop"
            className="bg-fresh-green text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-500 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-6">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => (
              <div key={item.productId} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-4 items-center">
                <div className="w-16 h-16 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">🛒</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-text truncate">{item.name}</h3>
                  <p className="text-xs text-muted">{item.unit}</p>
                  <p className="font-bold text-navy mt-1">{formatINR(item.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-bg-alt transition-colors"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="w-6 text-center font-semibold text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-bg-alt transition-colors"
                  >
                    <Plus size={12} />
                  </button>
                </div>
                <button onClick={() => removeItem(item.productId)} className="text-red-400 hover:text-red-600 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {/* Address */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <h3 className="font-semibold text-text mb-3">Delivery Address</h3>
              {addresses.length === 0 ? (
                <p className="text-sm text-muted">No saved addresses. Add one at checkout.</p>
              ) : (
                <div className="space-y-2">
                  {addresses.map(addr => (
                    <label key={addr.id} className="flex gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="address"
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

            {/* Coupon */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <h3 className="font-semibold text-text mb-3">Apply Coupon</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
                />
                <button
                  onClick={applyCoupon}
                  className="bg-fresh-green text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-500 transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-green-600 text-xs mt-1 font-medium">
                  ✓ "{appliedCoupon.code}" applied — {formatINR(appliedCoupon.discount)} discount
                </p>
              )}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 sticky top-20">
              <h3 className="font-bold text-text mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span><span>{formatINR(total)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Delivery Fee</span><span>{formatINR(deliveryFee)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span><span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-text text-base">
                  <span>Total</span><span>{formatINR(grandTotal)}</span>
                </div>
              </div>
              <button
                onClick={() =>
                  navigate('/checkout', {
                    state: { selectedAddressId, appliedCoupon, deliveryFee, discount, grandTotal },
                  })
                }
                className="w-full mt-5 bg-navy text-white py-3 rounded-xl font-semibold hover:bg-navy/90 transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
