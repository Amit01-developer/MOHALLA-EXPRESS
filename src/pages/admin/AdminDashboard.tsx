import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Users, Store, Truck, Package, TrendingUp } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { formatINR } from '../../utils/currency';
import { formatRelativeTime } from '../../utils/date';

function getLast30Days(): { label: string; date: string }[] {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return {
      label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      date: d.toISOString().slice(0, 10),
    };
  });
}

export default function AdminDashboard() {
  const [state] = useStore();

  const customers = state.users.filter(u => u.role === 'customer');
  const shopkeepers = state.users.filter(u => u.role === 'shopkeeper');
  const delivery = state.users.filter(u => u.role === 'delivery');
  const platformRevenue = state.orders.reduce((s, o) => s + o.total * 0.03, 0);

  const days = getLast30Days();
  const chartData = days.map(d => ({
    day: d.label,
    revenue: state.orders
      .filter(o => o.placedAt.slice(0, 10) === d.date)
      .reduce((s, o) => s + o.total * 0.03, 0),
  }));

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Demo banner */}
        <div className="bg-accent/20 border border-accent/30 text-amber-800 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2">
          <span>⚠️</span>
          <span><strong>Demo Mode</strong> — All data is stored in localStorage. No real transactions.</span>
        </div>

        <h1 className="text-2xl font-bold text-text mb-6">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Customers', value: customers.length, Icon: Users, color: 'text-blue-600' },
            { label: 'Kirana Partners', value: shopkeepers.length, Icon: Store, color: 'text-fresh-green' },
            { label: 'Delivery Partners', value: delivery.length, Icon: Truck, color: 'text-purple-600' },
            { label: 'Total Orders', value: state.orders.length, Icon: Package, color: 'text-orange-500' },
            { label: 'Platform Revenue', value: formatINR(Math.round(platformRevenue)), Icon: TrendingUp, color: 'text-accent' },
          ].map(({ label, value, Icon, color }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <Icon size={18} className={`${color} mb-1`} />
              <p className="text-xl font-bold text-text">{value}</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
          ))}
        </div>

        {/* Revenue chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-6">
          <h2 className="font-semibold text-text mb-4">Platform Revenue — Last 30 Days</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={4} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}`} />
              <Tooltip formatter={(v) => formatINR(Math.round(Number(v)))} />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-text mb-4">Recent Activity</h2>
          {state.activityFeed.length === 0 ? (
            <p className="text-muted text-sm">No activity yet.</p>
          ) : (
            <div className="space-y-3">
              {state.activityFeed.slice(0, 10).map(event => (
                <div key={event.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-fresh-green/10 flex items-center justify-center shrink-0 text-xs">
                    {event.type === 'order_placed' ? '🛒' :
                     event.type === 'order_delivered' ? '✅' :
                     event.type === 'user_registered' ? '👤' : '🏪'}
                  </div>
                  <div>
                    <p className="text-sm text-text">{event.description}</p>
                    <p className="text-xs text-muted">{formatRelativeTime(event.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
