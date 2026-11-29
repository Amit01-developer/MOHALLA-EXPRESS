import { useState } from 'react';
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { useSession } from '../../hooks/useSession';
import { formatINR } from '../../utils/currency';
import type { Product } from '../../types';

const CATEGORIES = [
  'Fruits & Vegetables', 'Dairy & Eggs', 'Staples & Grains', 'Snacks & Beverages',
  'Household & Cleaning', 'Personal Care', 'Bakery & Sweets', 'Spices & Condiments',
  'Frozen Foods', 'Baby & Kids',
];

interface FormData {
  name: string;
  description: string;
  category: string;
  price: string;
  unit: string;
  stockQuantity: string;
  isAvailable: boolean;
  imageUrl: string;
}

const emptyForm: FormData = {
  name: '', description: '', category: CATEGORIES[0], price: '', unit: '',
  stockQuantity: '', isAvailable: true, imageUrl: '',
};

export default function KiranaProductsPage() {
  const [state, updateState] = useStore();
  const { session } = useSession();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const store = state.stores.find(s => s.ownerId === session?.userId);
  const products = store ? state.products.filter(p => p.storeId === store.id) : [];

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (Number(form.price) <= 0) e.price = 'Price must be greater than 0.';
    if (Number(form.stockQuantity) < 0) e.stockQuantity = 'Stock cannot be negative.';
    if (!form.unit.trim()) e.unit = 'Unit is required.';
    return e;
  };

  const openAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setFormErrors({});
    setShowForm(true);
  };

  const openEdit = (p: Product) => {
    setForm({
      name: p.name, description: p.description, category: p.category,
      price: String(p.price), unit: p.unit, stockQuantity: String(p.stockQuantity),
      isAvailable: p.isAvailable, imageUrl: p.imageUrl ?? '',
    });
    setEditId(p.id);
    setFormErrors({});
    setShowForm(true);
  };

  const handleSave = () => {
    const errs = validate();
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (editId) {
      updateState(prev => ({
        ...prev,
        products: prev.products.map(p =>
          p.id === editId
            ? {
                ...p,
                name: form.name, description: form.description, category: form.category,
                price: Number(form.price), unit: form.unit, stockQuantity: Number(form.stockQuantity),
                isAvailable: form.isAvailable, imageUrl: form.imageUrl || undefined,
              }
            : p
        ),
      }));
    } else {
      const newProduct: Product = {
        id: `prod_${Date.now()}`,
        storeId: store!.id,
        name: form.name, description: form.description, category: form.category,
        price: Number(form.price), unit: form.unit, stockQuantity: Number(form.stockQuantity),
        isAvailable: form.isAvailable, imageUrl: form.imageUrl || undefined,
      };
      updateState(prev => ({ ...prev, products: [...prev.products, newProduct] }));
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    updateState(prev => ({ ...prev, products: prev.products.filter(p => p.id !== id) }));
    setConfirmDelete(null);
  };

  const toggleAvailability = (p: Product) => {
    updateState(prev => ({
      ...prev,
      products: prev.products.map(pr =>
        pr.id === p.id ? { ...pr, isAvailable: !pr.isAvailable } : pr
      ),
    }));
  };

  if (!store) {
    return (
      <div className="min-h-screen bg-bg"><Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <h2 className="text-xl font-bold">No store found.</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-text">Products</h1>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-fresh-green text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-500 transition-colors"
          >
            <Plus size={15} /> Add Product
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-bg-alt border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-muted">Product</th>
                <th className="text-left px-4 py-3 font-semibold text-muted hidden sm:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-muted">Price</th>
                <th className="text-left px-4 py-3 font-semibold text-muted hidden md:table-cell">Stock</th>
                <th className="text-left px-4 py-3 font-semibold text-muted">Available</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-bg-alt/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                        {p.imageUrl ? (
                          <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="w-full h-full flex items-center justify-center text-xs">🛒</span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-text">{p.name}</p>
                        <p className="text-xs text-muted">{p.unit}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted hidden sm:table-cell">{p.category}</td>
                  <td className="px-4 py-3 font-semibold text-navy">{formatINR(p.price)}</td>
                  <td className="px-4 py-3 text-muted hidden md:table-cell">{p.stockQuantity}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleAvailability(p)}>
                      {p.isAvailable
                        ? <ToggleRight size={22} className="text-fresh-green" />
                        : <ToggleLeft size={22} className="text-gray-300" />
                      }
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-1 text-muted hover:text-text"><Edit2 size={15} /></button>
                      <button onClick={() => setConfirmDelete(p.id)} className="p-1 text-muted hover:text-red-500"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p className="text-center text-muted py-10 text-sm">No products yet. Add your first product.</p>
          )}
        </div>
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 px-4 py-10 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <h3 className="font-bold text-text mb-4">{editId ? 'Edit Product' : 'Add Product'}</h3>
            <div className="space-y-3">
              {[
                { label: 'Name *', key: 'name', type: 'text', placeholder: 'Toor Dal' },
                { label: 'Description', key: 'description', type: 'text', placeholder: 'Brief description...' },
                { label: 'Price (₹) *', key: 'price', type: 'number', placeholder: '120' },
                { label: 'Unit *', key: 'unit', type: 'text', placeholder: '1kg' },
                { label: 'Stock Qty *', key: 'stockQuantity', type: 'number', placeholder: '50' },
                { label: 'Image URL', key: 'imageUrl', type: 'text', placeholder: 'https://...' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-text mb-1">{label}</label>
                  <input
                    type={type}
                    value={(form as unknown as Record<string, unknown>)[key] as string}
                    onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green"
                  />
                  {formErrors[key] && <p className="text-red-500 text-xs mt-0.5">{formErrors[key]}</p>}
                </div>
              ))}

              <div>
                <label className="block text-xs font-medium text-text mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green bg-white"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={e => setForm(prev => ({ ...prev, isAvailable: e.target.checked }))}
                  className="accent-fresh-green"
                />
                <span className="text-sm font-medium text-text">Available for sale</span>
              </label>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                onClick={handleSave}
                className="flex-1 bg-fresh-green text-white py-2 rounded-lg text-sm font-semibold hover:bg-emerald-500 transition-colors"
              >
                {editId ? 'Save Changes' : 'Add Product'}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 border border-gray-200 text-text py-2 rounded-lg text-sm font-semibold hover:bg-bg-alt transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <h3 className="font-bold text-text mb-2">Delete Product?</h3>
            <p className="text-sm text-muted mb-4">This action cannot be undone.</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 border border-gray-200 text-text py-2 rounded-lg text-sm font-semibold hover:bg-bg-alt transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
