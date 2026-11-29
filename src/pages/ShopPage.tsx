import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../store/useStore';
import { useCartContext } from '../contexts/CartContext';
import { useSession } from '../hooks/useSession';
import type { Product } from '../types';

const CATEGORIES = [
  'Fruits & Vegetables',
  'Dairy & Eggs',
  'Staples & Grains',
  'Snacks & Beverages',
  'Household & Cleaning',
  'Personal Care',
  'Bakery & Sweets',
  'Spices & Condiments',
  'Frozen Foods',
  'Baby & Kids',
];

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name';

export default function ShopPage() {
  const [state] = useStore();
  const { addItem } = useCartContext();
  const { session } = useSession();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCategory = searchParams.get('category') ?? '';
  const urlSearch = searchParams.get('search') ?? '';

  const [category, setCategory] = useState(urlCategory);
  const [search, setSearch] = useState(urlSearch);
  const [sort, setSort] = useState<SortOption>('default');
  const [maxPrice, setMaxPrice] = useState(1000);

  const filtered = useMemo(() => {
    let list = [...state.products];
    if (category) list = list.filter(p => p.category === category);
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    list = list.filter(p => p.price <= maxPrice);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [state.products, category, search, sort, maxPrice]);

  const handleAddToCart = (product: Product) => {
    if (session?.role === 'customer') addItem(product);
  };

  const handleCategoryClick = (cat: string) => {
    const next = category === cat ? '' : cat;
    setCategory(next);
    setSearchParams(next ? { category: next } : {});
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden md:block w-56 shrink-0">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sticky top-20">
              <h3 className="font-bold text-sm text-text mb-3 flex items-center gap-2">
                <SlidersHorizontal size={15} /> Filters
              </h3>

              <div className="mb-4">
                <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-2">Category</h4>
                <ul className="space-y-1">
                  <li>
                    <button
                      onClick={() => handleCategoryClick('')}
                      className={`w-full text-left text-sm px-2 py-1 rounded-lg transition-colors ${category === '' ? 'bg-fresh-green text-white font-semibold' : 'text-text hover:bg-bg-alt'}`}
                    >
                      All
                    </button>
                  </li>
                  {CATEGORIES.map(cat => (
                    <li key={cat}>
                      <button
                        onClick={() => handleCategoryClick(cat)}
                        className={`w-full text-left text-sm px-2 py-1 rounded-lg transition-colors ${category === cat ? 'bg-fresh-green text-white font-semibold' : 'text-text hover:bg-bg-alt'}`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-2">
                  Max Price: ₹{maxPrice}
                </h4>
                <input
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-fresh-green"
                />
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-fresh-green"
              />
              <select
                value={sort}
                onChange={e => setSort(e.target.value as SortOption)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-fresh-green bg-white"
              >
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>

            {category && (
              <div className="mb-4 flex items-center gap-2">
                <span className="text-sm text-muted">Category:</span>
                <span className="inline-flex items-center gap-1 bg-fresh-green text-white text-xs px-3 py-1 rounded-full font-medium">
                  {category}
                  <button onClick={() => handleCategoryClick(category)} className="ml-1 hover:opacity-70">×</button>
                </span>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-text mb-1">No products found</h3>
                <p className="text-muted text-sm">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted mb-4">{filtered.length} products</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filtered.map(p => (
                    <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
