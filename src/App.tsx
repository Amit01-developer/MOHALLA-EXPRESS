import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { ToastContainer } from './components/Toast';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useToast } from './hooks/useToast';

// Public pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import BusinessModelPage from './pages/BusinessModelPage';

// Customer pages
import ShopPage from './pages/ShopPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';

// Kirana pages
import KiranaDashboard from './pages/kirana/KiranaDashboard';
import KiranaOrdersPage from './pages/kirana/KiranaOrdersPage';
import KiranaProductsPage from './pages/kirana/KiranaProductsPage';
import KiranaStorePage from './pages/kirana/KiranaStorePage';

// Delivery pages
import DeliveryDashboard from './pages/delivery/DeliveryDashboard';
import DeliveryActivePage from './pages/delivery/DeliveryActivePage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminStoresPage from './pages/admin/AdminStoresPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminActivityPage from './pages/admin/AdminActivityPage';

function AppInner() {
  const { toasts, removeToast } = useToast();

  return (
    <>
      <Routes>
        {/* Public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/business-model" element={<BusinessModelPage />} />

        {/* Customer */}
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/cart" element={
          <ProtectedRoute role="customer"><CartPage /></ProtectedRoute>
        } />
        <Route path="/checkout" element={
          <ProtectedRoute role="customer"><CheckoutPage /></ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute role="customer"><OrdersPage /></ProtectedRoute>
        } />
        <Route path="/orders/:id" element={
          <ProtectedRoute role="customer"><OrderDetailPage /></ProtectedRoute>
        } />

        {/* Shopkeeper */}
        <Route path="/kirana" element={
          <ProtectedRoute role="shopkeeper"><KiranaDashboard /></ProtectedRoute>
        } />
        <Route path="/kirana/orders" element={
          <ProtectedRoute role="shopkeeper"><KiranaOrdersPage /></ProtectedRoute>
        } />
        <Route path="/kirana/products" element={
          <ProtectedRoute role="shopkeeper"><KiranaProductsPage /></ProtectedRoute>
        } />
        <Route path="/kirana/store" element={
          <ProtectedRoute role="shopkeeper"><KiranaStorePage /></ProtectedRoute>
        } />

        {/* Delivery */}
        <Route path="/delivery" element={
          <ProtectedRoute role="delivery"><DeliveryDashboard /></ProtectedRoute>
        } />
        <Route path="/delivery/active" element={
          <ProtectedRoute role="delivery"><DeliveryActivePage /></ProtectedRoute>
        } />

        {/* Admin */}
        <Route path="/admin" element={
          <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute role="admin"><AdminUsersPage /></ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute role="admin"><AdminStoresPage /></ProtectedRoute>
        } />
        <Route path="/admin/orders" element={
          <ProtectedRoute role="admin"><AdminOrdersPage /></ProtectedRoute>
        } />
        <Route path="/admin/activity" element={
          <ProtectedRoute role="admin"><AdminActivityPage /></ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </BrowserRouter>
  );
}
