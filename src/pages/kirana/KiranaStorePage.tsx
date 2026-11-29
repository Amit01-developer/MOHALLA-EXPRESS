import React, { useState } from 'react';
import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { useSession } from '../../hooks/useSession';
import { formatDate } from '../../utils/date';

export default function KiranaStorePage() {
  const [state, updateState] = useStore();
  const { session } = useSession();
  const [saved, setSaved] = useState(false);

  const store = state.stores.find(s => s.ownerId === session?.userId);

  const [form, setForm] = useState({
    name: store?.name ?? '',
    description: store?.description ?? '',
    address: store?.address ?? '',
    phone: store?.phone ?? '',
    locality: store?.locality ?? '',
    isOpen: store?.isOpen ?? false,
  });

  if (!store) {
    return (
      <div className="min-h-screen bg-bg"><Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <h2 className="text-xl font-bold">No store found.</h2>
        </div>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateState(prev => ({
      ...prev,
      stores: prev.stores.map(s =>
        s.id === store.id ? { ...s, ...form } : s
      ),
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-text mb-6">Store Settings</h1>

        {/* Subscription */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-5">
          <h2 className="font-semibold text-text mb-3">Subscription</h2>
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-muted">Plan</p>
              <p className="font-bold text-navy text-base">{store.subscriptionPlan}</p>
            </div>
            <div>
              <p className="text-muted">Renewal Date</p>
              <p className="font-semibold text-text">{formatDate(store.subscriptionRenewal)}</p>
            </div>
            <div>
              <p className="text-muted">Status</p>
              <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                store.approvalStatus === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {store.approvalStatus}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
          {[
            { label: 'Store Name', key: 'name', type: 'text' },
            { label: 'Phone', key: 'phone', type: 'tel' },
            { label: 'Locality', key: 'locality', type: 'text' },
            { label: 'Address', key: 'address', type: 'text' },
          ].map(({ label, key, type }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-text mb-1">{label}</label>
              <input
                type={type}
                value={(form as Record<string, string | boolean>)[key] as string}
                onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-text mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-bg-alt rounded-lg">
            <div>
              <p className="font-medium text-text text-sm">Store Status</p>
              <p className="text-xs text-muted">{form.isOpen ? 'Currently accepting orders' : 'Not accepting orders'}</p>
            </div>
            <button
              type="button"
              onClick={() => setForm(prev => ({ ...prev, isOpen: !prev.isOpen }))}
              className={`w-12 h-6 rounded-full transition-colors ${form.isOpen ? 'bg-fresh-green' : 'bg-gray-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mx-0.5 ${form.isOpen ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-navy text-white py-2.5 rounded-lg font-semibold hover:bg-navy/90 transition-colors"
          >
            {saved ? '✓ Saved!' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
