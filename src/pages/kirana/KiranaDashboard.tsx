import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Package, TrendingUp, DollarSign, ShoppingBag } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { OrderCard } from '../../components/OrderCard';
import { useStore } from '../../store/useStore';
import { useSession } from '../../hooks/useSession';
import { formatINR } from '../../utils/currency';

function getLast7Days(): { label: string; date: string }[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      label: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: d.toISOString().slice(0, 10),
    };
  });
}

export default function KiranaDashboard() {
  const [state] = useStore();
  const { session } = useSession();

  const store = state.stores.find(s => s.ownerId === session?.userId);
  const storeOrders = store ? state.orders.filter(o => o.storeId === store.id) : [];

  const today = new Date().toISOString().slice(0, 10);
  const todayOrders = storeOrders.filter(o => o.placedAt.slice(0, 10) === today);
  const totalRevenue = storeOrders.filter(o => o.status === 'Delivered').reduce((s, o) => s + o.total, 0);
  const avgOrderValue = storeOrders.length ? Math.round(storeOrders.reduce((s, o) => s + o.total, 0) / storeOrders.length) : 0;

  const days = getLast7Days();
  const chartData = days.map(d => ({
    day: d.label,
    orders: storeOrders.filter(o => o.placedAt.slice(0, 10) === d.date).length,
  }));

  const recentOrders = [...storeOrders]
    .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())
    .slice(0, 5);

  if (!store) {
    return (
      <div className="min-h-screen bg-bg"><Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <h2 className="text-xl font-bold text-text">No store found for your account.</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text">{store.name}</h1>
            <p className="text-muted text-sm">{store.locality} · {store.isOpen ? '🟢 Open' : '🔴 Closed'}</p>
          </div>
          <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
            store.approvalStatus === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
          }`}>
            {store.approvalStatus}
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Orders", value: storeOrders.length, Icon: Package, color: "text-blue-600" },
            { label: "Today's Orders", value: todayOrders.length, Icon: ShoppingBag, color: "text-fresh-green" },
            { label: "Total Revenue", value: formatINR(totalRevenue), Icon: DollarSign, color: "text-accent" },
            { label: "Avg Order Value", value: formatINR(avgOrderValue), Icon: TrendingUp, color: "text-purple-600" },
          ].map(({ label, value, Icon, color }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-1">
                <Icon size={16} className={color} />
                <span className="text-xs text-muted">{label}</span>
              </div>
              <p className="text-xl font-bold text-text">{value}</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-6">
          <h2 className="font-semibold text-text mb-4">Orders — Last 7 Days</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent orders */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-text">Recent Orders</h2>
            <Link to="/kirana/orders" className="text-sm text-fresh-green hover:underline">View All</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-muted text-sm">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map(o => <OrderCard key={o.id} order={o} />)}
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="flex gap-3">
          <Link to="/kirana/orders" className="bg-navy text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-navy/90 transition-colors">
            Manage Orders
          </Link>
          <Link to="/kirana/products" className="bg-fresh-green text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-500 transition-colors">
            Manage Products
          </Link>
          <Link to="/kirana/store" className="border border-gray-200 text-text px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-bg-alt transition-colors">
            Store Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
