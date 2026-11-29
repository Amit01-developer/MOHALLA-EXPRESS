# Implementation Plan: Mohalla Express

## Overview

Build a fully interactive single-page hyperlocal grocery delivery application with four role-based portals (Customer, Kirana Partner, Delivery Partner, Admin) using React 18 + Vite + TypeScript + Tailwind CSS + React Router v6 + Lucide React + Recharts + LocalStorage. All state lives in browser LocalStorage under the key `mohalla_express_state`, synced across components via a custom hook and the `mohalla_state_change` event.

Implementation proceeds in vertical slices: foundation first (types, seed data, store, auth), then shared UI primitives, then each portal, ending with integration wiring.

## Tasks

- [x] 1. Scaffold project and configure tooling
  - Initialise Vite with the React-TypeScript template (`npm create vite@latest . -- --template react-ts`)
  - Install dependencies: `react-router-dom`, `lucide-react`, `recharts`, `tailwindcss`, `postcss`, `autoprefixer`
  - Run `npx tailwindcss init -p` and configure `tailwind.config.js` with the brand colour palette extensions (`navy`, `deep-green`, `fresh-green`, `accent`) and content paths
  - Create `src/index.css` with Tailwind directives (`@tailwind base/components/utilities`) and CSS custom properties for all brand colours (`--color-navy`, `--color-deep-green`, `--color-fresh-green`, `--color-accent`, `--color-bg`, `--color-bg-alt`, `--color-text`, `--color-muted`)
  - _Requirements: 1.1, 1.6_

- [x] 2. Define shared TypeScript types and seed data
  - [x] 2.1 Create `src/types/index.ts` with all exported interfaces and types
    - Export `UserRole`, `OrderStatus`, `SubscriptionTier`, `StoreApprovalStatus` union types
    - Export `User`, `Address`, `Store`, `Product`, `CartItem`, `OrderItem`, `Order`, `Review`, `Coupon`, `SubscriptionPlan`, `ActivityEvent`, `SupportTicket`, `PlatformSettings`, `AppState` interfaces exactly as specified in the design
    - _Requirements: 1.4_

  - [x] 2.2 Create `src/data/seed.ts` with the `seedInitialData(): AppState` function
    - Seed 1 admin (`admin@mohalla.in` / `admin123`)
    - Seed 5 customers with Indian names and Delhi/Mumbai/Bengaluru addresses (including `priya@demo.com` / `demo123`)
    - Seed 5 shopkeepers, one per store (including `ramesh@demo.com` / `demo123`)
    - Seed 4 delivery partners (including `arjun@demo.com` / `demo123`)
    - Seed 5 Kirana stores with locality names, ratings 3.8–4.8, delivery fees, minimumOrder, subscription plans
    - Seed 50 products spanning all 10 categories (5 products per category): Fruits & Vegetables, Dairy & Eggs, Staples & Grains, Snacks & Beverages, Household & Cleaning, Personal Care, Bakery & Sweets, Frozen Foods, Spices & Condiments, Baby & Kids — with ₹ pricing and Indian units
    - Seed 8 orders with varying statuses (Placed, Accepted, Preparing, Ready for Pickup, Assigned, Out for Delivery, Delivered, Rejected) to demonstrate the full workflow
    - Seed 4 coupons (mix of `flat` and `percent` discount types)
    - Seed 6 reviews linked to delivered orders
    - Seed 3 support tickets (mix of Open/Resolved)
    - Seed platform activity feed with 20 events
    - _Requirements: 1.2_

  - [ ]* 2.3 Write property test for seed idempotence
    - **Property 1: Seed Idempotence**
    - **Validates: Requirements 1.3**

- [ ] 3. Build shared state layer and authentication context
  - [x] 3.1 Create `src/store/useStore.ts` with the `useStore()` custom hook
    - On first call, read from `mohalla_express_state` or call `seedInitialData()` and persist if key absent
    - Expose `updateState(updater)` that persists to LocalStorage and dispatches `mohalla_state_change`
    - Subscribe to `mohalla_state_change` and native `storage` events to re-render on external changes
    - Wrap LocalStorage reads/writes in try/catch; on failure fall back to in-memory state and show error toast
    - _Requirements: 1.3, 1.5, 13.10_

  - [ ]* 3.2 Write property test for LocalStorage round-trip fidelity
    - **Property 2: LocalStorage Round-Trip Fidelity**
    - **Validates: Requirements 1.5**

  - [ ] 3.3 Create `src/context/AuthContext.tsx` implementing `AuthContextValue`
    - `login(email, password)`: reads users from store, matches credentials, writes `mohalla_express_session` to LocalStorage, returns `{success, error?}`
    - `logout()`: removes session key, navigates to `/login`
    - `currentUser` derived from session userId looked up in store users array
    - _Requirements: 2.3, 2.4, 2.7_

  - [ ]* 3.4 Write property test for authentication round-trip
    - **Property 3: Authentication Round-Trip**
    - **Validates: Requirements 2.3**

  - [ ]* 3.5 Write property test for invalid credentials rejection
    - **Property 4: Invalid Credentials Rejection**
    - **Validates: Requirements 2.4**

  - [ ] 3.6 Create `src/context/ToastContext.tsx` implementing `ToastContextValue`
    - Maintain a toast queue with auto-dismiss (default 3000 ms)
    - Expose `success`, `error`, `info`, `warning` helpers
    - Render toast stack at bottom-right viewport with slide-in animation
    - _Requirements: 13.2_

- [ ] 4. Implement utility functions
  - [ ] 4.1 Create `src/utils/orderStateMachine.ts`
    - Export `VALID_TRANSITIONS` record as specified in the design
    - Export `transitionOrder()` that validates the transition, calls `updateState`, appends to `statusHistory`, and shows an error toast on invalid transition
    - _Requirements: 14.5, 14.6_

  - [ ]* 4.2 Write property test for valid order state machine transitions
    - **Property 13: Order State Machine — Valid Transitions Succeed**
    - **Validates: Requirements 14.5**

  - [ ]* 4.3 Write property test for invalid order state machine transitions
    - **Property 14: Order State Machine — Invalid Transitions Are Rejected**
    - **Validates: Requirements 14.5, 14.6_**

  - [x] 4.4 Create `src/utils/currency.ts` with `formatINR(amount: number): string` helper
    - Format using `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })`
    - _Requirements: 1.6_

  - [x] 4.5 Create `src/utils/date.ts` with date formatting helpers (`formatDate`, `formatRelativeTime`, `formatDateTime`)
    - _Requirements: 13.1_

  - [ ] 4.6 Create `src/utils/coupon.ts` exporting `applyCoupon(code, subtotal, coupons)` and `computeCartTotals(items, deliveryFee, discount)`
    - Implement full validation: absent, inactive, expired, below minimum order, usage limit reached
    - Grand total invariant: `grandTotal = subtotal + deliveryFee - discount`
    - _Requirements: 5.4, 5.7_

  - [ ]* 4.7 Write property test for valid coupon application
    - **Property 10: Valid Coupon Applies Discount**
    - **Validates: Requirements 5.7**

  - [ ]* 4.8 Write property test for invalid coupon rejection
    - **Property 11: Invalid Coupon Returns Error**
    - **Validates: Requirements 5.7**

  - [ ]* 4.9 Write property test for cart grand total invariant
    - **Property 9: Cart Grand Total Invariant**
    - **Validates: Requirements 5.4**

- [ ] 5. Build reusable UI primitives (`src/components/ui/`)
  - [ ] 5.1 Create `Button.tsx` with `variant` (primary/secondary/ghost/danger), `size` (sm/md/lg), `loading`, and `disabled` props
    - _Requirements: 13.1_

  - [ ] 5.2 Create `Modal.tsx` with `isOpen`, `onClose`, `title`, `size` props; render overlay with backdrop; close on ESC key
    - _Requirements: 13.9_

  - [ ] 5.3 Create `Badge.tsx` with `variant` (green/yellow/red/grey/blue) for status chips
    - _Requirements: 13.6_

  - [ ] 5.4 Create `Spinner.tsx` with `size` prop
    - _Requirements: 13.3_

  - [ ] 5.5 Create `SkeletonCard.tsx` with animated placeholder lines for loading states
    - _Requirements: 13.3_

  - [ ] 5.6 Create `EmptyState.tsx` with Lucide icon, title, description, and optional action button
    - _Requirements: 13.4_

  - [ ] 5.7 Create `ConfirmDialog.tsx` wrapping `Modal` for destructive-action confirmations
    - _Requirements: 13.9_

  - [ ] 5.8 Create `StarRating.tsx` with `value`, `onChange?`, `readOnly` props rendering 1–5 filled stars
    - _Requirements: 6.5_

  - [ ] 5.9 Create `Toast.tsx` toast item component and `ToastContainer.tsx` to render the queue
    - Slide-in animation via Tailwind `translate-x` transitions
    - _Requirements: 13.2_

- [ ] 6. Build layout components (`src/components/layout/`)
  - [ ] 6.1 Create `CustomerLayout.tsx`
    - Fixed sidebar (240 px) on ≥1280 px with nav links; collapsible icon-only on 768–1279 px; hidden on mobile
    - Bottom nav bar on mobile (<768 px) with 5 icons (Home, Browse, Cart, Orders, Profile)
    - _Requirements: 13.7_

  - [ ] 6.2 Create `KiranaLayout.tsx` with the same responsive pattern and Kirana-specific nav links (Dashboard, Orders, Products, Reviews, Settings)
    - _Requirements: 13.7_

  - [ ] 6.3 Create `DeliveryLayout.tsx` with Delivery-specific nav links (Dashboard, Active, Earnings, History, Performance, Profile)
    - _Requirements: 13.7_

  - [ ] 6.4 Create `AdminLayout.tsx`
    - Full-width fixed sidebar (256 px) on desktop with all 8 admin nav links
    - Off-canvas drawer triggered by hamburger button on mobile
    - _Requirements: 13.8_

  - [ ] 6.5 Create `LandingNav.tsx` with logo, role-based login links, and "Partner with Us" CTA button
    - _Requirements: 3.9_

- [ ] 7. Build shared content components (`src/components/shared/`)
  - [ ] 7.1 Create `ProductCard.tsx` showing image, name, price (₹), unit, add-to-cart and wishlist buttons
    - Disable add-to-cart when product unavailable or store closed; show "Out of Stock" badge
    - _Requirements: 4.5, 4.6, 4.7, 4.8_

  - [ ] 7.2 Create `StoreCard.tsx` showing store image, name, locality, star rating, delivery time, and open badge
    - _Requirements: 3.4, 4.4_

  - [ ] 7.3 Create `OrderStatusTimeline.tsx` displaying the 8-stage visual timeline with current stage highlighted
    - _Requirements: 6.1_

  - [ ] 7.4 Create `OrderCard.tsx` for use in history and monitoring lists
    - _Requirements: 6.3, 12.7_

- [ ] 8. Build router and route guards
  - [ ] 8.1 Create `src/router/routes.ts` exporting all route path constants for all four portals
    - _Requirements: 2.1_

  - [ ] 8.2 Create `src/router/ProtectedRoute.tsx` implementing auth + role check with `Navigate` redirect to `/login`
    - _Requirements: 2.5, 2.6_

  - [ ]* 8.3 Write property test for route guard enforcement
    - **Property 5: Route Guard Enforcement**
    - **Validates: Requirements 2.5, 2.6_**

  - [ ] 8.4 Wire all routes in `src/App.tsx` with `BrowserRouter`, `ToastProvider`, `AuthProvider`, and all four `ProtectedRoute` wrappers
    - _Requirements: 2.1, 2.5, 2.6_

- [ ] 9. Checkpoint — Ensure foundation compiles and routes render
  - Ensure TypeScript compilation produces no errors (`tsc --noEmit`)
  - Ensure all four portal root routes render their layout shells without crashing
  - Ensure seeded demo login credentials work and redirect to the correct portal
  - Ask the user if any questions arise before continuing with portal pages.

- [ ] 10. Build the Landing Page (`/`)
  - [ ] 10.1 Create `HeroSection.tsx` with gradient background (navy→green), tagline "Your Neighbourhood Kirana, Just a Click Away.", location search bar, and CTAs for customer login and partner login
    - _Requirements: 3.2, 3.3_

  - [ ] 10.2 Create `FeaturedStores.tsx` reading stores from seed data; horizontal scroll mobile, grid desktop; show name, locality, rating, delivery time, open badge
    - _Requirements: 3.4_

  - [ ] 10.3 Create `CategoriesGrid.tsx` with all 10 category tiles using Lucide icons
    - _Requirements: 3.5_

  - [ ] 10.4 Create `HowItWorks.tsx` with two-column tabs: "For Customers" (4 steps) and "For Partners" (4 steps)
    - _Requirements: 3.6_

  - [ ] 10.5 Create `WhyMohallaExpress.tsx` with 6 feature cards and icons
    - _Requirements: 3.1_

  - [ ] 10.6 Create `KiranaPartnerBenefits.tsx` with 3 benefit cards and metrics; `DeliveryPartnerJoining.tsx` with earnings calculator placeholder and joining CTA
    - _Requirements: 3.1_

  - [ ] 10.7 Create `Testimonials.tsx` reading 3 reviews from seed data; 3-column card grid
    - _Requirements: 3.7_

  - [ ] 10.8 Create `FAQ.tsx` as a `<details>` accordion with 6 Q&As
    - _Requirements: 3.8_

  - [ ] 10.9 Create `Footer.tsx` with 4-column grid: company info, quick links, contact, social media icons
    - _Requirements: 3.10_

  - [ ] 10.10 Assemble `src/pages/landing/LandingPage.tsx` composing all Landing Page sections in order
    - _Requirements: 3.1_

- [ ] 11. Build Demo Login Page (`/login`)
  - Create `src/pages/auth/DemoLoginPage.tsx`
  - Display 4 role cards (Customer, Kirana Partner, Delivery Partner, Admin) with Lucide icons and descriptions
  - Clicking a card populates the email/password fields with preset demo credentials
  - Submit calls `login()` from AuthContext; show loading state on button; show inline error on failure; redirect on success
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 12. Build Customer Portal — Browse and Discovery pages
  - [ ] 12.1 Create `src/pages/customer/CustomerHomePage.tsx`
    - Location selector dropdown filtering stores by locality
    - Search bar filtering stores and products in real time
    - Category grid (10 tiles) linked to browse
    - Store list using `StoreCard` components
    - _Requirements: 4.1, 4.2, 4.3_

  - [ ] 12.2 Create `src/pages/customer/StoreDetailPage.tsx`
    - Display store header (name, rating, delivery time, minimum order, open badge)
    - Products grouped by category with `ProductCard` components
    - Disable cart buttons when store is closed
    - _Requirements: 4.4, 4.5, 4.6_

  - [ ] 12.3 Create `src/pages/customer/ProductDetailPage.tsx`
    - Full product details: description, price (₹), unit, stock, availability
    - Add to Cart and wishlist toggle buttons; "Out of Stock" badge when unavailable
    - _Requirements: 4.7, 4.8_

- [ ] 13. Build Customer Portal — Cart, Wishlist, and Checkout pages
  - [ ] 13.1 Create `src/pages/customer/CartPage.tsx`
    - Line items with + / − quantity controls; remove item when quantity reaches 0
    - Display subtotal, delivery fee, discount, grand total (₹)
    - Checkout CTA navigates to `/customer/checkout`
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ]* 13.2 Write property test for add-to-cart creates new entry
    - **Property 6: Add-to-Cart Creates New Entry**
    - **Validates: Requirements 5.1**

  - [ ]* 13.3 Write property test for add-to-cart increments existing entry
    - **Property 7: Add-to-Cart Increments Existing Entry**
    - **Validates: Requirements 5.2**

  - [ ]* 13.4 Write property test for decrement-to-zero removes cart item
    - **Property 8: Decrement-to-Zero Removes Cart Item**
    - **Validates: Requirements 5.3**

  - [ ] 13.5 Create `src/pages/customer/WishlistPage.tsx`
    - Display saved products; "Move to Cart" and "Remove" actions
    - Toggle wishlist icon on `ProductCard` updates LocalStorage immediately
    - _Requirements: 5.5, 5.6_

  - [ ] 13.6 Create `src/pages/customer/CheckoutPage.tsx`
    - Saved address selector + "Add New Address" form (name, phone, line1, city, pincode with inline validation)
    - Payment method toggle: COD vs Simulated Online Payment
    - Coupon code input field calling `applyCoupon()`; show discount or error toast
    - Order summary panel showing subtotal, delivery fee, discount, grand total
    - "Place Order" button calls `placeOrder()` and writes order with status `Placed` to LocalStorage
    - _Requirements: 5.7, 5.8, 5.9, 5.11_

  - [ ] 13.7 Create `PaymentModal.tsx` component
    - Displays total amount and card UI
    - 2-second `setTimeout` on "Pay Now" with spinner, then success animation (green checkmark scale-in for 1.5 s)
    - On completion closes modal and resolves promise so `CheckoutPage` can call `placeOrder()`
    - _Requirements: 5.9, 5.10_

  - [ ] 13.8 Create `src/pages/customer/OrderConfirmationPage.tsx`
    - Display order ID, estimated delivery (45–60 min), itemised summary, total paid (₹)
    - "Track Order" and "Continue Shopping" links
    - _Requirements: 5.11, 5.12_

- [ ] 14. Build Customer Portal — Order Tracking and History pages
  - [ ] 14.1 Create `src/pages/customer/OrderTrackingPage.tsx`
    - `OrderStatusTimeline` with 8 stages, current stage highlighted
    - Poll LocalStorage every 3 seconds (`setInterval`) AND subscribe to `mohalla_state_change` event for live updates
    - _Requirements: 6.1, 6.2, 14.4_

  - [ ]* 14.2 Write property test for order placement initial status
    - **Property 12: Order Placement Writes Correct Initial Status**
    - **Validates: Requirements 5.11**

  - [ ] 14.3 Create `src/pages/customer/OrderHistoryPage.tsx`
    - List all orders for the current customer using `OrderCard`
    - "Reorder" button re-adds all order items to cart and navigates to `/customer/cart`
    - "Track" link for active orders, "Review" button for delivered orders without a review
    - _Requirements: 6.3, 6.4_

  - [ ] 14.4 Create `ReviewModal.tsx` with `StarRating` and text area for 1–5 star review submission
    - Write review to LocalStorage store; display success toast
    - _Requirements: 6.5_

- [ ] 15. Build Customer Portal — Profile and Support pages
  - [ ] 15.1 Create `src/pages/customer/ProfilePage.tsx`
    - Edit name, email, phone with inline validation; save writes to LocalStorage; show toast
    - _Requirements: 7.1_

  - [ ] 15.2 Create `src/pages/customer/AddressesPage.tsx`
    - List saved addresses; "Add Address" and "Edit" open modal form; "Delete" shows `ConfirmDialog`
    - _Requirements: 7.2_

  - [ ] 15.3 Create `src/pages/customer/SupportPage.tsx`
    - FAQ section (at least 6 Q&As as accordion)
    - Contact form (subject + message) that writes a `SupportTicket` to LocalStorage and shows success toast
    - _Requirements: 7.3, 7.4_

- [ ] 16. Build Kirana Partner Portal — Dashboard
  - Create `src/pages/kirana/KiranaDashboardPage.tsx`
  - Metric cards: total orders today, today's sales (₹), total products listed, total earnings to date — computed from LocalStorage orders filtered by `storeId`
  - Recharts `BarChart` (daily order counts for past 7 days) using `ResponsiveContainer`
  - Recharts `LineChart` (daily revenue for past 7 days)
  - Both charts use brand colours `#10B981`, `#F59E0B`, `#0F172A`
  - _Requirements: 8.1, 8.2_

- [ ] 17. Build Kirana Partner Portal — Order Management
  - Create `src/pages/kirana/KiranaOrdersPage.tsx`
  - Three tabs: Incoming (status=Placed), Active (Accepted/Preparing/Ready for Pickup), Completed (Delivered/Rejected)
  - Poll LocalStorage every 3 seconds for new incoming orders
  - "Accept" calls `transitionOrder(order, 'Accepted')` via state machine
  - "Reject" opens modal prompting for rejection reason, then calls `transitionOrder(order, 'Rejected')` with `rejectionReason` extra
  - "Mark Preparing" → `transitionOrder(order, 'Preparing')`
  - "Ready for Pickup" → `transitionOrder(order, 'Ready for Pickup')`
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7_

- [ ] 18. Build Kirana Partner Portal — Product Management
  - Create `src/pages/kirana/KiranaProductsPage.tsx`
  - Searchable list of store's products with name, category, price (₹), stock, availability badge
  - "Add Product" / "Edit" open `ProductFormModal` pre-populated with existing data
  - `ProductFormModal.tsx`: fields for name, category, description, price (₹), unit, stock quantity, imageUrl with inline validation; save writes to LocalStorage
  - "Delete" triggers `ConfirmDialog`; on confirm removes product from LocalStorage; shows toast
  - Availability toggle updates `isAvailable` in LocalStorage immediately
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7_

  - [ ]* 18.1 Write property test for product availability toggle idempotence
    - **Property 15: Product Availability Toggle Idempotence**
    - **Validates: Requirements 9.7**

  - [ ]* 18.2 Write property test for product add round-trip
    - **Property 17: Product Add Round-Trip**
    - **Validates: Requirements 9.3**

  - [ ]* 18.3 Write property test for product edit round-trip
    - **Property 18: Product Edit Round-Trip**
    - **Validates: Requirements 9.5**

  - [ ]* 18.4 Write property test for product delete removes entry
    - **Property 19: Product Delete Removes Entry**
    - **Validates: Requirements 9.6**

- [ ] 19. Build Kirana Partner Portal — Reviews, Settings, and Subscription pages
  - [ ] 19.1 Create `src/pages/kirana/KiranaReviewsPage.tsx`
    - Display all reviews for the store: customer name, `StarRating` (readOnly), review text, date
    - _Requirements: 10.8_

  - [ ] 19.2 Create `src/pages/kirana/KiranaSettingsPage.tsx`
    - Edit store name, address, phone, description, minimum order value with inline validation
    - Open/close toggle updates `isOpen` in LocalStorage immediately
    - Save writes updated store to LocalStorage; shows toast
    - _Requirements: 8.3, 8.4, 8.5_

  - [ ]* 19.3 Write property test for store open/close toggle idempotence
    - **Property 16: Store Open/Close Toggle Idempotence**
    - **Validates: Requirements 8.3**

  - [ ] 19.4 Create `src/pages/kirana/KiranaSubscriptionPage.tsx`
    - Display Basic, Standard, Premium plan cards with features and ₹ monthly pricing
    - Highlight current active plan
    - _Requirements: 8.6_

- [ ] 20. Build Delivery Partner Portal
  - [ ] 20.1 Create `src/pages/delivery/DeliveryDashboardPage.tsx`
    - Online/offline toggle updating `isOnline` in LocalStorage
    - While online: list available requests (orders with `status === 'Ready for Pickup'` and no `deliveryPartnerId`)
    - Metric cards: deliveries today, total earnings (₹), average rating
    - _Requirements: 11.1, 11.2_

  - [ ] 20.2 Create `src/pages/delivery/ActiveDeliveryPage.tsx`
    - Show store pickup address, customer delivery address, order item summary
    - Simulated map placeholder with store and customer location pins
    - Action buttons: "Picked Up" → `transitionOrder(order, 'Picked Up')`, "Out for Delivery" → `transitionOrder(order, 'Out for Delivery')`, "Delivered" → `transitionOrder(order, 'Delivered')` with success toast
    - Poll LocalStorage every 3 seconds
    - _Requirements: 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 14.4_

  - [ ] 20.3 Create `src/pages/delivery/DeliveryEarningsPage.tsx`
    - Total earnings (₹), deliveries today, average rating metric cards
    - Recharts `BarChart` for weekly deliveries (past 7 days) using brand colours
    - _Requirements: 11.9_

  - [ ] 20.4 Create `src/pages/delivery/DeliveryHistoryPage.tsx`
    - List completed deliveries: order ID, store name, customer area, amount earned, date
    - _Requirements: 11.10_

  - [ ] 20.5 Create `src/pages/delivery/DeliveryPerformancePage.tsx`
    - Total deliveries, acceptance rate (%), on-time delivery rate (%) computed from LocalStorage
    - _Requirements: 11.11_

  - [ ] 20.6 Create `src/pages/delivery/DeliveryProfilePage.tsx`
    - Edit partner name, phone with inline validation; save to LocalStorage; show toast
    - _Requirements: 7.1_

- [ ] 21. Build Admin Portal — Dashboard
  - Create `src/pages/admin/AdminDashboardPage.tsx`
  - 6 metric cards: total customers, total Kirana Partners, total Delivery Partners, total orders, platform revenue (₹), active stores — computed from LocalStorage
  - Recharts `BarChart` (monthly order volume), `LineChart` (monthly revenue), `PieChart` (order status distribution)
  - Activity feed showing last 20 events from `activityFeed` array
  - _Requirements: 12.1, 12.2, 12.10_

- [ ] 22. Build Admin Portal — Management Pages
  - [ ] 22.1 Create `src/pages/admin/AdminUsersPage.tsx`
    - Table listing all non-admin users: name, role, email, status badge, registration date
    - Role filter dropdown; activate/deactivate toggle updates `isActive` in LocalStorage; shows toast
    - _Requirements: 12.3_

  - [ ]* 22.2 Write property test for user activate/deactivate round-trip
    - **Property 20: User Activate/Deactivate Round-Trip**
    - **Validates: Requirements 12.3**

  - [ ] 22.3 Create `src/pages/admin/AdminStoresPage.tsx`
    - Table listing all stores: name, owner, subscription plan, approval status badge
    - "Approve" → updates `approvalStatus: 'Approved'` in LocalStorage; shows toast
    - "Reject" → opens modal for rejection reason, then updates `approvalStatus: 'Rejected'`; shows toast
    - _Requirements: 12.4, 12.5, 12.6_

  - [ ] 22.4 Create `src/pages/admin/AdminOrdersPage.tsx`
    - Full order table: order ID, customer, store, delivery partner, status badge, total (₹), timestamp
    - Filter controls for order status and date range
    - _Requirements: 12.7_

  - [ ] 22.5 Create `src/pages/admin/AdminCouponsPage.tsx`
    - List all coupons: code, discount value, expiry date, usage count, active badge
    - "Add Coupon" / "Edit" open `CouponFormModal`; "Delete" shows `ConfirmDialog`
    - `CouponFormModal.tsx`: fields for code, discount type, discount value, minimum order, expiry date, max usage; inline validation
    - _Requirements: 12.8_

  - [ ] 22.6 Create `src/pages/admin/AdminSubscriptionsPage.tsx`
    - Table of all active store subscriptions: store name, plan tier, start date, renewal date
    - _Requirements: 12.9_

  - [ ] 22.7 Create `src/pages/admin/AdminTicketsPage.tsx`
    - List support tickets: subject, sender, date, status badge
    - "Mark Resolved" updates `status: 'Resolved'` in LocalStorage; shows toast
    - _Requirements: 12.11_

  - [ ] 22.8 Create `src/pages/admin/AdminSettingsPage.tsx`
    - Edit delivery fee, minimum order value, commission percentage with numeric validation
    - Save writes to `platformSettings` in LocalStorage; shows toast
    - _Requirements: 12.12_

- [ ] 23. Checkpoint — Full integration review
  - Ensure all tests pass, TypeScript compiles with no errors, and all 33 routes are reachable with correct role guards
  - Verify cross-portal order workflow: Customer places order → Kirana sees it in Incoming → Kirana accepts → Delivery picks up → Delivered → Customer sees Delivered
  - Ask the user if questions arise before the final polish pass.

- [ ] 24. Final wiring and polish
  - [ ] 24.1 Connect "Accept Delivery Request" button on Delivery Dashboard to `transitionOrder(order, 'Assigned')` with `deliveryPartnerId` extra, moving the request to Active Delivery
    - _Requirements: 11.3_

  - [ ] 24.2 Wire the `mohalla_state_change` polling (3 s `setInterval`) into Order Tracking, Kirana Orders, and Active Delivery pages as a cross-tab sync fallback
    - _Requirements: 14.1, 14.2, 14.3, 14.4_

  - [ ] 24.3 Wire `activityFeed` appends in `placeOrder()`, `transitionOrder()` to 'Delivered', and user registration flows
    - _Requirements: 12.10_

  - [ ] 24.4 Audit all pages for `EmptyState` component usage when lists have no items
    - _Requirements: 13.4_

  - [ ] 24.5 Audit all pages for `SkeletonCard` / `Spinner` on initial LocalStorage read
    - _Requirements: 13.3_

  - [ ] 24.6 Verify full mobile responsiveness: sidebar hidden, bottom nav visible, all modals scroll correctly on 320px viewport
    - _Requirements: 13.1_

- [ ] 25. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP build
- Each task references specific requirements for traceability
- Checkpoints (tasks 9, 23, 25) ensure incremental validation at key milestones
- The order state machine (`orderStateMachine.ts`) must be used for every status change — never mutate order status directly
- All ₹ amounts must be formatted via `formatINR()` from `src/utils/currency.ts`
- Demo credentials: Customer `priya@demo.com/demo123`, Shopkeeper `ramesh@demo.com/demo123`, Delivery `arjun@demo.com/demo123`, Admin `admin@mohalla.in/admin123`
- Property tests validate universal invariants; unit tests cover specific scenarios and edge cases

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1"] },
    { "id": 2, "tasks": ["2.2"] },
    { "id": 3, "tasks": ["2.3"] },
    { "id": 4, "tasks": ["3.1", "4.4", "4.5"] },
    { "id": 5, "tasks": ["3.2", "3.3", "4.1", "4.6"] },
    { "id": 6, "tasks": ["3.4", "3.5", "3.6", "4.2", "4.3", "4.7", "4.8", "4.9"] },
    { "id": 7, "tasks": ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9"] },
    { "id": 8, "tasks": ["6.1", "6.2", "6.3", "6.4", "6.5"] },
    { "id": 9, "tasks": ["7.1", "7.2", "7.3", "7.4"] },
    { "id": 10, "tasks": ["8.1", "8.2"] },
    { "id": 11, "tasks": ["8.3", "8.4"] },
    { "id": 12, "tasks": ["9"] },
    { "id": 13, "tasks": ["10.1", "10.2", "10.3", "10.4", "10.5", "10.6", "10.7", "10.8", "10.9", "11"] },
    { "id": 14, "tasks": ["10.10"] },
    { "id": 15, "tasks": ["12.1", "12.2", "12.3", "13.1", "13.5"] },
    { "id": 16, "tasks": ["13.2", "13.3", "13.4", "13.6"] },
    { "id": 17, "tasks": ["13.7", "14.3"] },
    { "id": 18, "tasks": ["13.8", "14.1", "14.4", "15.1", "15.2", "15.3", "16", "17", "19.1", "19.2", "19.4", "20.1", "20.3", "20.4", "20.5", "20.6", "21"] },
    { "id": 19, "tasks": ["14.2", "18.1", "18.2", "18.3", "18.4", "19.3", "20.2", "22.1", "22.3", "22.4", "22.5", "22.6", "22.7", "22.8"] },
    { "id": 20, "tasks": ["22.2"] },
    { "id": 21, "tasks": ["23"] },
    { "id": 22, "tasks": ["24.1", "24.2", "24.3", "24.4", "24.5", "24.6"] },
    { "id": 23, "tasks": ["25"] }
  ]
}
```
