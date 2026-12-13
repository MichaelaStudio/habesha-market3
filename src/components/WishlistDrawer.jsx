import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { ETB_TO_USD } from '../data/products.js';

export default function WishlistDrawer({ open, onClose, wishlist, onRemove, onAddToCart, darkMode, currency }) {
  const dark = darkMode;
  function fmt(etb) {
    return currency === 'ETB' ? `ETB ${etb.toLocaleString()}` : `$${(etb * ETB_TO_USD).toFixed(2)}`;
  }
  return (
    <>
      {open && <div className="drawer-overlay" onClick={onClose} />}
      <div className={`fixed top-0 right-0 h-full z-[150] w-full max-w-md flex flex-col shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'} ${dark ? 'bg-coffee-800' : 'bg-white'}`}
        style={{ borderLeft: '1px solid #E0B44C30' }}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E0B44C30' }}>
          <div className="flex items-center gap-2">
            <Heart size={20} style={{ color: '#E0B44C' }} fill="#E0B44C" />
            <h2 className={`font-black text-lg ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
              Wishlist <span className="ml-1 text-sm font-normal" style={{ color: '#E0B44C' }}>({wishlist.length})</span>
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gold-500/10 transition-colors">
            <X size={20} style={{ color: dark ? '#D4B896' : '#8B5E3C' }} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {wishlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
              <Heart size={56} style={{ color: '#4D2C1B' }} />
              <p className={`text-base font-semibold ${dark ? 'text-coffee-400' : 'text-coffee-500'}`}>No saved items</p>
              <p className="text-sm text-center" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                Click the heart on any product to save it here.
              </p>
              <button onClick={onClose} className="btn-gold mt-2">Browse Products</button>
            </div>
          ) : (
            wishlist.map(item => (
              <div key={item.id} className={`flex gap-3 p-3 rounded-2xl ${dark ? 'bg-coffee-700' : 'bg-coffee-50'}`}>
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-coffee-800">
                  <img src={item.image} alt={item.name}
                    className={`w-full h-full object-cover ${item.category === 'Cloth' ? 'object-top' : 'object-center'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold line-clamp-2 ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{item.name}</p>
                  <p className="text-xs mt-0.5 font-bold gold-text">{fmt(item.price)}</p>
                  <button onClick={() => onAddToCart(item)}
                    className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                    style={{ background: 'linear-gradient(135deg,#E0B44C,#C99A30)', color: '#1A0F0A' }}>
                    <ShoppingBag size={12} /> Add to Bag
                  </button>
                </div>
                <button onClick={() => onRemove(item.id)}
                  className="shrink-0 p-1.5 rounded-xl hover:bg-red-500/10 transition-colors self-start"
                  style={{ color: '#ef4444' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
