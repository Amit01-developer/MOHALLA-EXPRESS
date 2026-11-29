import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Star, Clock, Package, ArrowRight, Shield, Zap, Heart, MapPin } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../store/useStore';
import { useCartContext } from '../contexts/CartContext';
import { useSession } from '../hooks/useSession';
import { formatINR } from '../utils/currency';
import type { Product } from '../types';

const CATEGORIES = [
  { name: 'Fruits & Vegetables', emoji: '🥦', slug: 'Fruits & Vegetables', color: 'from-green-50 to-emerald-100', border: 'hover:border-emerald-400' },
  { name: 'Dairy & Eggs',        emoji: '🥛', slug: 'Dairy & Eggs',        color: 'from-blue-50 to-sky-100',     border: 'hover:border-sky-400' },
  { name: 'Staples & Grains',    emoji: '🌾', slug: 'Staples & Grains',    color: 'from-amber-50 to-yellow-100', border: 'hover:border-yellow-400' },
  { name: 'Snacks & Beverages',  emoji: '🍿', slug: 'Snacks & Beverages',  color: 'from-orange-50 to-red-100',   border: 'hover:border-orange-400' },
  { name: 'Household & Cleaning',emoji: '🧹', slug: 'Household & Cleaning',color: 'from-purple-50 to-violet-100',border: 'hover:border-violet-400' },
  { name: 'Personal Care',       emoji: '🧴', slug: 'Personal Care',       color: 'from-pink-50 to-rose-100',    border: 'hover:border-rose-400' },
  { name: 'Bakery & Sweets',     emoji: '🍞', slug: 'Bakery & Sweets',     color: 'from-yellow-50 to-amber-100', border: 'hover:border-amber-400' },
  { name: 'Spices & Condiments', emoji: '🌶️', slug: 'Spices & Condiments', color: 'from-red-50 to-orange-100',   border: 'hover:border-red-400' },
];

export default function HomePage() {
  const [state] = useStore();
  const { addItem } = useCartContext();
  const { session } = useSession();

  const featuredStores = state.stores.filter(s => s.approvalStatus === 'Approved' && s.isOpen).slice(0, 4);
  const bestSellers = state.products.filter(p => p.isAvailable).slice(0, 8);

  const handleAddToCart = (product: Product) => {
    if (!session) return;
    addItem(product);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden text-white"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%)' }}
      >
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #10B981, transparent)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #10B981, transparent)', transform: 'translate(-30%, 30%)' }} />

        <div className="relative max-w-5xl mx-auto px-4 py-10 md:py-16 text-center">
          {/* Trust pill */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-fresh-green animate-pulse" />
            <span className="text-gray-200">Serving 500+ neighbourhoods across India</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 tracking-tight">
            Your Local Kirana.{' '}
            <br className="hidden sm:block" />
            <span className="text-fresh-green">Now Just a Click Away.</span>
          </h1>

          <p className="text-gray-300 text-base md:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
            Get everyday essentials from trusted neighbourhood stores,
            delivered to your doorstep in <strong className="text-white">45–60 minutes</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-7">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 bg-fresh-green text-white px-7 py-3 rounded-2xl font-bold text-base shadow-lg hover:bg-emerald-500 hover:shadow-emerald-500/30 hover:shadow-xl transition-all"
            >
              <ShoppingBag size={18} /> Shop Now
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/30 px-7 py-3 rounded-2xl font-bold text-base backdrop-blur-sm hover:bg-white/20 transition-all"
            >
              Become a Partner <ArrowRight size={16} />
            </Link>
          </div>

          {/* Quick trust stats */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
            {[
              { icon: '🏪', text: '50+ Kirana Stores' },
              { icon: '⚡', text: '45-min Delivery' },
              { icon: '🔒', text: 'Safe & Secure' },
              { icon: '🇮🇳', text: 'Made for India' },
            ].map(({ icon, text }) => (
              <span key={text} className="flex items-center gap-1.5">
                <span>{icon}</span>{text}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-10 fill-bg">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* ── Delivery promise strip ───────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100 py-5 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { icon: <Zap size={18} className="text-fresh-green" />, title: '45-min Delivery', sub: 'Express to your door' },
            { icon: <Shield size={18} className="text-blue-500" />,  title: 'Quality Assured', sub: 'Fresh from local stores' },
            { icon: <MapPin size={18} className="text-orange-500" />, title: 'Hyperlocal', sub: 'Your own neighbourhood' },
            { icon: <Heart size={18} className="text-rose-500" />,   title: 'Support Kiranas', sub: 'Help local businesses' },
          ].map(({ icon, title, sub }) => (
            <div key={title} className="flex flex-col items-center gap-1 py-2">
              <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center mb-1">{icon}</div>
              <p className="text-sm font-semibold text-text">{title}</p>
              <p className="text-xs text-muted">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-bg-alt">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-fresh-green uppercase">Simple Process</span>
            <h2 className="text-3xl font-extrabold text-text mt-2">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* connector line on desktop */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gray-200" />
            {[
              { Icon: ShoppingBag, step: '01', title: 'Browse Local Stores', desc: 'Find your neighbourhood kirana and explore 500+ products at real prices.' },
              { Icon: Package,     step: '02', title: 'Place Your Order',    desc: 'Add to cart, enter your address, and pay with COD or online in seconds.' },
              { Icon: Truck,       step: '03', title: 'Doorstep Delivery',   desc: 'Your order is packed and delivered by a local partner in 45 minutes.' },
            ].map(({ Icon, step, title, desc }) => (
              <div key={step} className="relative bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all text-center">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center shadow">
                  {step}
                </div>
                <div className="w-14 h-14 bg-fresh-green/10 rounded-2xl flex items-center justify-center mx-auto mt-2 mb-4">
                  <Icon size={26} className="text-fresh-green" />
                </div>
                <h3 className="font-bold text-text mb-2">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold tracking-widest text-fresh-green uppercase">Shop by Category</span>
              <h2 className="text-3xl font-extrabold text-text mt-1">Popular Categories</h2>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-fresh-green flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.slug}
                to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className={`bg-gradient-to-br ${cat.color} rounded-2xl border-2 border-transparent ${cat.border} p-5 text-center hover:shadow-md hover:-translate-y-1 transition-all group cursor-pointer`}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.emoji}</div>
                <p className="text-sm font-semibold text-text group-hover:text-navy transition-colors leading-tight">
                  {cat.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Stores ───────────────────────────────────────────────── */}
      {featuredStores.length > 0 && (
        <section className="py-14 px-4 bg-bg-alt">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold tracking-widest text-fresh-green uppercase">Near You</span>
                <h2 className="text-3xl font-extrabold text-text mt-1">Featured Kirana Stores</h2>
              </div>
              <Link to="/shop" className="text-sm font-semibold text-fresh-green flex items-center gap-1 hover:gap-2 transition-all">
                All Stores <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredStores.map(store => (
                <div key={store.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
                  {/* Store image */}
                  <div className="relative h-36 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                    {store.imageUrl ? (
                      <img src={store.imageUrl} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-5xl">🏪</div>
                    )}
                    {/* Open badge */}
                    <div className="absolute top-2 right-2 bg-fresh-green text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      Open
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-text truncate">{store.name}</h3>
                    <p className="text-xs text-muted mt-0.5 flex items-center gap-1">
                      <MapPin size={10} />{store.locality}
                    </p>
                    <div className="flex items-center gap-3 mt-2.5 text-xs text-muted">
                      <span className="flex items-center gap-1 font-medium text-amber-600">
                        <Star size={11} className="fill-amber-400 text-amber-400" />{store.rating}
                      </span>
                      <span className="flex items-center gap-1"><Clock size={11} />{store.deliveryTimeMin} min</span>
                      <span className="flex items-center gap-1"><Package size={11} />{formatINR(store.minimumOrder)}</span>
                    </div>
                    <Link
                      to="/shop"
                      className="block mt-3 text-center bg-navy text-white text-xs py-2 rounded-xl font-semibold hover:bg-fresh-green transition-colors"
                    >
                      Order Now →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Best Sellers ─────────────────────────────────────────────────── */}
      {bestSellers.length > 0 && (
        <section className="py-14 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold tracking-widest text-fresh-green uppercase">Most Ordered</span>
                <h2 className="text-3xl font-extrabold text-text mt-1">Best-Selling Products</h2>
              </div>
              <Link to="/shop" className="text-sm font-semibold text-fresh-green flex items-center gap-1 hover:gap-2 transition-all">
                View All <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {bestSellers.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={session?.role === 'customer' ? handleAddToCart : () => {}}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Why Choose Us ────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-bg-alt">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-fresh-green uppercase">Our Advantage</span>
            <h2 className="text-3xl font-extrabold text-text mt-2">Why Choose Mohalla Express?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Zap size={22} className="text-yellow-500" />,   bg: 'bg-yellow-50', title: 'Asset-Light Model',  desc: 'No dark stores. No warehouses. We power existing kirana infrastructure.' },
              { icon: <Heart size={22} className="text-rose-500" />,   bg: 'bg-rose-50',   title: 'Local Trust',        desc: 'Same shopkeeper you know, now with the convenience of online delivery.' },
              { icon: <Truck size={22} className="text-blue-500" />,   bg: 'bg-blue-50',   title: '45-min Delivery',    desc: 'Your kirana is around the corner — so your order arrives fast.' },
              { icon: <Shield size={22} className="text-fresh-green" />,bg: 'bg-green-50', title: 'Support Kiranas',    desc: 'Every order helps a local family business thrive in the digital age.' },
            ].map(({ icon, bg, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all">
                <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-4`}>{icon}</div>
                <h3 className="font-bold text-text mb-2">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-fresh-green uppercase">Customer Love</span>
            <h2 className="text-3xl font-extrabold text-text mt-2">What People Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Priya Sharma', loc: 'Delhi', stars: 5, text: 'Finally! My local Gupta store now delivers at home. The app is super easy to use and delivery is always on time.' },
              { name: 'Raj Malhotra', loc: 'Delhi', stars: 5, text: 'Fresh produce at kirana prices, not supermarket prices. And I am supporting my local store. Win-win!' },
              { name: 'Meena Pillai', loc: 'Bengaluru', stars: 4, text: 'The South Indian spices from Iyer store are authentic. Delivery is fast and packaging is clean.' },
            ].map(({ name, loc, stars, text }) => (
              <div key={name} className="bg-bg-alt rounded-2xl p-6 border border-gray-100">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted leading-relaxed mb-4">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-navy text-white text-sm font-bold flex items-center justify-center">
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text">{name}</p>
                    <p className="text-xs text-muted flex items-center gap-0.5"><MapPin size={10} />{loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partner CTA ──────────────────────────────────────────────────── */}
      <section className="py-14 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #064E3B 0%, #10B981 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-2xl mx-auto text-center text-white">
          <div className="text-5xl mb-6">🏪</div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Own a Kirana Store?</h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Join Mohalla Express and reach hundreds of customers in your locality.
            No setup cost, no inventory change — just grow your business digitally.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 bg-white text-fresh-green px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg"
            >
              Become a Partner Today <ArrowRight size={18} />
            </Link>
            <Link
              to="/business-model"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-colors"
            >
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
