import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, MapPin, Search, User, LogOut, Menu, X } from 'lucide-react';
import { useSession } from '../hooks/useSession';
import { useCartContext } from '../contexts/CartContext';

export function Navbar() {
  const { session, logout } = useSession();
  const { itemCount } = useCartContext();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(search)}`);
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 shrink-0">
          <span className="text-navy font-extrabold text-lg tracking-tight">MOHALLA</span>
          <span className="text-fresh-green font-extrabold text-lg tracking-tight">EXPRESS</span>
        </Link>

        {/* Location */}
        <button className="hidden md:flex items-center gap-1 text-muted text-sm hover:text-text transition-colors shrink-0">
          <MapPin size={15} className="text-fresh-green" />
          <span>Your Location</span>
        </button>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 hidden md:flex">
          <div className="relative w-full max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-fresh-green bg-bg-alt"
            />
          </div>
        </form>

        <div className="flex items-center gap-3 ml-auto">
          {/* Cart */}
          {session?.role === 'customer' && (
            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-bg-alt transition-colors">
              <ShoppingCart size={20} className="text-navy" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-fresh-green text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
          )}

          {/* User menu */}
          {session ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(o => !o)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-bg-alt transition-colors text-sm"
              >
                <User size={16} className="text-navy" />
                <span className="hidden md:inline font-medium text-text">
                  {session.role === 'customer'
                    ? 'Account'
                    : session.role === 'shopkeeper'
                    ? 'Kirana'
                    : session.role === 'delivery'
                    ? 'Delivery'
                    : 'Admin'}
                </span>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg min-w-40 py-1 z-50">
                  {session.role === 'customer' && (
                    <>
                      <Link to="/shop" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Shop</Link>
                      <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">My Orders</Link>
                    </>
                  )}
                  {session.role === 'shopkeeper' && (
                    <>
                      <Link to="/kirana" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Dashboard</Link>
                      <Link to="/kirana/orders" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Orders</Link>
                      <Link to="/kirana/products" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Products</Link>
                    </>
                  )}
                  {session.role === 'delivery' && (
                    <>
                      <Link to="/delivery" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Dashboard</Link>
                      <Link to="/delivery/active" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Active Order</Link>
                    </>
                  )}
                  {session.role === 'admin' && (
                    <>
                      <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Dashboard</Link>
                      <Link to="/admin/users" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-bg-alt">Users</Link>
                    </>
                  )}
                  <hr className="my-1 border-gray-100" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy/90 transition-colors"
            >
              Login
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-bg-alt"
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-3 border-t border-gray-50">
          <form onSubmit={handleSearch} className="mt-2">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-fresh-green bg-bg-alt"
              />
            </div>
          </form>
        </div>
      )}
    </nav>
  );
}
