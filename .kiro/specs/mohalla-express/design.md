# Design Document

## Overview

Mohalla Express is a single-page React 18 + Vite + TypeScript application that hosts four role-based portals (Customer, Kirana Partner, Delivery Partner, Admin) under a unified router. All state lives in browser LocalStorage and is accessed through a custom hook that fires `storage` events so every open tab (or polled component) sees changes within seconds. The UI uses Tailwind CSS for styling, Lucide React for iconography, Recharts for analytics charts, and React Router v6 for navigation. No backend server is required; the app is entirely client-side.

---

## Architecture

### High-Level Component Tree

```
<App>
  <ToastProvider>          ← global toast queue
    <Router>
      <PublicRoute />       ← Landing Page (unauthenticated)
      <DemoLoginRoute />    ← Role picker + credential form
      <ProtectedRoute role="customer">
        <CustomerPortal />
      </ProtectedRoute>
      <ProtectedRoute role="shopkeeper">
        <KiranaPartnerPortal />
      </ProtectedRoute>
      <ProtectedRoute role="delivery">
        <DeliveryPartnerPortal />
      </ProtectedRoute>
      <ProtectedRoute role="admin">
        <AdminPortal />
      </ProtectedRoute>
    </Router>
  </ToastProvider>
</App>
```

### Technology Stack

| Concern | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite (React-TS template) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| Icons | Lucide React |
| Charts | Recharts |
| State / Persistence | Browser LocalStorage |

---

## Directory Structure

```
src/
├── types/
│   └── index.ts                   # Shared TypeScript interfaces
├── data/
│   └── seed.ts                    # Seed data generator (5 stores, 50 products, users)
├── store/
│   └── useStore.ts                # Custom hook: read/write LocalStorage state
├── context/
│   ├── AuthContext.tsx             # Session management (login, logout, current user)
│   └── ToastContext.tsx            # Global toast queue
├── components/
│   ├── ui/                        # Reusable primitives (Button, Modal, Badge, Spinner, Toast, etc.)
│   ├── layout/                    # Sidebar, BottomNav, Header, AdminSidebar
│   └── shared/                    # ProductCard, OrderStatusTimeline, StoreCard, etc.
├── pages/
│   ├── landing/                   # LandingPage and sub-sections
│   ├── auth/                      # DemoLoginPage
│   ├── customer/                  # Home, StoreDetail, Cart, Checkout, OrderTracking, etc.
│   ├── kirana/                    # Dashboard, Products, Orders, Reviews, Settings, etc.
│   ├── delivery/                  # Dashboard, ActiveDelivery, Earnings, History, etc.
│   └── admin/                     # Dashboard, Users, Stores, Orders, Coupons, Settings, etc.
├── router/
│   ├── ProtectedRoute.tsx          # Route guard (auth + role check)
│   └── routes.ts                  # Route path constants
├── utils/
│   ├── orderStateMachine.ts        # Valid transition table + transition function
│   ├── currency.ts                 # formatINR helper
│   └── date.ts                    # date formatting helpers
├── App.tsx
├── main.tsx
└── index.css                      # Tailwind directives + global CSS variables
```

---

## Data Models

All interfaces are exported from `src/types/index.ts`.

```typescript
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

// ─── Core Entities ──────────────────────────────────────────────────────────

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone: string;
  password: string;          // plain-text for demo only
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;         // ISO 8601
  // customer-specific
  savedAddresses?: Address[];
  wishlist?: string[];       // product IDs
  // delivery-specific
  isOnline?: boolean;
  rating?: number;
  totalDeliveries?: number;
}

export interface Address {
  id: string;
  label: string;             // "Home" | "Work" | custom
  recipientName: string;
  phone: string;
  line1: string;
  city: string;
  pincode: string;
}

export interface Store {
  id: string;
  ownerId: string;           // references User.id (shopkeeper)
  name: string;
  description: string;
  address: string;
  locality: string;
  phone: string;
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;   // minutes
  deliveryFee: number;       // ₹
  minimumOrder: number;      // ₹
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
  price: number;             // ₹
  unit: string;              // "kg" | "litre" | "piece" | "packet" | etc.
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
  rating: number;            // 1–5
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
  priceMonthly: number;      // ₹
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

// ─── Top-level Store Shape ───────────────────────────────────────────────────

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
```

---

## Shared Data Layer

### LocalStorage Schema

The entire application state is stored under a single key: `mohalla_express_state`.

```typescript
// src/store/useStore.ts
const STORAGE_KEY = 'mohalla_express_state';

export function useStore(): [AppState, (updater: (prev: AppState) => AppState) => void] {
  const [state, setState] = useState<AppState>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    const seeded = seedInitialData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  });

  // Write helper — persists and fires storage event for other consumers
  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState(prev => {
      const next = updater(prev);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('mohalla_state_change'));
      return next;
    });
  }, []);

  // Listen for changes from other components (polling or storage events)
  useEffect(() => {
    const handler = () => {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState(JSON.parse(raw));
    };
    window.addEventListener('mohalla_state_change', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('mohalla_state_change', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  return [state, updateState];
}
```

### Polling for Cross-Tab Updates

Order Tracking, Kirana orders, and Delivery active delivery pages also run a `setInterval` polling every 3 seconds as a fallback when the `storage` event does not fire (same-tab writes):

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setLocalState(JSON.parse(raw));
  }, 3000);
  return () => clearInterval(interval);
}, []);
```

---

## Order State Machine

```typescript
// src/utils/orderStateMachine.ts

export const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  'Placed':           ['Accepted', 'Rejected'],
  'Accepted':         ['Preparing'],
  'Rejected':         [],
  'Preparing':        ['Ready for Pickup'],
  'Ready for Pickup': ['Assigned'],
  'Assigned':         ['Picked Up'],
  'Picked Up':        ['Out for Delivery'],
  'Out for Delivery': ['Delivered'],
  'Delivered':        [],
};

export function transitionOrder(
  order: Order,
  newStatus: OrderStatus,
  updateState: StoreUpdater,
  toast: ToastFn,
  extras?: Partial<Order>
): void {
  const allowed = VALID_TRANSITIONS[order.status];
  if (!allowed.includes(newStatus)) {
    toast.error(`Invalid transition: ${order.status} → ${newStatus}`);
    return;
  }
  updateState(prev => ({
    ...prev,
    orders: prev.orders.map(o =>
      o.id === order.id
        ? {
            ...o,
            ...extras,
            status: newStatus,
            statusHistory: [
              ...o.statusHistory,
              { status: newStatus, timestamp: new Date().toISOString() },
            ],
          }
        : o
    ),
  }));
}
```

---

## Authentication

### Session Storage Schema

Active session stored under key `mohalla_express_session`:

```typescript
interface Session {
  userId: string;
  role: UserRole;
  loginAt: string;
}
```

### AuthContext

```typescript
interface AuthContextValue {
  session: Session | null;
  currentUser: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
}
```

`login()` reads users from the shared store, finds a match by `email + password`, writes the session to LocalStorage, and returns success/failure. `logout()` removes the session key and navigates to `/login`.

### ProtectedRoute

```typescript
// src/router/ProtectedRoute.tsx
function ProtectedRoute({ role, children }: { role: UserRole; children: ReactNode }) {
  const { session } = useAuth();
  if (!session) return <Navigate to="/login" replace />;
  if (session.role !== role) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
```

---

## Demo Seed Data

`src/data/seed.ts` exports `seedInitialData(): AppState` which builds:

| Entity | Count | Notes |
|---|---|---|
| Customers | 5 | Indian names, Delhi/Mumbai/Bengaluru addresses |
| Shopkeepers | 5 | One per store |
| Delivery Partners | 4 | Various ratings and delivery counts |
| Admin | 1 | email: admin@mohalla.in |
| Kirana Stores | 5 | Approx. locality names, ratings 3.8–4.8 |
| Products | 50 | 10 categories × 5 products each |
| Orders | 8 | Various statuses to demonstrate the workflow |
| Coupons | 4 | Mix of flat and percent discounts |
| Reviews | 6 | Linked to delivered orders |
| Support Tickets | 3 | Mix of open and resolved |

**10 Product Categories:**
Fruits & Vegetables, Dairy & Eggs, Staples & Grains, Snacks & Beverages, Household & Cleaning, Personal Care, Bakery & Sweets, Frozen Foods, Spices & Condiments, Baby & Kids.

**Demo Credentials (all portals):**

| Role | Email | Password |
|---|---|---|
| Customer | priya@demo.com | demo123 |
| Shopkeeper | ramesh@demo.com | demo123 |
| Delivery | arjun@demo.com | demo123 |
| Admin | admin@mohalla.in | admin123 |

---

## Component Architecture

## Components and Interfaces

### Reusable UI Primitives (`src/components/ui/`)

| Component | Props | Description |
|---|---|---|
| `Button` | variant, size, loading, disabled | Primary/secondary/ghost/danger variants |
| `Modal` | isOpen, onClose, title, size | Overlay dialog with backdrop |
| `Badge` | variant, children | Status chips (green/yellow/red/grey) |
| `Spinner` | size | Loading spinner |
| `Toast` | type, message | Success/error/info notification |
| `SkeletonCard` | lines | Animated placeholder |
| `EmptyState` | icon, title, description, action | Empty list state |
| `ConfirmDialog` | message, onConfirm, onCancel | Destructive action confirm |
| `StarRating` | value, onChange, readOnly | 1–5 star input/display |

### Layout Components (`src/components/layout/`)

| Component | Used By |
|---|---|
| `CustomerLayout` | Customer Portal — sidebar (desktop) + bottom nav (mobile) |
| `KiranaLayout` | Kirana Partner Portal — sidebar (desktop) + bottom nav (mobile) |
| `DeliveryLayout` | Delivery Partner Portal — sidebar (desktop) + bottom nav (mobile) |
| `AdminLayout` | Admin Portal — full-width sidebar (desktop) + drawer (mobile) |
| `LandingNav` | Landing Page |

---

## Portal Designs

### Landing Page (`/`)

Sections rendered as full-width stacked components:

1. **HeroSection** — gradient background (navy→green), tagline, location search, CTA buttons
2. **FeaturedStores** — horizontal scroll on mobile, grid on desktop; card shows store name, locality, rating stars, delivery time, open badge
3. **CategoriesGrid** — 10 tiles with Lucide icons and category names
4. **HowItWorks** — two-column tabs: "For Customers" (4 steps) and "For Partners" (4 steps)
5. **WhyMohallaExpress** — 6 feature cards with icons
6. **KiranaPartnerBenefits** — 3 benefit cards with metrics
7. **DeliveryPartnerJoining** — earnings calculator placeholder, joining CTA
8. **Testimonials** — 3-column card grid, seed reviews
9. **FAQ** — `<details>` accordion, 6 Q&As
10. **Footer** — 4-column grid: company info, quick links, contact, social icons

### Demo Login Page (`/login`)

- 4 role cards with icons and role descriptions
- Clicking a card fills email/password fields
- Submit button with loading state
- Inline error message on bad credentials

### Customer Portal (`/customer/*`)

| Route | Page | Key Elements |
|---|---|---|
| `/customer` | Home | Location selector, search, category grid, store list |
| `/customer/store/:id` | Store Detail | Products by category, add to cart |
| `/customer/product/:id` | Product Detail | Full info, add to cart / wishlist |
| `/customer/cart` | Cart | Line items, +/−, totals, checkout CTA |
| `/customer/wishlist` | Wishlist | Saved products, move to cart |
| `/customer/checkout` | Checkout | Address select/add, payment method, coupon, place order |
| `/customer/payment` | Payment Modal | Simulated 2-second payment animation |
| `/customer/order-confirmation/:id` | Confirmation | Order ID, timeline, summary |
| `/customer/orders` | Order History | List of all orders with status badges |
| `/customer/track/:id` | Order Tracking | 8-stage visual timeline, polling |
| `/customer/profile` | Profile | Edit name, email, phone |
| `/customer/addresses` | Addresses | Add/edit/delete saved addresses |
| `/customer/support` | Support | FAQ + contact form |

### Kirana Partner Portal (`/kirana/*`)

| Route | Page | Key Elements |
|---|---|---|
| `/kirana` | Dashboard | Metric cards, bar chart (orders/7d), line chart (revenue/7d) |
| `/kirana/orders` | Orders | Incoming / Active / Completed tabs, accept/reject/prepare/ready actions |
| `/kirana/products` | Products | Searchable list, add/edit/delete/toggle, modal form |
| `/kirana/reviews` | Reviews | Star ratings + review text cards |
| `/kirana/settings` | Shop Settings | Edit store profile, open/close toggle |
| `/kirana/subscription` | Subscription | Plan cards with features and current plan highlight |

### Delivery Partner Portal (`/delivery/*`)

| Route | Page | Key Elements |
|---|---|---|
| `/delivery` | Dashboard | Online/offline toggle, available requests, metric cards |
| `/delivery/active` | Active Delivery | Pickup + drop addresses, item summary, map placeholder, action buttons |
| `/delivery/earnings` | Earnings | Total earnings, today's deliveries, avg rating, bar chart |
| `/delivery/history` | Delivery History | List of completed deliveries |
| `/delivery/performance` | Performance | Total deliveries, acceptance rate, on-time rate |
| `/delivery/profile` | Profile | Edit details |

### Admin Portal (`/admin/*`)

| Route | Page | Key Elements |
|---|---|---|
| `/admin` | Dashboard | 6 metric cards, bar + line + pie charts, activity feed |
| `/admin/users` | User Management | Table with role filter, activate/deactivate toggle |
| `/admin/stores` | Store Management | Table with approval status, approve/reject actions |
| `/admin/orders` | Order Monitoring | Full order table, status + date range filters |
| `/admin/coupons` | Coupon Management | List + add/edit/delete modal |
| `/admin/subscriptions` | Subscriptions | Active subscription table |
| `/admin/tickets` | Support Tickets | Open/resolved list, mark-resolved action |
| `/admin/settings` | Platform Settings | Edit delivery fee, min order, commission |

---

## Charts (Recharts)

| Portal | Chart | Type | Data Source |
|---|---|---|---|
| Kirana Dashboard | Daily Orders (7d) | BarChart | orders filtered by storeId + date |
| Kirana Dashboard | Daily Revenue (7d) | LineChart | orders filtered by storeId + date |
| Delivery Earnings | Weekly Deliveries | BarChart | orders filtered by deliveryPartnerId |
| Admin Dashboard | Monthly Order Volume | BarChart | all orders grouped by month |
| Admin Dashboard | Monthly Revenue | LineChart | all orders grouped by month |
| Admin Dashboard | Order Status Distribution | PieChart | all orders grouped by status |

All charts use Recharts `ResponsiveContainer`, `Tooltip`, `Legend`, and the brand colour palette (`#10B981`, `#F59E0B`, `#0F172A`).

---

## Toast Notification System

```typescript
// src/context/ToastContext.tsx
interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration: number;    // ms, default 3000
}

interface ToastContextValue {
  toasts: Toast[];
  success: (msg: string) => void;
  error: (msg: string) => void;
  info: (msg: string) => void;
  warning: (msg: string) => void;
}
```

Toast stack renders at the bottom-right of the viewport with slide-in animation and auto-dismiss.

---

## Colour Theme

Defined as CSS custom properties in `src/index.css` and mirrored as Tailwind `extend.colors` in `tailwind.config.js`:

```css
:root {
  --color-navy:        #0F172A;
  --color-deep-green:  #064E3B;
  --color-fresh-green: #10B981;
  --color-accent:      #F59E0B;
  --color-bg:          #F8FAFC;
  --color-bg-alt:      #F1F5F9;
  --color-text:        #1E293B;
  --color-muted:       #64748B;
}
```

---

## Responsive Layout Strategy

| Viewport | Customer / Kirana / Delivery | Admin |
|---|---|---|
| ≥ 1280px (xl) | Fixed sidebar (240px) + content area | Fixed sidebar (256px) + content |
| 768–1279px (md) | Collapsible sidebar (icon-only) | Collapsed sidebar + hamburger |
| < 768px (sm) | Hidden sidebar + bottom nav bar | Drawer (off-canvas) |

The bottom navigation bar on mobile shows 4–5 icons with active-state highlight. The admin drawer slides in from the left and closes on backdrop click.

---

## Form Validation

All forms use a lightweight custom `useForm` hook with:
- Required field checks
- Regex patterns (email, phone, pincode)
- Min/max numeric bounds
- Inline error messages below each input field
- Disabled submit button until all validations pass

---

## Simulated Online Payment

When a customer chooses "Online Payment" at checkout:
1. A `PaymentModal` opens showing a card UI with the total amount.
2. On "Pay Now" click, a 2-second `setTimeout` runs with a spinner.
3. On resolution, a success animation (green checkmark with scale-in) plays for 1.5 seconds.
4. The modal closes and `placeOrder()` is called with `paymentStatus: 'Paid'`.

---

## Coupon Validation Logic

```typescript
function applyCoupon(code: string, subtotal: number, coupons: Coupon[]): {
  discount: number;
  error?: string;
} {
  const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
  if (!coupon || !coupon.isActive) return { discount: 0, error: 'Invalid coupon code' };
  if (new Date(coupon.expiryDate) < new Date()) return { discount: 0, error: 'Coupon has expired' };
  if (subtotal < coupon.minimumOrder) return { discount: 0, error: `Minimum order ₹${coupon.minimumOrder} required` };
  if (coupon.usageCount >= coupon.maxUsage) return { discount: 0, error: 'Coupon usage limit reached' };
  const discount = coupon.discountType === 'flat'
    ? coupon.discountValue
    : Math.round(subtotal * coupon.discountValue / 100);
  return { discount };
}
```

---

## Cart Total Computation

```typescript
function computeCartTotals(items: CartItem[], deliveryFee: number, discount: number) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const grandTotal = subtotal + deliveryFee - discount;
  return { subtotal, deliveryFee, discount, grandTotal };
}
```

The invariant `grandTotal = subtotal + deliveryFee - discount` must always hold.

---

## Error Handling

| Scenario | Response |
|---|---|
| LocalStorage read failure | Fall back to in-memory seed state; show error toast |
| LocalStorage write failure | Show error toast; state remains unchanged in memory |
| Invalid order state transition | Error toast; order status unchanged |
| Invalid coupon code | Error toast on checkout |
| Form validation failure | Inline field errors; submit blocked |
| Unauthenticated route access | Redirect to `/login` |
| Wrong-role route access | Redirect to `/login` |
| Empty lists (orders, products) | `EmptyState` component with contextual icon and message |

---

## Testing Strategy

The application uses a dual testing approach combining example-based unit tests for specific scenarios and property-based tests for universal invariants.

### Unit Tests

Unit tests cover:
- Specific cart manipulation scenarios (empty cart, single item, multi-item)
- Authentication edge cases (correct credentials, wrong password, unknown email)
- Coupon application with concrete codes from seed data
- Order placement confirmation page rendering
- Form validation for each portal's create/edit forms
- Empty state rendering when lists have no items
- Route guard redirect behaviour for each protected route

### Property-Based Tests

Property-based tests are written using a PBT library (e.g., fast-check) and run with a minimum of 100 iterations per property. Each test references the corresponding property number from the Correctness Properties section below.

**Tag format:** `Feature: mohalla-express, Property {N}: {property_title}`

Properties suitable for PBT:
- Seed idempotence (Property 1)
- LocalStorage round-trip fidelity (Property 2)
- Authentication round-trip and rejection (Properties 3, 4)
- Route guard enforcement (Property 5)
- Cart add, increment, decrement, and total invariant (Properties 6–9)
- Coupon validation — valid and invalid cases (Properties 10, 11)
- Order placement initial status (Property 12)
- Order state machine — valid and invalid transitions (Properties 13, 14)
- Product/store toggle idempotence (Properties 15, 16)
- Product CRUD round-trips (Properties 17–19)
- User activate/deactivate round-trip (Property 20)

### Integration / Smoke Tests

- Verify package.json lists all required dependencies (Requirement 1.1)
- Verify TypeScript compilation produces no errors (Requirement 1.4)
- Verify Landing Page renders all required sections (Requirement 3.1)
- Verify colour theme CSS variables are present in `index.css` (Requirement 1.6)

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Seed Idempotence

*For any* initial LocalStorage state that already contains Mohalla Express seed data, calling the seed initialisation function again SHALL leave the data unchanged — the store SHALL contain the same number of users, stores, and products as before the second call.

**Validates: Requirements 1.3**

### Property 2: LocalStorage Round-Trip Fidelity

*For any* valid `AppState` object written to LocalStorage via the `updateState` helper, reading the same key back and JSON-parsing it SHALL produce a structurally equivalent object with all fields preserved.

**Validates: Requirements 1.5**

### Property 3: Authentication Round-Trip

*For any* user credential pair `(email, password)` that exists in the seeded user list, calling `login(email, password)` SHALL succeed and produce a session whose `userId` matches the user's ID and whose `role` matches the user's role.

**Validates: Requirements 2.3**

### Property 4: Invalid Credentials Rejection

*For any* email/password pair that does NOT match any seeded user, calling `login(email, password)` SHALL return a failure result and SHALL NOT write a session to LocalStorage.

**Validates: Requirements 2.4**

### Property 5: Route Guard Enforcement

*For any* protected route path and any browser session state that is unauthenticated or whose role does not match the route's required role, the `ProtectedRoute` component SHALL redirect to `/login` rather than rendering the portal content.

**Validates: Requirements 2.5, 2.6**

### Property 6: Add-to-Cart Creates New Entry

*For any* product not currently present in the cart, calling `addToCart(product)` SHALL result in the cart containing exactly one new entry for that product with `quantity === 1`.

**Validates: Requirements 5.1**

### Property 7: Add-to-Cart Increments Existing Entry

*For any* cart state containing a product at quantity Q, calling `addToCart(product)` again SHALL result in the cart still containing exactly one entry for that product with `quantity === Q + 1`.

**Validates: Requirements 5.2**

### Property 8: Decrement-to-Zero Removes Cart Item

*For any* cart state containing a product at `quantity === 1`, calling `decrementCartItem(productId)` SHALL remove that product's entry from the cart entirely, leaving the cart length reduced by one.

**Validates: Requirements 5.3**

### Property 9: Cart Grand Total Invariant

*For any* cart contents, delivery fee, and discount amount, the computed `grandTotal` SHALL always equal `subtotal + deliveryFee - discount`, where `subtotal` is the sum of `price × quantity` for all items.

**Validates: Requirements 5.4**

### Property 10: Valid Coupon Applies Discount

*For any* active, non-expired coupon code present in the store whose `minimumOrder` is not greater than the cart subtotal, calling `applyCoupon(code, subtotal)` SHALL return a discount value greater than zero and no error.

**Validates: Requirements 5.7**

### Property 11: Invalid Coupon Returns Error

*For any* coupon code that is absent from the store, expired, inactive, or applied to a subtotal below the minimum order threshold, calling `applyCoupon(code, subtotal)` SHALL return `discount === 0` and a non-empty error string.

**Validates: Requirements 5.7**

### Property 12: Order Placement Writes Correct Initial Status

*For any* valid checkout (non-empty cart, valid address, valid payment method), calling `placeOrder()` SHALL write a new `Order` to the LocalStorage store with `status === 'Placed'`, a generated unique ID, and a `placedAt` timestamp.

**Validates: Requirements 5.11**

### Property 13: Order State Machine — Valid Transitions Succeed

*For any* order with current status S and any target status T that appears in `VALID_TRANSITIONS[S]`, calling `transitionOrder(order, T)` SHALL update the order's status to T in LocalStorage and append an entry to `statusHistory`.

**Validates: Requirements 14.5**

### Property 14: Order State Machine — Invalid Transitions Are Rejected

*For any* order with current status S and any target status T that does NOT appear in `VALID_TRANSITIONS[S]`, calling `transitionOrder(order, T)` SHALL leave the order's status unchanged at S and SHALL NOT write any new entry to `statusHistory`.

**Validates: Requirements 14.5, 14.6**

### Property 15: Product Availability Toggle Idempotence

*For any* product, toggling its `isAvailable` flag twice in succession SHALL restore `isAvailable` to its original value.

**Validates: Requirements 9.7**

### Property 16: Store Open/Close Toggle Idempotence

*For any* store, toggling its `isOpen` flag twice in succession SHALL restore `isOpen` to its original value.

**Validates: Requirements 8.3**

### Property 17: Product Add Round-Trip

*For any* valid product data object, saving it via the product-add action SHALL make it retrievable from the LocalStorage store by its generated ID with all fields intact.

**Validates: Requirements 9.3**

### Property 18: Product Edit Round-Trip

*For any* existing product and any valid set of edits, saving those edits SHALL make the updated fields retrievable from the LocalStorage store, with no other products in the store modified.

**Validates: Requirements 9.5**

### Property 19: Product Delete Removes Entry

*For any* existing product ID, calling the delete action SHALL remove exactly that product from the LocalStorage store, leaving all other products unchanged.

**Validates: Requirements 9.6**

### Property 20: User Activate/Deactivate Round-Trip

*For any* user, calling deactivate followed by activate SHALL restore the user's `isActive` flag to `true`, and calling activate followed by deactivate SHALL restore it to `false`.

**Validates: Requirements 12.3**
