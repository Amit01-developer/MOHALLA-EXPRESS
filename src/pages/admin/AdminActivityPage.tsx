import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { formatDateTime } from '../../utils/date';
import type { ActivityEvent } from '../../types';

const eventIcon: Record<ActivityEvent['type'], string> = {
  order_placed: '🛒',
  order_delivered: '✅',
  user_registered: '👤',
  store_registered: '🏪',
};

export default function AdminActivityPage() {
  const [state] = useStore();
  const feed = [...state.activityFeed].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-6">Activity Feed</h1>
        {feed.length === 0 ? (
          <p className="text-muted text-sm">No activity recorded yet.</p>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-50">
            {feed.map(event => (
              <div key={event.id} className="flex items-start gap-4 px-4 py-3">
                <div className="w-8 h-8 rounded-full bg-fresh-green/10 flex items-center justify-center shrink-0 text-sm">
                  {eventIcon[event.type]}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text">{event.description}</p>
                  <p className="text-xs text-muted mt-0.5">{formatDateTime(event.timestamp)}</p>
                </div>
                <span className="text-xs text-muted bg-bg-alt px-2 py-0.5 rounded-full whitespace-nowrap">
                  {event.type.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
