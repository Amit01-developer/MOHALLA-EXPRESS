import { Link } from 'react-router-dom';
import { Star, Package, Truck } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { useSession } from '../../hooks/useSession';
import { formatINR } from '../../utils/currency';
import { formatDateTime } from '../../utils/date';

export default function DeliveryDashboard() {
  const [state, updateState] = useStore();
  const { session } = useSession();

  const partner = state.users.find(u => u.id === session?.userId);
  const today = new Date().toISOString().slice(0, 10);

  const myOrders = state.orders.filter(o => o.deliveryPartnerId === session?.userId);
  const deliveredOrders = myOrders.filter(o => o.status === 'Delivered');
  const todayDeliveries = deliveredOrders.filter(o => o.placedAt.slice(0, 10) === today);

  const available = state.orders.filter(o => o.status === 'Ready for Pickup' && !o.deliveryPartnerId);

  const history = [...myOrders]
    .filter(o => o.status === 'Delivered')
    .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())
    .slice(0, 10);

  const handleAccept = (orderId: string) => {
    updateState(prev => ({
      ...prev,
      orders: prev.orders.map(o =>
        o.id === orderId
          ? {
              ...o,
              deliveryPartnerId: session!.userId,
              status: 'Assigned',
              statusHistory: [...o.statusHistory, { status: 'Assigned', timestamp: new Date().toISOString() }],
            }
          : o
      ),
    }));
  };

  const toggleOnline = () => {
    updateState(prev => ({
      ...prev,
      users: prev.users.map(u =>
        u.id === session?.userId ? { ...u, isOnline: !u.isOnline } : u
      ),
    }));
  };

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text">Delivery Dashboard</h1>
            <p className="text-muted text-sm">{partner?.name}</p>
          </div>
          <button
            onClick={toggleOnline}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              partner?.isOnline ? 'bg-fresh-green text-white' : 'bg-gray-200 text-muted'
            }`}
          >
            {partner?.isOnline ? '🟢 Online' : '⚫ Offline'}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Today's Deliveries", value: todayDeliveries.length, Icon: Truck, color: 'text-fresh-green' },
            { label: 'Total Deliveries', value: partner?.totalDeliveries ?? deliveredOrders.length, Icon: Package, color: 'text-blue-600' },
            { label: 'Rating', value: partner?.rating?.toFixed(1) ?? '—', Icon: Star, color: 'text-accent' },
          ].map(({ label, value, Icon, color }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
              <Icon size={20} className={`${color} mx-auto mb-1`} />
              <p className="text-xl font-bold text-text">{value}</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
          ))}
        </div>

        {/* Available */}
        <div className="mb-6">
          <h2 className="font-semibold text-text mb-3">Available Assignments</h2>
          {available.length === 0 ? (
            <p className="text-muted text-sm">No orders available right now.</p>
          ) : (
            <div className="space-y-3">
              {available.map(order => {
                const orderStore = state.stores.find(s => s.id === order.storeId);
                return (
                  <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-text">{orderStore?.name ?? order.storeName}</p>
                        <p className="text-xs text-muted">{orderStore?.locality} → {order.deliveryAddress.city}</p>
                        <p className="text-xs text-muted mt-1">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''} · {formatINR(order.total)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleAccept(order.id)}
                        className="bg-fresh-green text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-500 transition-colors"
                      >
                        Accept
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Active link */}
        {myOrders.some(o => o.status !== 'Delivered' && o.status !== 'Rejected') && (
          <div className="mb-6">
            <Link
              to="/delivery/active"
              className="flex items-center justify-between bg-navy text-white p-4 rounded-xl hover:bg-navy/90 transition-colors"
            >
              <span className="font-semibold">View Active Delivery</span>
              <Truck size={18} />
            </Link>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div>
            <h2 className="font-semibold text-text mb-3">Recent Deliveries</h2>
            <div className="space-y-2">
              {history.map(o => (
                <div key={o.id} className="bg-white rounded-lg border border-gray-100 p-3 flex justify-between text-sm">
                  <div>
                    <p className="font-medium text-text">{o.storeName}</p>
                    <p className="text-xs text-muted">{formatDateTime(o.placedAt)}</p>
                  </div>
                  <span className="font-bold text-navy">{formatINR(o.total)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
