import { useState, useEffect } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import CategoryIcon from '../components/CategoryIcon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import TibebDivider from '../components/TibebDivider.jsx';
import { PRODUCTS, CATEGORIES } from '../data/products.js';

const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'name',       label: 'Name A–Z' },
];

export default function ProductsPage({
  darkMode, currency, initialCategory, searchQuery,
  onQuickView, onAddToCart, onToggleWish, wishlist,
}) {
  const dark = darkMode;
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'All');
  const [sort, setSort] = useState('default');

  // Sync when parent navigates to a specific category
  useEffect(() => {
    if (initialCategory) setActiveCategory(initialCategory);
  }, [initialCategory]);

  // filter
  let filtered = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.story.toLowerCase().includes(q)
    );
  }

  // sort
  filtered = [...filtered].sort((a, b) => {
    if (sort === 'price-asc')  return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating')     return b.rating - a.rating;
    if (sort === 'name')       return a.name.localeCompare(b.name);
    return 0;
  });

  const catBg   = dark ? 'bg-coffee-700'   : 'bg-white';
  const pageBg  = dark ? 'bg-coffee-900'   : 'bg-coffee-50';
  const textPri = dark ? 'text-coffee-50'  : 'text-coffee-900';
  const textSec = dark ? 'text-coffee-300' : 'text-coffee-500';

  return (
    <div className={`min-h-screen ${pageBg}`}>
      {/* Header banner */}
      <div className="relative py-14 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg,#140B07,#26160E)' }}>
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(/product-photo/photo_2026-12-09_22-54-32.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-[1400px] mx-auto">
          <h1 className="font-black text-4xl sm:text-5xl mb-3">
            <span className="text-white">Ethiopian</span> <span className="gold-text">Collection</span>
          </h1>
          <p style={{ color: '#D4B896' }}>Handwoven clothing, Ethiopian food, and highland coffee</p>
        </div>
      </div>

      <TibebDivider />

      <div className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Controls row */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 flex-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105 ${
                  activeCategory === cat
                    ? 'text-coffee-900 shadow-md'
                    : (dark ? 'bg-coffee-700 text-coffee-300 hover:text-coffee-100' : 'bg-white text-coffee-600 hover:text-coffee-800')
                }`}
                style={activeCategory === cat ? { background: 'linear-gradient(135deg,#E0B44C,#F3D179)' } : {}}
              >
                <CategoryIcon category={cat} size={18} />
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} style={{ color: '#E0B44C' }} />
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className={`px-3 py-2 rounded-xl text-sm border appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500/40 ${
                dark ? 'bg-coffee-700 border-coffee-600 text-coffee-50' : 'bg-white border-coffee-200 text-coffee-800'
              }`}
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Search active indicator */}
        {searchQuery && (
          <div className="mb-6 flex items-center gap-2">
            <Filter size={15} style={{ color: '#E0B44C' }} />
            <span className={`text-sm ${textSec}`}>
              Showing <span className="font-bold" style={{ color: '#E0B44C' }}>{filtered.length}</span> results for "<span className="font-bold">{searchQuery}</span>"
            </span>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-6xl mb-4">🔍</p>
            <p className={`font-bold text-xl mb-2 ${textPri}`}>No products found</p>
            <p className={`text-sm ${textSec}`}>Try a different search or category filter.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                darkMode={dark}
                currency={currency}
                onQuickView={onQuickView}
                onAddToCart={prod => onAddToCart(prod, 1, prod.sizes?.[0])}
                onToggleWish={onToggleWish}
                isWished={wishlist.some(w => w.id === p.id)}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

