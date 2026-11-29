# Requirements Document

## Introduction

Mohalla Express is a hyperlocal grocery delivery web application built with React.js + Vite, TypeScript, Tailwind CSS, React Router, Lucide React, Recharts, and LocalStorage-based persistence. The platform connects customers with neighbourhood Kirana stores and local delivery partners, enabling grocery orders to be fulfilled within 45–60 minutes. The application comprises four role-based portals — Customer, Kirana Partner, Delivery Partner, and Admin — all sharing a single LocalStorage-backed state to reflect live order status across portals. The UI is production-quality, investor-pitch-ready, and fully responsive.

**Tagline:** "Your Neighbourhood Kirana, Just a Click Away."

---

## Glossary

- **Customer**: A registered end-user who browses stores, places grocery orders, and tracks deliveries.
- **Kirana Partner (Shopkeeper)**: A registered neighbourhood grocery store owner who manages products, inventory, and incoming orders via the Partner Portal.
- **Delivery Partner**: A registered individual who accepts delivery assignments, picks up orders from stores, and delivers them to customers.
- **Admin**: The platform operator who oversees all users, stores, orders, revenue, and platform settings via the Admin Portal.
- **Order**: A confirmed grocery purchase placed by a Customer, fulfilled by a Kirana Partner and a Delivery Partner.
- **Order Workflow**: The end-to-end lifecycle of an order: Placed → Accepted → Preparing → Ready for Pickup → Assigned → Picked Up → Out for Delivery → Delivered.
- **Store**: A registered Kirana shop with a product catalogue, open/close toggle, and subscription plan.
- **Product**: A grocery item listed by a Kirana Partner with name, category, price, stock, and availability.
- **Cart**: A temporary collection of products selected by a Customer before checkout.
- **Wishlist**: A saved list of products a Customer wants to purchase later.
- **Coupon**: A discount code applicable to an order at checkout.
- **Subscription Plan**: A paid tier a Kirana Partner subscribes to for platform access.
- **LocalStorage Store**: The browser LocalStorage used as the shared data layer for all portals in the demo.
- **App**: The single-page React application hosting all four portals under role-based routing.
- **Landing Page**: The public-facing homepage accessible to unauthenticated users.
- **Demo Login Screen**: A single login page with one-click role selection providing preset credentials for each portal.
- **Toast Notification**: A brief on-screen message confirming an action or reporting an error.
- **Modal Dialog**: An overlay dialog used for confirmations, forms, and detail views.
- **Recharts**: The charting library used for bar, line, and pie charts in analytics screens.
- **INR (₹)**: Indian Rupee, the currency used throughout the application.

---

## Requirements

### Requirement 1: Project Bootstrap and Shared Data Layer

**User Story:** As a developer, I want a Vite + React + TypeScript project with Tailwind CSS, React Router, Lucide React, and Recharts pre-configured, so that all four portals can be built on a consistent foundation.

#### Acceptance Criteria

1. THE App SHALL be scaffolded using Vite with the React-TypeScript template, with Tailwind CSS, React Router v6, Lucide React, and Recharts installed as dependencies.
2. THE App SHALL initialise the LocalStorage Store on first load with seed data comprising 5 Kirana stores, 50 grocery products across 10 categories, 5 customers, 5 shopkeepers, 4 delivery partners, and 1 admin, all using ₹ pricing and Indian addresses.
3. WHEN the LocalStorage Store already contains seed data, THE App SHALL skip re-seeding to preserve any changes made during the session.
4. THE App SHALL define a shared TypeScript type file exporting interfaces for User, Store, Product, Order, CartItem, Review, Coupon, and SubscriptionPlan.
5. THE App SHALL expose a custom React hook that reads from and writes to the LocalStorage Store, enabling all portals to observe and update the same state.
6. THE App SHALL apply a global colour theme of dark navy/deep green primary, fresh green secondary, white background, light grey sections, and warm yellow accent throughout all portals.

---

### Requirement 2: Demo Login and Role-Based Routing

**User Story:** As a demo viewer, I want a single login screen with one-click role selection so that I can explore any portal instantly without manually entering credentials.

#### Acceptance Criteria

1. THE App SHALL render a Demo Login Screen as the default unauthenticated route, displaying role cards for Customer, Kirana Partner, Delivery Partner, and Admin.
2. WHEN a user clicks a role card on the Demo Login Screen, THE App SHALL populate the login form with the preset demo credentials for that role.
3. WHEN valid credentials are submitted, THE App SHALL authenticate the user, store the active session in LocalStorage, and redirect to the corresponding portal's root route.
4. IF submitted credentials do not match any seeded user, THEN THE App SHALL display an inline validation error without navigating away.
5. THE App SHALL protect all portal routes with a route guard that redirects unauthenticated requests to the Demo Login Screen.
6. THE App SHALL protect each portal route so that a Customer cannot access the Kirana Partner, Delivery Partner, or Admin portal routes, and vice versa for each role.
7. WHEN a logged-in user clicks logout, THE App SHALL clear the active session from LocalStorage and redirect to the Demo Login Screen.

---

### Requirement 3: Landing Page

**User Story:** As a potential customer or partner, I want a comprehensive public landing page so that I can understand the platform's value proposition before signing up.

#### Acceptance Criteria

1. THE App SHALL render a Landing Page accessible at the root path when no session is active, containing sections for: Hero, Search/Location, Featured Stores, Categories, How It Works, Why Mohalla Express, Kirana Partner Benefits, Delivery Partner Joining, Business Model, Testimonials, FAQ, and Footer.
2. THE Landing Page SHALL display the tagline "Your Neighbourhood Kirana, Just a Click Away." prominently in the Hero section.
3. WHEN a visitor enters a location or search term in the Hero search bar, THE Landing Page SHALL scroll to the Featured Stores section and filter the displayed stores accordingly.
4. THE Landing Page SHALL list at least 4 featured Kirana stores from the seed data with store name, location, rating, and delivery time.
5. THE Landing Page SHALL display all 10 grocery category tiles with icons, linking to the customer browse experience.
6. THE Landing Page SHALL include a "How It Works" section with a step-by-step flow for customers and a separate flow for Kirana Partners.
7. THE Landing Page SHALL display at least 3 demo testimonials with customer name, rating, and review text from the seed data.
8. THE Landing Page SHALL include an FAQ accordion with at least 6 questions and answers about ordering, delivery, and partnerships.
9. THE Landing Page SHALL include a fully responsive navigation bar with the Mohalla Express logo, role-based login links, and a "Partner with Us" call-to-action button.
10. THE Landing Page Footer SHALL display company information, quick links, contact details, and social media placeholder icons.

---

### Requirement 4: Customer Portal — Browse and Discovery

**User Story:** As a customer, I want to browse nearby Kirana stores and their products by category or search, so that I can find and select the groceries I need.

#### Acceptance Criteria

1. THE Customer Portal SHALL render a homepage with a location selector, search bar, category grid, and a list of nearby Kirana stores retrieved from the LocalStorage Store.
2. WHEN a customer selects a location, THE Customer Portal SHALL filter the displayed stores to those matching the selected locality.
3. WHEN a customer enters a search term, THE Customer Portal SHALL display matching stores and products in real time as the customer types.
4. WHEN a customer clicks a store, THE Customer Portal SHALL navigate to the Store Detail page showing the store's name, rating, delivery time, minimum order, and open/close status.
5. THE Store Detail page SHALL display the store's products grouped by category, with each product showing name, image placeholder, price in ₹, unit, and an "Add to Cart" button.
6. WHEN a store's open/close status is set to closed, THE Customer Portal SHALL display a "Store Closed" indicator and disable the "Add to Cart" button for that store's products.
7. THE Customer Portal SHALL render a Product Detail page showing full product information including description, price, unit, stock availability, and an "Add to Cart" button.
8. WHEN a product is out of stock, THE Customer Portal SHALL display an "Out of Stock" badge and disable the "Add to Cart" button for that product.

---

### Requirement 5: Customer Portal — Cart, Wishlist, and Checkout

**User Story:** As a customer, I want to manage my cart and wishlist, apply coupons, choose a delivery address, select a payment method, and place an order, so that I can complete a grocery purchase seamlessly.

#### Acceptance Criteria

1. WHEN a customer clicks "Add to Cart", THE Customer Portal SHALL add the product to the Cart with a quantity of 1 and display a Toast Notification confirming the addition.
2. WHEN the same product is added again, THE Customer Portal SHALL increment the quantity in the Cart rather than adding a duplicate line item.
3. THE Cart page SHALL allow the customer to increase or decrease the quantity of each item using + and − controls, with the item removed when quantity reaches 0.
4. THE Cart page SHALL display the item subtotal, delivery fee, applicable discount, and grand total in ₹.
5. WHEN a customer clicks the wishlist icon on a product, THE Customer Portal SHALL toggle the product in and out of the customer's Wishlist in LocalStorage.
6. THE Wishlist page SHALL display all saved products with an option to move each item to the Cart or remove it from the Wishlist.
7. WHEN a customer applies a coupon code at checkout, THE Customer Portal SHALL validate the code against seeded Coupon data and apply the discount if valid, or display an error Toast Notification if invalid.
8. THE Checkout page SHALL allow the customer to select a saved delivery address or add a new one with fields for name, phone, address line, city, and pincode.
9. THE Checkout page SHALL offer two payment options: Cash on Delivery and Simulated Online Payment.
10. WHEN the customer selects Simulated Online Payment and proceeds, THE Customer Portal SHALL display a simulated payment modal with a "Pay Now" button that completes after a 2-second delay and shows a success animation.
11. WHEN an order is confirmed, THE Customer Portal SHALL write the new Order to the LocalStorage Store with status "Placed", generate an order ID, record the timestamp, and navigate to the Order Confirmation page.
12. THE Order Confirmation page SHALL display the order ID, estimated delivery time of 45–60 minutes, itemised order summary, and total amount paid in ₹.

---

### Requirement 6: Customer Portal — Order Tracking and History

**User Story:** As a customer, I want to track my active order in real time and review past orders, so that I know the status of my delivery and can reorder easily.

#### Acceptance Criteria

1. THE Order Tracking page SHALL display a visual timeline with stages: Placed, Accepted, Preparing, Ready for Pickup, Picked Up, Out for Delivery, and Delivered, with the current stage highlighted.
2. WHEN the Order status in the LocalStorage Store changes, THE Order Tracking page SHALL reflect the updated status within 5 seconds without a full page reload.
3. THE Order History page SHALL list all past and active orders for the logged-in customer with order ID, store name, total amount, date, and current status.
4. WHEN a customer clicks "Reorder" on a past order, THE Customer Portal SHALL add all items from that order to the Cart and navigate to the Cart page.
5. THE Customer Portal SHALL allow a customer to submit a rating (1–5 stars) and a text review for a delivered order, and THE App SHALL write the review to the LocalStorage Store.

---

### Requirement 7: Customer Portal — Profile and Support

**User Story:** As a customer, I want to manage my profile, addresses, and access help, so that I can keep my account information current and resolve issues.

#### Acceptance Criteria

1. THE Customer Portal profile page SHALL display and allow editing of the customer's name, email, phone number, and profile picture placeholder.
2. THE Customer Portal address management page SHALL allow the customer to add, edit, and delete saved delivery addresses.
3. THE Customer Portal help and support page SHALL display FAQs and a contact form with fields for subject and message.
4. WHEN the customer submits the contact form, THE Customer Portal SHALL display a Toast Notification confirming the message was sent.

---

### Requirement 8: Kirana Partner Portal — Dashboard and Shop Management

**User Story:** As a shopkeeper, I want a dashboard showing my store's key metrics and the ability to manage my shop profile and open/close status, so that I can operate my store efficiently.

#### Acceptance Criteria

1. THE Kirana Partner Portal dashboard SHALL display metric cards for: total orders today, today's sales in ₹, total products listed, and total earnings to date.
2. THE Kirana Partner Portal dashboard SHALL render a Recharts bar chart showing daily order counts for the past 7 days and a Recharts line chart showing daily revenue for the past 7 days, using data from the LocalStorage Store.
3. THE Kirana Partner Portal SHALL provide a shop open/close toggle that updates the store's status in the LocalStorage Store immediately upon toggle.
4. THE Kirana Partner Portal shop profile settings page SHALL allow the shopkeeper to edit store name, address, phone, description, and minimum order value.
5. WHEN shop profile changes are saved, THE App SHALL write the updated store data to the LocalStorage Store and display a Toast Notification confirming the save.
6. THE Kirana Partner Portal subscription plan page SHALL display the available subscription tiers with features and pricing in ₹, and highlight the shopkeeper's current active plan.

---

### Requirement 9: Kirana Partner Portal — Product Management

**User Story:** As a shopkeeper, I want to add, edit, delete, and toggle the availability of my products, so that my product catalogue stays accurate.

#### Acceptance Criteria

1. THE Kirana Partner Portal product management page SHALL display a searchable, filterable list of all products belonging to the logged-in store, showing name, category, price in ₹, stock quantity, and availability status.
2. WHEN a shopkeeper clicks "Add Product", THE Kirana Partner Portal SHALL open a Modal Dialog with fields for product name, category, description, price in ₹, unit, stock quantity, and an image URL input.
3. WHEN a shopkeeper saves a new product, THE App SHALL write the product to the LocalStorage Store, assign it a unique ID, and display a Toast Notification confirming the addition.
4. WHEN a shopkeeper clicks "Edit" on a product, THE Kirana Partner Portal SHALL open the product Modal Dialog pre-populated with the existing product data.
5. WHEN a shopkeeper saves edits to a product, THE App SHALL update the product in the LocalStorage Store and display a Toast Notification confirming the update.
6. WHEN a shopkeeper clicks "Delete" on a product, THE Kirana Partner Portal SHALL display a confirmation Modal Dialog, and upon confirmation, THE App SHALL remove the product from the LocalStorage Store.
7. WHEN a shopkeeper toggles a product's availability, THE App SHALL update the product's available flag in the LocalStorage Store immediately, making it visible or hidden to customers.

---

### Requirement 10: Kirana Partner Portal — Order Management

**User Story:** As a shopkeeper, I want to receive incoming orders, accept or reject them, update preparation status, and mark them ready for pickup, so that I can fulfil customer orders efficiently.

#### Acceptance Criteria

1. THE Kirana Partner Portal orders page SHALL display incoming orders with status "Placed" under an "Incoming Orders" tab, showing order ID, customer name, item count, total in ₹, and timestamp.
2. WHEN the LocalStorage Store contains a new order for the logged-in store, THE Kirana Partner Portal SHALL reflect the new order within 5 seconds without a full page reload.
3. WHEN a shopkeeper clicks "Accept" on an incoming order, THE App SHALL update the order status to "Accepted" in the LocalStorage Store and display a Toast Notification.
4. WHEN a shopkeeper clicks "Reject" on an incoming order, THE App SHALL prompt for a rejection reason via a Modal Dialog, update the order status to "Rejected", and display a Toast Notification.
5. WHEN a shopkeeper clicks "Mark Preparing" on an accepted order, THE App SHALL update the order status to "Preparing" in the LocalStorage Store.
6. WHEN a shopkeeper clicks "Ready for Pickup", THE App SHALL update the order status to "Ready for Pickup" in the LocalStorage Store and display a Toast Notification.
7. THE Kirana Partner Portal SHALL display completed and historical orders under separate tabs, with a summary of total items and revenue.
8. THE Kirana Partner Portal customer reviews page SHALL display all reviews for the store with customer name, rating, review text, and date.

---

### Requirement 11: Delivery Partner Portal

**User Story:** As a delivery partner, I want to manage my availability, accept delivery requests, update delivery status at each stage, and view my earnings, so that I can operate my deliveries efficiently.

#### Acceptance Criteria

1. THE Delivery Partner Portal SHALL display an online/offline toggle that updates the delivery partner's availability status in the LocalStorage Store immediately upon toggle.
2. WHILE the Delivery Partner is set to online, THE Delivery Partner Portal SHALL display available delivery requests for orders with status "Ready for Pickup" that are not yet assigned.
3. WHEN a delivery partner clicks "Accept" on a delivery request, THE App SHALL update the order status to "Assigned" in the LocalStorage Store, assign the delivery partner's ID to the order, and move the request to the "Active Delivery" section.
4. WHEN a delivery partner clicks "Picked Up", THE App SHALL update the order status to "Picked Up" in the LocalStorage Store.
5. WHEN a delivery partner clicks "Out for Delivery", THE App SHALL update the order status to "Out for Delivery" in the LocalStorage Store.
6. WHEN a delivery partner clicks "Delivered", THE App SHALL update the order status to "Delivered" in the LocalStorage Store and display a Toast Notification.
7. THE Delivery Partner Portal active delivery view SHALL display the store pickup address, customer delivery address, and order item summary.
8. THE Delivery Partner Portal SHALL display a simulated map or navigation placeholder showing the store and customer location pins.
9. THE Delivery Partner Portal earnings dashboard SHALL display total earnings in ₹, deliveries completed today, and average delivery rating.
10. THE Delivery Partner Portal delivery history page SHALL list all completed deliveries with order ID, store name, customer area, amount earned, and date.
11. THE Delivery Partner Portal performance overview SHALL display total deliveries, acceptance rate percentage, and on-time delivery rate percentage, computed from the LocalStorage Store data.

---

### Requirement 12: Admin Portal

**User Story:** As an admin, I want a comprehensive dashboard to monitor all platform activity, manage users and stores, handle support tickets, and configure platform settings, so that I can operate and grow the platform effectively.

#### Acceptance Criteria

1. THE Admin Portal dashboard SHALL display metric cards for: total customers, total Kirana Partners, total Delivery Partners, total orders, platform revenue in ₹, and active stores.
2. THE Admin Portal dashboard SHALL render a Recharts bar chart for monthly order volume, a Recharts line chart for monthly revenue, and a Recharts pie chart for order status distribution, using data from the LocalStorage Store.
3. THE Admin Portal user management page SHALL list all users (customers, Kirana Partners, Delivery Partners) with name, role, email, status, and registration date, and allow the admin to activate or deactivate any account.
4. THE Admin Portal store management page SHALL list all registered stores with name, owner, subscription plan, and approval status, and allow the admin to approve or reject pending store registrations.
5. WHEN the admin approves a store, THE App SHALL update the store's approval status in the LocalStorage Store and display a Toast Notification.
6. WHEN the admin rejects a store, THE App SHALL prompt for a rejection reason via a Modal Dialog, update the store status, and display a Toast Notification.
7. THE Admin Portal order monitoring page SHALL display all orders across all stores with order ID, customer, store, delivery partner, status, total in ₹, and timestamp, with filter controls for status and date range.
8. THE Admin Portal coupon management page SHALL list all coupons with code, discount value, expiry date, and usage count, and allow the admin to create, edit, and delete coupons with the changes persisted in the LocalStorage Store.
9. THE Admin Portal subscription management page SHALL list all active store subscriptions with store name, plan tier, start date, and renewal date.
10. THE Admin Portal recent activities section SHALL display a live feed of the last 20 platform events (new orders, registrations, deliveries completed) sourced from the LocalStorage Store.
11. THE Admin Portal support ticket management page SHALL list submitted support messages with subject, sender, date, and status, and allow the admin to mark tickets as resolved.
12. THE Admin Portal platform settings page SHALL allow the admin to edit the delivery fee, minimum order value, and platform commission percentage, persisting changes to the LocalStorage Store.

---

### Requirement 13: Shared UI/UX Standards

**User Story:** As any user, I want a polished, responsive, and accessible interface with consistent feedback and navigation, so that every interaction feels professional and intuitive.

#### Acceptance Criteria

1. THE App SHALL be fully responsive across mobile (320px+), tablet (768px+), and desktop (1280px+) viewports using Tailwind CSS responsive utilities.
2. THE App SHALL display a Toast Notification for every significant user action including cart additions, order placements, status updates, saves, deletions, and errors.
3. THE App SHALL display loading skeleton or spinner states while data is being read from LocalStorage to prevent empty flash.
4. THE App SHALL display empty state illustrations or messages when a list (orders, products, deliveries) contains no items.
5. THE App SHALL validate all form inputs client-side before submission and display inline error messages for missing or invalid fields.
6. THE App SHALL use Lucide React icons consistently throughout all portals for navigation, actions, and status indicators.
7. THE Customer Portal, Kirana Partner Portal, and Delivery Partner Portal SHALL each render a sidebar navigation on desktop and a bottom navigation bar on mobile.
8. THE Admin Portal SHALL render a full-width sidebar navigation on desktop and a collapsible drawer on mobile.
9. THE App SHALL display Modal Dialogs for all destructive confirmations (delete, reject) and all create/edit forms to avoid full page navigations.
10. WHEN any network or storage operation fails, THE App SHALL display an error Toast Notification with a user-readable message.

---

### Requirement 14: End-to-End Order Workflow Integration

**User Story:** As a platform stakeholder, I want all four portals to reflect the same live order state so that the end-to-end order workflow is demonstrable across portals in real time.

#### Acceptance Criteria

1. WHEN a Customer places an order, THE App SHALL immediately write the order to the LocalStorage Store so that it appears in the Kirana Partner Portal's incoming orders within 5 seconds.
2. WHEN a Kirana Partner updates an order status (Accepted, Preparing, Ready for Pickup), THE App SHALL update the LocalStorage Store so that the Customer's Order Tracking page and the Admin Portal order monitor both reflect the change within 5 seconds.
3. WHEN a Delivery Partner updates a delivery status (Assigned, Picked Up, Out for Delivery, Delivered), THE App SHALL update the LocalStorage Store so that the Customer's Order Tracking page and the Admin Portal order monitor both reflect the change within 5 seconds.
4. THE App SHALL implement a polling mechanism or LocalStorage event listener on the Order Tracking page, Kirana Partner orders page, and Delivery Partner active delivery page to detect and render status changes without requiring a manual page refresh.
5. THE complete Order Workflow state machine SHALL enforce the following valid status transitions: Placed → Accepted, Placed → Rejected, Accepted → Preparing, Preparing → Ready for Pickup, Ready for Pickup → Assigned, Assigned → Picked Up, Picked Up → Out for Delivery, Out for Delivery → Delivered.
6. IF an order status transition that is not in the valid set is attempted, THEN THE App SHALL ignore the transition and display an error Toast Notification.
