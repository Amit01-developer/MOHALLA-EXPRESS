import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatINR } from '../utils/currency';

const plans = [
  {
    tier: 'Basic',
    price: 999,
    features: [
      'Up to 100 products',
      'Basic order management',
      'Email support',
      'Standard delivery listing',
    ],
    highlight: false,
  },
  {
    tier: 'Standard',
    price: 1999,
    features: [
      'Up to 500 products',
      'Analytics dashboard',
      'Priority support',
      'Featured store listing',
      'Coupon creation',
    ],
    highlight: true,
  },
  {
    tier: 'Premium',
    price: 3499,
    features: [
      'Unlimited products',
      'Advanced analytics',
      'Dedicated account manager',
      'Top placement in search',
      'Custom promotions',
      'API access',
    ],
    highlight: false,
  },
];

export default function BusinessModelPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-navy mb-2">Business Model</h1>
        <p className="text-muted mb-10">How Mohalla Express creates sustainable value for all stakeholders.</p>

        {/* Revenue Streams */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-text mb-6">Revenue Streams</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                num: '01',
                title: 'SaaS Subscription',
                desc: 'Monthly subscription plans for kirana partners. Plans from ₹999 to ₹3,499/month based on features and product volume.',
              },
              {
                num: '02',
                title: 'Commission per Order',
                desc: '2–5% commission on each order processed through the platform. Charged to the store, not the customer.',
              },
              {
                num: '03',
                title: 'Delivery Fee Sharing',
                desc: 'Platform retains 15% of the delivery fee collected from customers. Remaining 85% goes to the delivery partner.',
              },
              {
                num: '04',
                title: 'Featured Listings',
                desc: 'Stores can pay to appear at the top of search results and category pages. CPM-based pricing.',
              },
            ].map(r => (
              <div key={r.num} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <div className="text-3xl font-extrabold text-fresh-green/30 mb-2">{r.num}</div>
                <h3 className="font-bold text-text mb-1">{r.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subscription Plans */}
        <section>
          <h2 className="text-xl font-bold text-text mb-6">Subscription Plan Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plans.map(plan => (
              <div
                key={plan.tier}
                className={`rounded-2xl border p-6 shadow-sm flex flex-col ${
                  plan.highlight
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white text-text border-gray-100'
                }`}
              >
                {plan.highlight && (
                  <div className="text-xs font-bold text-fresh-green bg-fresh-green/10 rounded-full px-3 py-1 mb-3 self-start">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-xl font-extrabold mb-1 ${plan.highlight ? 'text-white' : 'text-navy'}`}>
                  {plan.tier}
                </h3>
                <div className={`text-3xl font-extrabold mb-1 ${plan.highlight ? 'text-fresh-green' : 'text-navy'}`}>
                  {formatINR(plan.price)}
                  <span className={`text-sm font-normal ${plan.highlight ? 'text-gray-300' : 'text-muted'}`}>/month</span>
                </div>
                <ul className={`mt-4 space-y-2 flex-1 text-sm ${plan.highlight ? 'text-gray-300' : 'text-muted'}`}>
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="text-fresh-green mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
