import { Package, ArrowRight, Printer } from 'lucide-react';
import TibebDivider from '../components/TibebDivider.jsx';
import { ETB_TO_USD } from '../data/products.js';

export default function OrdersPage({ darkMode, currency, onProductCategory }) {
  const dark = darkMode;
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem('hm_orders') || '[]'); }
  catch { orders = []; }

  function fmt(etb) {
    return currency === 'ETB' ? 'ETB ' + Math.round(etb).toLocaleString() : '$' + (etb * ETB_TO_USD).toFixed(2);
  }

  return (
    <div className={`min-h-screen ${dark ? 'bg-coffee-900' : 'bg-coffee-50'}`}>
      {/* Header */}
      <div className="relative py-14 px-6" style={{ background: 'linear-gradient(135deg,#140B07,#26160E)' }}>
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-[1400px] mx-auto">
          <h1 className="font-black text-4xl mb-2">
            <span className="text-white">My </span><span className="gold-text">Orders</span>
          </h1>
          <p style={{ color: '#D4B896' }}>{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>
      </div>

      <TibebDivider />

      <div className="max-w-[1400px] mx-auto px-6 py-10">
        {orders.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center gap-5">
            <Package size={64} style={{ color: '#4D2C1B' }} />
            <p className={`font-bold text-xl ${dark ? 'text-coffee-200' : 'text-coffee-700'}`}>No orders yet</p>
            <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Your confirmed orders will appear here.</p>
            <button onClick={() => onProductCategory('All')} className="btn-gold mt-2">
              Start Shopping <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className={`rounded-2xl overflow-hidden shadow-md ${dark ? 'bg-coffee-700' : 'bg-white'}`}
                style={{ border: '1px solid #E0B44C30' }}>
                {/* Order header */}
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                  style={{ background: dark ? '#1A0F0A' : '#FBF6EE', borderBottom: '1px solid #E0B44C20' }}>
                  <div>
                    <p className={`font-black text-base ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
                      #{order.id}
                    </p>
                    <p className="text-xs" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{order.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: '#E0B44C20', color: '#E0B44C' }}>
                      {order.status}
                    </span>
                    <span className={`font-black text-base gold-text`}>{fmt(order.totalETB)}</span>
                  </div>
                </div>
                {/* Order items */}
                <div className="px-6 py-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {order.items.map((item, idx) => (
                      <div key={`${item.id}-${item.selectedSize || 'none'}-${idx}`} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-coffee-800">
                          <img src={item.image} alt={item.name}
                            className={`w-full h-full object-cover ${item.category === 'Cloth' ? 'object-top' : 'object-center'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold line-clamp-1 ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{item.name}</p>
                          <p className="text-xs" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                            {item.selectedSize && `${item.selectedSize} • `}Qty: {item.qty} • {fmt(item.price * item.qty)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4 mt-4 pt-4" style={{ borderTop: '1px solid #E0B44C20' }}>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#E0B44C' }}>Delivery</p>
                      <p className={`text-sm ${dark ? 'text-coffee-200' : 'text-coffee-700'}`}>
                        {order.delivery.name} • {order.delivery.city}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#E0B44C' }}>Payment</p>
                      <p className={`text-sm ${dark ? 'text-coffee-200' : 'text-coffee-700'}`}>{order.payment}</p>
                    </div>
                    {order.merchantCode && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#E0B44C' }}>Merchant code</p>
                        <p className={`text-sm font-bold ${dark ? 'text-coffee-200' : 'text-coffee-700'}`}>{order.merchantCode}</p>
                      </div>
                    )}
                    <button onClick={() => window.print()} className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                      style={{ background: dark ? '#26160E' : '#F7F1E8', color: '#E0B44C', border: '1px solid #E0B44C40' }}>
                      <Printer size={14} /> Print
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
