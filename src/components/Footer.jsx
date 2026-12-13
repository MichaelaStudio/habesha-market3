import { Heart, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Send } from 'lucide-react';
import HabeshaMarketLogo from './Logo.jsx';
import TibebDivider from './TibebDivider.jsx';

export default function Footer({ darkMode, setPage, onProductCategory }) {
  const dark = darkMode;
  const bg   = dark ? 'bg-coffee-900' : 'bg-coffee-800';
  const text = dark ? 'text-coffee-200' : 'text-coffee-100';
  const sub  = dark ? 'text-coffee-400' : 'text-coffee-300';

  return (
    <footer className={`${bg}`}>
      <TibebDivider />

      <div className="max-w-[1400px] mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <HabeshaMarketLogo size={48} />
            <div>
              <p className="font-black text-xl tracking-[0.12em] uppercase text-white leading-none">HABESHA</p>
              <p className="font-bold text-xs tracking-[0.3em] uppercase mt-0.5" style={{ color: '#C9A84C' }}>MARKET</p>
            </div>
          </div>
          <p className={`text-sm leading-relaxed mb-5 ${sub}`}>
            Ethiopia's premier artisan marketplace — connecting you to handwoven Kemis, specialty coffee, and authentic cuisine from cooperatives across the country.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <button key={i}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: '#E0B44C20', color: '#E0B44C', border: '1px solid #E0B44C40' }}>
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5" style={{ color: '#E0B44C' }}>Shop</h4>
          <ul className="space-y-3">
            {[
              ['All Products', () => onProductCategory('All')],
              ['Habesha Kemis',() => onProductCategory('Cloth')],
              ['Ethiopian Food',() => onProductCategory('Food')],
              ['Ethiopian Coffee',() => onProductCategory('Coffee')],
              ['Ethiopian Tej', () => onProductCategory('Tej')],
            ].map(([label, fn]) => (
              <li key={label}>
                <button onClick={fn}
                  className={`text-sm transition-colors hover:text-gold-400 ${sub}`}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5" style={{ color: '#E0B44C' }}>Company</h4>
          <ul className="space-y-3">
            {[
              ['About Us',   'About'],
              ['Sign In',    'SignIn'],
              ['My Orders',  'Orders'],
            ].map(([label, pg]) => (
              <li key={label}>
                <button onClick={() => setPage(pg)}
                  className={`text-sm transition-colors hover:text-gold-400 ${sub}`}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-5" style={{ color: '#E0B44C' }}>Contact</h4>
          <ul className="space-y-3">
            <li className={`flex items-start gap-2 text-sm ${sub}`}>
              <MapPin size={15} className="shrink-0 mt-0.5" style={{ color: '#E0B44C' }} />
              Bole Sub-City, Addis Ababa, Ethiopia
            </li>
            <li className={`flex items-center gap-2 text-sm ${sub}`}>
              <Phone size={15} style={{ color: '#E0B44C' }} />
              +251 911 123 456
            </li>
            <li className={`flex items-center gap-2 text-sm ${sub}`}>
              <Mail size={15} style={{ color: '#E0B44C' }} />
              hello@habeshamarket.et
            </li>
            <li>
              <a href="https://t.me/Mikaela_MT" target="_blank" rel="noreferrer"
                className={`flex items-center gap-2 text-sm transition-colors hover:text-gold-400 ${sub}`}>
                <Send size={15} style={{ color: '#E0B44C' }} />
                @Mikaela_MT
              </a>
            </li>
          </ul>

          {/* Newsletter */}
          <div className="mt-6">
            <p className={`text-xs font-semibold mb-2 ${sub}`}>Get harvest updates</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 rounded-xl text-xs border bg-transparent text-coffee-100 placeholder-coffee-500 focus:outline-none focus:ring-1 focus:ring-gold-500/40"
                style={{ borderColor: '#4D2C1B' }}
              />
              <button className="px-3 py-2 rounded-xl text-xs font-bold transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg,#E0B44C,#C99A30)', color: '#1A0F0A' }}>
                Go
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: '#2A1810' }}>
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className={`text-xs ${sub}`}>
            © 2026 HabeshaMarket. All rights reserved. Made with <Heart size={11} className="inline" style={{ color: '#E0B44C' }} fill="#E0B44C" /> in Addis Ababa.
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy'].map(l => (
              <button key={l} className={`text-xs transition-colors hover:text-gold-400 ${sub}`}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

