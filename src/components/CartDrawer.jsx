import { X, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { ETB_TO_USD } from '../data/products.js';

const FREE_THRESHOLD = 5000;
const VAT_RATE = 0.15;

export default function CartDrawer({ open, onClose, cart, onUpdateQty, onRemove, darkMode, currency, onCheckout }) {
  const dark = darkMode;
  const subtotalETB = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const vatETB      = subtotalETB * VAT_RATE;
  const totalETB    = subtotalETB + vatETB;
  const freeProgress = Math.min((subtotalETB / FREE_THRESHOLD) * 100, 100);
  const remaining   = Math.max(FREE_THRESHOLD - subtotalETB, 0);

  function fmt(etb) {
    return currency === 'ETB'
      ? `ETB ${Math.round(etb).toLocaleString()}`
      : `$${(etb * ETB_TO_USD).toFixed(2)}`;
  }

  return (
    <>
      {open && <div className="drawer-overlay" onClick={onClose} />}
      <div className={`fixed top-0 right-0 h-full z-[150] w-full max-w-md flex flex-col shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'} ${dark ? 'bg-coffee-800' : 'bg-white'}`}
        style={{ borderLeft: '1px solid #E0B44C30' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E0B44C30' }}>
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} style={{ color: '#E0B44C' }} />
            <h2 className={`font-black text-lg ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
              Shopping Bag
              {cart.length > 0 && (
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#E0B44C', color: '#1A0F0A' }}>
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              )}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gold-500/10 transition-colors">
            <X size={20} style={{ color: dark ? '#D4B896' : '#8B5E3C' }} />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="px-5 py-3" style={{ background: dark ? '#1A0F0A' : '#FBF6EE', borderBottom: '1px solid #E0B44C20' }}>
            <div className="flex items-center gap-2 mb-1.5">
              <Truck size={14} style={{ color: '#E0B44C' }} />
              <span className="text-xs font-medium" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                {freeProgress >= 100 ? 'Free nationwide delivery unlocked!' : `Add ${fmt(remaining)} more for free delivery`}
              </span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: dark ? '#26160E' : '#EDE0CC' }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${freeProgress}%`, background: 'linear-gradient(90deg,#E0B44C,#F3D179)' }} />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
              <ShoppingBag size={56} style={{ color: '#4D2C1B' }} />
              <p className={`text-base font-semibold ${dark ? 'text-coffee-400' : 'text-coffee-500'}`}>Your bag is empty</p>
              <p className="text-sm text-center" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                Discover authentic Ethiopian products and add them here.
              </p>
              <button onClick={onClose} className="btn-gold mt-2">Continue Shopping</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={`${item.id}-${item.selectedSize}`}
                className={`flex gap-3 p-3 rounded-2xl ${dark ? 'bg-coffee-700' : 'bg-coffee-50'}`}>
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-coffee-800">
                  <img src={item.image} alt={item.name}
                    className={`w-full h-full object-cover ${item.category === 'Cloth' ? 'object-top' : 'object-center'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold line-clamp-2 ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{item.name}</p>
                  {item.selectedSize && (
                    <p className="text-xs mt-0.5" style={{ color: '#E0B44C' }}>{item.selectedSize}</p>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button onClick={() => onUpdateQty(item.id, item.selectedSize, item.qty - 1)}
                        className="p-1 rounded-lg transition-colors hover:bg-gold-500/20"
                        style={{ color: dark ? '#E0B44C' : '#8B5E3C' }}>
                        <Minus size={12} />
                      </button>
                      <span className={`text-sm font-bold w-6 text-center ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, item.selectedSize, item.qty + 1)}
                        className="p-1 rounded-lg transition-colors hover:bg-gold-500/20"
                        style={{ color: dark ? '#E0B44C' : '#8B5E3C' }}>
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-bold text-sm gold-text">{fmt(item.price * item.qty)}</span>
                  </div>
                </div>
                <button onClick={() => onRemove(item.id, item.selectedSize)}
                  className="shrink-0 p-1.5 rounded-xl hover:bg-red-500/10 transition-colors self-start mt-1"
                  style={{ color: '#ef4444' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Summary + Checkout */}
        {cart.length > 0 && (
          <div className="px-5 py-4" style={{ borderTop: '1px solid #E0B44C30' }}>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Subtotal</span>
                <span className={dark ? 'text-coffee-50' : 'text-coffee-800'}>{fmt(subtotalETB)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>VAT (15%)</span>
                <span className={dark ? 'text-coffee-50' : 'text-coffee-800'}>{fmt(vatETB)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Delivery</span>
                <span style={{ color: '#E0B44C' }}>{subtotalETB >= FREE_THRESHOLD ? 'FREE' : fmt(200)}</span>
              </div>
              <div className="h-px" style={{ background: '#E0B44C30' }} />
              <div className="flex justify-between font-black text-base">
                <span className={dark ? 'text-coffee-50' : 'text-coffee-900'}>Total</span>
                <span className="gold-text">{fmt(subtotalETB < FREE_THRESHOLD ? totalETB + 200 : totalETB)}</span>
              </div>
            </div>
            <button onClick={onCheckout} className="btn-gold w-full text-base py-3.5">
              <ShoppingBag size={18} /> Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
