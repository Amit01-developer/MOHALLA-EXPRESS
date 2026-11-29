import { Link } from 'react-router-dom';
import { Share2, MessageCircle, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="font-extrabold text-xl">MOHALLA</span>
              <span className="font-extrabold text-xl text-fresh-green">EXPRESS</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your Neighbourhood Kirana, Just a Click Away.
            </p>
            <div className="flex gap-3 mt-4">
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Share2 size={16} />
              </button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <MessageCircle size={16} />
              </button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Globe size={16} />
              </button>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-300">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/business-model" className="text-sm text-gray-400 hover:text-white transition-colors">Business Model</Link></li>
            </ul>
          </div>

          {/* For Customers */}
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-300">For Customers</h4>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-sm text-gray-400 hover:text-white transition-colors">Shop Now</Link></li>
              <li><Link to="/orders" className="text-sm text-gray-400 hover:text-white transition-colors">My Orders</Link></li>
            </ul>
          </div>

          {/* For Partners */}
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-300">For Partners</h4>
            <ul className="space-y-2">
              <li><Link to="/kirana" className="text-sm text-gray-400 hover:text-white transition-colors">Kirana Dashboard</Link></li>
              <li><Link to="/delivery" className="text-sm text-gray-400 hover:text-white transition-colors">Delivery Partners</Link></li>
              <li><Link to="/register" className="text-sm text-gray-400 hover:text-white transition-colors">Become a Partner</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Mohalla Express. All rights reserved. Demo Mode — No real transactions.
          </p>
        </div>
      </div>
    </footer>
  );
}
