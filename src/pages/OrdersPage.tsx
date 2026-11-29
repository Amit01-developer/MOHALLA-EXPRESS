import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { OrderCard } from '../components/OrderCard';
import { useStore } from '../store/useStore';
import { useSession } from '../hooks/useSession';

export default function OrdersPage() {
  const [state] = useStore();
  const { session } = useSession();

  const orders = [...state.orders]
    .filter(o => o.customerId === session?.userId)
    .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime());

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-text mb-6">My Orders</h1>
        {orders.length === 0 ? (
          <div className="text-center py-24">
            <Package size={56} className="text-gray-200 mx-auto mb-4" />
            <h2 className="text-lg font-bold text-text mb-1">No orders yet</h2>
            <p className="text-muted text-sm mb-5">Place your first order from a local kirana store.</p>
            <Link
              to="/shop"
              className="bg-fresh-green text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-500 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(o => (
              <OrderCard key={o.id} order={o} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
