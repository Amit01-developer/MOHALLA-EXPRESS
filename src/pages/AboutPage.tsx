import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-navy mb-2">About Mohalla Express</h1>
        <p className="text-muted mb-10">Your Neighbourhood Kirana, Just a Click Away.</p>

        {/* Story */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-8">
          <h2 className="text-xl font-bold text-text mb-4">Our Story</h2>
          <p className="text-muted leading-relaxed mb-4">
            Mohalla Express was born from a simple observation: India's 12 million kirana stores are the backbone of local commerce, yet they were being left behind by the digital revolution. Quick-commerce giants built dark stores at massive capital cost, bypassing the very entrepreneurs who had served their communities for generations.
          </p>
          <p className="text-muted leading-relaxed">
            We set out to change that. By building a platform that plugs directly into existing kirana stores — with zero capital expenditure — we give every local shopkeeper the digital superpowers of a startup, while giving customers the comfort of ordering from someone they already know and trust.
          </p>
        </section>

        {/* Mission */}
        <section className="bg-navy text-white rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed">
            Empower India's neighbourhood kiranas with technology, so every family can access their local store with a click, while keeping the economic value within the community.
          </p>
        </section>

        {/* Team */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-10">
          <h2 className="text-xl font-bold text-text mb-6">Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: 'Amit Sharma', role: 'Co-founder & CEO', desc: 'Ex-Flipkart. 10+ years in e-commerce logistics.' },
              { name: 'Preethi Rajan', role: 'Co-founder & CTO', desc: 'Full-stack engineer. Built platforms at scale.' },
              { name: 'Deepak Nair', role: 'Head of Partnerships', desc: 'Onboarded 500+ kiranas in 6 months.' },
            ].map(m => (
              <div key={m.name} className="text-center">
                <div className="w-16 h-16 rounded-full bg-fresh-green/10 flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-fresh-green">
                  {m.name[0]}
                </div>
                <h3 className="font-bold text-text">{m.name}</h3>
                <p className="text-xs text-fresh-green font-medium">{m.role}</p>
                <p className="text-xs text-muted mt-1">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-8">
          <h2 className="text-xl font-bold text-text mb-6">Mohalla Express vs Quick Commerce</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 pr-4 font-semibold text-muted w-1/3">Feature</th>
                  <th className="text-left py-2 pr-4 font-semibold text-fresh-green">Mohalla Express</th>
                  <th className="text-left py-2 font-semibold text-muted">Quick Commerce (Blinkit/Zepto)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['Delivery network', 'Local kirana stores', 'Dark stores (warehouses)'],
                  ['Community impact', 'Supports local families', 'Corporate-owned operations'],
                  ['Pricing', 'No markup on MRP', 'Surge pricing & service fees'],
                  ['Trust', 'Known neighbourhood shopkeeper', 'Anonymous pickers'],
                  ['Coverage', 'Every locality, tier 2 & 3 cities', 'Select metro areas only'],
                ].map(([feature, us, them]) => (
                  <tr key={feature}>
                    <td className="py-3 pr-4 text-muted font-medium">{feature}</td>
                    <td className="py-3 pr-4 text-text">{us}</td>
                    <td className="py-3 text-muted">{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
