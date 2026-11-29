import type { OrderStatus } from '../types';

const colorMap: Record<OrderStatus, string> = {
  Placed: 'bg-blue-100 text-blue-700',
  Accepted: 'bg-indigo-100 text-indigo-700',
  Preparing: 'bg-yellow-100 text-yellow-700',
  'Ready for Pickup': 'bg-orange-100 text-orange-700',
  Assigned: 'bg-purple-100 text-purple-700',
  'Picked Up': 'bg-teal-100 text-teal-700',
  'Out for Delivery': 'bg-cyan-100 text-cyan-700',
  Delivered: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorMap[status]}`}>
      {status}
    </span>
  );
}
