import { useState } from 'react';
import { X, CheckCircle, Printer, Package, Copy, QrCode } from 'lucide-react';
import { ETB_TO_USD, ETHIOPIAN_CITIES } from '../data/products.js';

const VAT = 0.15;
const FREE_THRESHOLD = 5000;
const MERCHANT_CODE = 'HM-2026';
const PAYMENT_METHODS = [
  { id: 'cbe',      label: 'CBE Mobile Banking', icon: '🏦', logo: '/payment-logos/cbe.png' },
  { id: 'telebirr', label: 'Telebirr', icon: '📱', logo: '/payment-logos/telebirr.png' },
  { id: 'chapa',    label: 'Chapa', icon: '💳', logo: '/payment-logos/chapa.png' },
  { id: 'paypal',   label: 'PayPal', icon: '🌐', logo: '/payment-logos/paypal.png' },
  { id: 'visa',     label: 'Visa / Mastercard', icon: '💳' },
  { id: 'cod',      label: 'Cash on Delivery', icon: '💵' },
];

function genOrderId() {
  return 'HM-2026-' + Math.floor(1000 + Math.random() * 9000);
}

export default function CheckoutModal({ open, onClose, cart, user, darkMode, currency, onOrderComplete }) {
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState({
    name:    user?.name    || '',
    phone:   user?.phone   || '',
    city:    user?.city    || 'Addis Ababa',
    subcity: '',
  });
  const [payment, setPayment] = useState('telebirr');
  const [errors,  setErrors]  = useState({});
  const [orderId, setOrderId] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);
  const dark = darkMode;

  const subtotalETB = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const vatETB      = subtotalETB * VAT;
  const deliveryETB = subtotalETB >= FREE_THRESHOLD ? 0 : 200;
  const totalETB    = subtotalETB + vatETB + deliveryETB;

  function fmt(etb) {
    return currency === 'ETB'
      ? 'ETB ' + Math.round(etb).toLocaleString()
      : '$' + (etb * ETB_TO_USD).toFixed(2);
  }

  function validateDelivery() {
    const e = {};
    if (!delivery.name.trim())  e.name  = 'Full name required';
    if (!/^[+0-9\s()-]{9,20}$/.test(delivery.phone.trim())) e.phone = 'Enter a valid phone number';
    if (!delivery.subcity.trim()) e.subcity = 'Sub-city / Kebele / Landmark required';
    return e;
  }

  function handleStep1() {
    const e = validateDelivery();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStep(2);
  }

  function handleStep2() { setStep(3); placeOrder(); }

  function placeOrder() {
    const id = genOrderId();
    setOrderId(id);
    const order = {
      id,
      date: new Date().toLocaleString('en-ET'),
      items: cart,
      delivery,
      payment,
      merchantCode: MERCHANT_CODE,
      subtotalETB,
      vatETB,
      deliveryETB,
      totalETB,
      status: 'Test order - payment not processed',
    };
    setCompletedOrder(order);
    try {
      const orders = JSON.parse(localStorage.getItem('hm_orders') || '[]');
      orders.unshift(order);
      localStorage.setItem('hm_orders', JSON.stringify(orders));
    } catch {}
    onOrderComplete(order);
  }

  if (!open) return null;

  const receiptItems = completedOrder?.items || cart;
  const receiptTotal = completedOrder?.totalETB ?? totalETB;
  const activePayment = PAYMENT_METHODS.find(pm => pm.id === (completedOrder?.payment || payment));
  const paymentReference = `${MERCHANT_CODE}-${(completedOrder?.id || orderId) || 'PENDING'}`;
  const qrAmount = Math.round(completedOrder?.totalETB ?? totalETB);
  const qrPayload = `HABESHAMARKET|METHOD:${activePayment?.id || payment}|MERCHANT:${MERCHANT_CODE}|REFERENCE:${paymentReference}|AMOUNT:${qrAmount}|CURRENCY:ETB`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(qrPayload)}`;

  async function copyMerchantCode() {
    try {
      await navigator.clipboard.writeText(MERCHANT_CODE);
    } catch {
      const input = document.createElement('textarea');
      input.value = MERCHANT_CODE;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
  }

  const inp = `w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-gold-500/40 ${
    dark ? 'bg-coffee-700 border-coffee-600 text-coffee-50 placeholder-coffee-400' : 'bg-white border-coffee-300 text-coffee-900 placeholder-coffee-400'
  }`;

  const stepLabels = ['Delivery', 'Payment', 'Receipt'];

  return (
    <div className="drawer-overlay flex items-center justify-center p-4 z-[160]">
      <div className={`relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-bounce-in ${dark ? 'bg-coffee-800' : 'bg-white'}`}
        style={{ border: '1px solid #E0B44C40', maxHeight: '90vh', overflowY: 'auto' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #E0B44C30' }}>
          <div>
            <h2 className={`font-black text-lg ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>Checkout</h2>
            <p className="text-xs" style={{ color: '#E0B44C' }}>Step {step} of 3 - {stepLabels[step - 1]}</p>
          </div>
          {step < 3 && (
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-gold-500/10 transition-colors">
              <X size={20} style={{ color: dark ? '#D4B896' : '#8B5E3C' }} />
            </button>
          )}
        </div>

        {/* Step indicators */}
        <div className="flex gap-0 px-6 pt-4 pb-2">
          {stepLabels.map((l, i) => (
            <div key={l} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'text-coffee-900' : (dark ? 'bg-coffee-600 text-coffee-400' : 'bg-coffee-200 text-coffee-400')
              }`} style={step === i + 1 ? { background: 'linear-gradient(135deg,#E0B44C,#F3D179)' } : {}}>
                {step > i + 1 ? <CheckCircle size={16} /> : i + 1}
              </div>
              <span className={`text-[10px] font-medium ${step === i + 1 ? 'text-gold-500' : (dark ? 'text-coffee-500' : 'text-coffee-400')}`}>{l}</span>
            </div>
          ))}
        </div>

        <div className="px-6 py-5">
          {/* STEP 1: Delivery */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>Full Name</label>
                <input value={delivery.name} onChange={e => { setDelivery(d => ({ ...d, name: e.target.value })); setErrors(x => ({ ...x, name: '' })); }}
                  className={inp} placeholder="Yohannes Tesfaye" />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>Phone</label>
                <input value={delivery.phone} onChange={e => { setDelivery(d => ({ ...d, phone: e.target.value })); setErrors(x => ({ ...x, phone: '' })); }}
                  className={inp} placeholder="+251 911 234 567" />
                {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>City</label>
                <select value={delivery.city} onChange={e => setDelivery(d => ({ ...d, city: e.target.value }))} className={`${inp} appearance-none`}>
                  {ETHIOPIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>Sub-city / Kebele / Landmark</label>
                <input value={delivery.subcity} onChange={e => { setDelivery(d => ({ ...d, subcity: e.target.value })); setErrors(x => ({ ...x, subcity: '' })); }}
                  className={inp} placeholder="e.g. Bole, Kebele 03, near Edna Mall" />
                {errors.subcity && <p className="text-xs text-red-400 mt-1">{errors.subcity}</p>}
              </div>
              <button onClick={handleStep1} className="btn-gold w-full py-3.5 mt-2">Continue to Payment</button>
            </div>
          )}

          {/* STEP 2: Payment */}
          {step === 2 && (
            <div className="space-y-4">
              <p className={`text-sm ${dark ? 'text-coffee-200' : 'text-coffee-700'}`}>Select payment method:</p>
              <div className="space-y-3" role="radiogroup" aria-label="Payment method">
                {PAYMENT_METHODS.map(pm => (
                  <button key={pm.id} type="button" role="radio" aria-checked={payment === pm.id} onClick={() => setPayment(pm.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                      payment === pm.id
                        ? 'border-gold-500'
                        : (dark ? 'border-coffee-600 hover:border-coffee-500' : 'border-coffee-200 hover:border-coffee-300')
                    }`}
                    style={payment === pm.id ? { background: '#E0B44C15' } : {}}>
                    {pm.logo
                      ? <span className="w-14 h-10 shrink-0 rounded-lg bg-white p-1 flex items-center justify-center">
                          <img src={pm.logo} alt={`${pm.label} logo`} className="max-w-full max-h-full object-contain" />
                        </span>
                      : <span className="w-14 h-10 shrink-0 flex items-center justify-center text-2xl">{pm.icon}</span>}
                    <span className={`font-semibold text-sm ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{pm.label}</span>
                    {payment === pm.id && <CheckCircle size={18} className="ml-auto" style={{ color: '#E0B44C' }} />}
                  </button>
                ))}
              </div>
              <div className={`rounded-2xl border p-4 flex items-center gap-4 ${dark ? 'border-coffee-600 bg-coffee-700' : 'border-coffee-200 bg-coffee-50'}`}>
                <div className="w-[104px] h-[104px] shrink-0 rounded-xl bg-white p-1.5 shadow-sm">
                  <img
                    src={qrUrl}
                    alt="Payment QR code"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <QrCode size={16} style={{ color: '#E0B44C' }} />
                    <p className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-coffee-300' : 'text-coffee-500'}`}>Payment QR code</p>
                  </div>
                  {activePayment?.logo
                    ? <img src={activePayment.logo} alt={`${activePayment.label} logo`} className="w-24 h-10 object-contain object-left bg-white rounded-lg p-1 mb-2" />
                    : <p className={`text-sm font-bold mb-2 ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{activePayment?.icon} {activePayment?.label}</p>}
                  <p className={`text-sm font-semibold ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>Merchant code</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-black text-base gold-text">{MERCHANT_CODE}</span>
                    <button type="button" onClick={copyMerchantCode} aria-label="Copy merchant code"
                      className="p-2 rounded-lg transition-colors hover:bg-gold-500/10" title="Copy merchant code">
                      <Copy size={14} style={{ color: '#E0B44C' }} />
                    </button>
                  </div>
                  <p className={`text-[11px] mt-1 ${dark ? 'text-coffee-400' : 'text-coffee-500'}`}>Amount: {fmt(totalETB)}</p>
                </div>
              </div>
              <p className={`rounded-xl border px-3 py-2 text-xs leading-relaxed ${dark ? 'border-coffee-600 text-coffee-300' : 'border-coffee-200 text-coffee-600'}`}>
                Test checkout - payment is not processed.
              </p>
              {/* Order summary */}
              <div className={`rounded-2xl p-4 space-y-2 ${dark ? 'bg-coffee-700' : 'bg-coffee-50'}`}>
                <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${dark ? 'text-coffee-300' : 'text-coffee-500'}`}>Order Summary</p>
                {[['Subtotal', subtotalETB], ['VAT 15%', vatETB], ['Delivery', deliveryETB]].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-sm">
                    <span style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{l}</span>
                    <span className={dark ? 'text-coffee-50' : 'text-coffee-800'}>
                      {l === 'Delivery' && v === 0 ? <span style={{ color: '#E0B44C' }}>FREE</span> : fmt(v)}
                    </span>
                  </div>
                ))}
                <div className="h-px" style={{ background: '#E0B44C30' }} />
                <div className="flex justify-between font-black text-base">
                  <span className={dark ? 'text-coffee-50' : 'text-coffee-900'}>Total</span>
                  <span className="gold-text">{fmt(totalETB)}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-outline-gold flex-1 py-3">Back</button>
                <button onClick={handleStep2} className="btn-gold flex-1 py-3">Place Test Order</button>
              </div>
            </div>
          )}

          {/* STEP 3: Receipt */}
          {step === 3 && (
            <div className="text-center space-y-5">
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#E0B44C,#F3D179)' }}>
                  <CheckCircle size={40} style={{ color: '#1A0F0A' }} />
                </div>
                <h3 className={`font-black text-2xl ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>Test Order Saved</h3>
                <p className="text-sm" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>No payment was processed.</p>
              </div>

              <div className={`rounded-2xl p-5 text-left space-y-3 ${dark ? 'bg-coffee-700' : 'bg-coffee-50'}`}
                style={{ border: '1px solid #E0B44C30' }}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-coffee-300' : 'text-coffee-500'}`}>Order ID</span>
                  <span className="font-black text-sm gold-text">#{orderId}</span>
                </div>
                <div className="flex items-center gap-4 rounded-xl p-3" style={{ background: dark ? '#1A0F0A' : '#FFFFFF', border: '1px solid #E0B44C30' }}>
                  <img src={qrUrl} alt={`Payment QR code for order ${orderId}`} className="w-24 h-24 rounded-lg bg-white p-1" />
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-coffee-400' : 'text-coffee-500'}`}>Merchant code</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-black text-lg gold-text">{completedOrder?.merchantCode || MERCHANT_CODE}</span>
                      <button type="button" onClick={copyMerchantCode} aria-label="Copy merchant code" className="p-2 rounded-lg hover:bg-gold-500/10">
                        <Copy size={14} style={{ color: '#E0B44C' }} />
                      </button>
                    </div>
                    <p className={`text-xs mt-1 break-all ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                      Reference: {completedOrder?.id || orderId}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-coffee-300' : 'text-coffee-500'}`}>Deliver to</span>
                  <span className={`text-sm font-semibold ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{completedOrder?.delivery.city || delivery.city}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-coffee-300' : 'text-coffee-500'}`}>Payment</span>
                  <span className={`text-sm font-semibold ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>
                    {PAYMENT_METHODS.find(p => p.id === (completedOrder?.payment || payment))?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase tracking-wide ${dark ? 'text-coffee-300' : 'text-coffee-500'}`}>Order Total</span>
                  <span className="font-black text-base gold-text">{fmt(receiptTotal)}</span>
                </div>
                <div className="h-px" style={{ background: '#E0B44C30' }} />
                <div className="space-y-1 max-h-32 overflow-y-auto no-scrollbar">
                  {receiptItems.map((item, idx) => (
                    <div key={`${item.id}-${item.selectedSize || 'none'}-${idx}`} className="flex justify-between text-xs">
                      <span style={{ color: dark ? '#D4B896' : '#8B5E3C' }} className="line-clamp-1 flex-1 mr-2">{item.name} x{item.qty}</span>
                      <span className={dark ? 'text-coffee-50' : 'text-coffee-700'}>{fmt(item.price * item.qty)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => window.print()} className="btn-outline-gold flex-1 py-3">
                  <Printer size={16} /> Print Receipt
                </button>
                <button onClick={onClose} className="btn-gold flex-1 py-3">
                  <Package size={16} /> Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
