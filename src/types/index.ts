// ─── Enumerations ───────────────────────────────────────────────────────────

export type UserRole = 'customer' | 'shopkeeper' | 'delivery' | 'admin';

export type OrderStatus =
  | 'Placed'
  | 'Accepted'
  | 'Rejected'
  | 'Preparing'
  | 'Ready for Pickup'
  | 'Assigned'
  | 'Picked Up'
  | 'Out for Delivery'
  | 'Delivered';

export type SubscriptionTier = 'Basic' | 'Standard' | 'Premium';
export type StoreApprovalStatus = 'Pending' | 'Approved' | 'Rejected';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone: string;
  password: string; // plain-text for demo only
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string; // ISO 8601
  // customer-specific
  savedAddresses?: Address[];
  wishlist?: string[]; // product IDs
  // delivery-specific
  isOnline?: boolean;
  rating?: number;
  totalDeliveries?: number;
}

export interface Address {
  id: string;
  label: string; // "Home" | "Work" | custom
  recipientName: string;
  phone: string;
  line1: string;
  city: string;
  pincode: string;
}

export interface Store {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  address: string;
  locality: string;
  phone: string;
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;
  deliveryFee: number;
  minimumOrder: number;
  isOpen: boolean;
  approvalStatus: StoreApprovalStatus;
  subscriptionPlan: SubscriptionTier;
  subscriptionStart: string;
  subscriptionRenewal: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  category: string;
  price: number;
  unit: string;
  stockQuantity: number;
  isAvailable: boolean;
  imageUrl?: string;
}

export interface CartItem {
  productId: string;
  storeId: string;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  imageUrl?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  imageUrl?: string;
}

export interface Order {
  id: string;
  customerId: string;
  storeId: string;
  storeName: string;
  deliveryPartnerId?: string;
  items: OrderItem[];
  deliveryAddress: Address;
  paymentMethod: 'COD' | 'Online';
  paymentStatus: 'Pending' | 'Paid';
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  couponCode?: string;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; timestamp: string }[];
  placedAt: string;
  estimatedDelivery: string;
  rejectionReason?: string;
  review?: Review;
}

export interface Review {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  storeId: string;
  rating: number; // 1–5
  text: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'flat' | 'percent';
  discountValue: number;
  minimumOrder: number;
  expiryDate: string;
  usageCount: number;
  maxUsage: number;
  isActive: boolean;
}

export interface SubscriptionPlan {
  tier: SubscriptionTier;
  priceMonthly: number;
  features: string[];
}

export interface ActivityEvent {
  id: string;
  type: 'order_placed' | 'order_delivered' | 'user_registered' | 'store_registered';
  description: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  senderName: string;
  subject: string;
  message: string;
  status: 'Open' | 'Resolved';
  createdAt: string;
}

export interface PlatformSettings {
  deliveryFee: number;
  minimumOrder: number;
  commissionPercent: number;
}

export interface AppState {
  users: User[];
  stores: Store[];
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  reviews: Review[];
  activityFeed: ActivityEvent[];
  supportTickets: SupportTicket[];
  platformSettings: PlatformSettings;
}

export interface Session {
  userId: string;
  role: UserRole;
  loginAt: string;
}
