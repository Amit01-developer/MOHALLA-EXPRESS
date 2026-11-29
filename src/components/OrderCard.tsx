import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Order } from '../types';
import { formatINR } from '../utils/currency';
import { formatDate } from '../utils/date';
import { StatusBadge } from './StatusBadge';

export function OrderCard({ order }: { order: Order }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted">#{order.id}</span>
            <StatusBadge status={order.status} />
          </div>
          <h3 className="font-semibold text-text mt-1">{order.storeName}</h3>
          <p className="text-xs text-muted mt-0.5">{formatDate(order.placedAt)}</p>
        </div>
        <div className="text-right">
          <span className="font-bold text-navy">{formatINR(order.total)}</span>
          <p className="text-xs text-muted">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-50 flex justify-end">
        <Link
          to={`/orders/${order.id}`}
          className="flex items-center gap-1 text-fresh-green text-sm font-medium hover:underline"
        >
          View Details <ChevronRight size={15} />
        </Link>
      </div>
    </div>
  );
}
