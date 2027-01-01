import { Instagram, Facebook, Twitter, Send, Mail, Phone, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import HabeshaMarketLogo from './Logo.jsx';

const SHOWCASE = [
  { img: '/product-photo/photo_2026-12-04_21-24-49.jpg', label: 'Kemis',  cat: 'Cloth'  },
  { img: '/product-photo/photo_2026-12-09_22-53-24.jpg', label: 'Food',   cat: 'Food'   },
  { img: '/product-photo/photo_2026-12-09_22-54-23.jpg', label: 'Coffee', cat: 'Coffee' },
  { img: '/product-photo/tej-addis-abeba.jpg',           label: 'Tej',    cat: 'Tej'    },
];

const CONTACT_ITEMS = [
  { icon: MapPin, label: 'Bole, Addis Ababa',       href: null },
  { icon: Phone,  label: '+251 911 123 456',        href: 'tel:+251911123456' },
  { icon: Mail,   label: 'hello@habeshamarket.et',  href: 'mailto:hello@habeshamarket.et' },
  { icon: Send,   label: '@Mikaela_MT',             href: 'https://t.me/Mikaela_MT', external: true },
];

export default function Footer({ setPage, onProductCategory }) {
  return (
    <footer className="relative overflow-hidden bg-coffee-900 text-coffee-100">
      {/* Subtle roasted coffee atmospheric backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12]"
        style={{ backgroundImage: 'url(/product-photo/ethiopian-roasted-coffee-hero.jpg)' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(20,11,7,0.88) 0%, rgba(14,8,5,0.97) 100%)' }}
      />
      {/* Delicate ambient gold glow behind brand */}
      <div
        className="pointer-events-none absolute -left-24 top-0 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(224,180,76,0.12) 0%, transparent 70%)' }}
      />

      {/* Signature Gold & Navy Tibeb top accent */}
      <div
        className="relative z-10 h-1.5 w-full"
        style={{ background: 'repeating-linear-gradient(90deg,#E0B44C 0,#E0B44C 14px,#1B2A6B 14px,#1B2A6B 28px,#F3D179 28px,#F3D179 42px,#0D1740 42px,#0D1740 56px)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left: Brand identity + 4-tile craft showcase */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <HabeshaMarketLogo size={56} />
              <div>
                <p className="font-black text-2xl tracking-[0.14em] uppercase text-white leading-none">
                  HABESHA
                </p>
                <p className="font-bold text-xs tracking-[0.34em] uppercase mt-1" style={{ color: '#E0B44C' }}>
                  MARKET
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-coffee-300 max-w-sm mb-6">
              Authentic Ethiopian craftsmanship, highland coffee, traditional cuisine, and honey wine — straight from local makers.
            </p>

            {/* All 4 categories showcase strip */}
            <div className="grid grid-cols-4 gap-2.5 max-w-md">
              {SHOWCASE.map(item => (
                <button
                  key={item.cat}
                  type="button"
                  onClick={() => onProductCategory(item.cat)}
                  aria-label={`Explore ${item.label}`}
                  className="group relative h-[76px] rounded-xl overflow-hidden border border-gold-500/25 transition-all duration-300 hover:border-gold-400 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold-500/15"
                >
                  <img
                    src={item.img}
                    alt={item.label}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                      item.cat === 'Cloth' ? 'object-top' : 'object-center'
                    }`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/90 via-coffee-900/20 to-transparent opacity-70 group-hover:opacity-95 transition-opacity" />
                  <span className="absolute bottom-1.5 inset-x-1 text-[10px] font-bold tracking-wide text-gold-300 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-center gap-0.5">
                    {item.label}
                    <ArrowUpRight size={10} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Balanced 3-column navigation */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-6">
            {/* Shop */}
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.22em] text-gold-500">
                Shop
              </h4>
              <div className="w-6 h-0.5 rounded-full bg-gold-500/70 mt-2 mb-5" />
              <ul className="space-y-3">
                {[
                  ['All Products',     'All'],
                  ['Habesha Kemis',    'Cloth'],
                  ['Ethiopian Food',   'Food'],
                  ['Ethiopian Coffee', 'Coffee'],
                  ['Ethiopian Tej',    'Tej'],
                ].map(([label, cat]) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onProductCategory(cat)}
                      className="group inline-flex items-center gap-1.5 text-sm text-coffee-200 transition-all hover:text-gold-300 hover:translate-x-0.5"
                    >
                      <span>{label}</span>
                      <ArrowUpRight size={12} className="opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-gold-400" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.22em] text-gold-500">
                Company
              </h4>
              <div className="w-6 h-0.5 rounded-full bg-gold-500/70 mt-2 mb-5" />
              <ul className="space-y-3">
                {[
                  ['About Us',       'About'],
                  ['My Orders',      'Orders'],
                  ['Sign In',        'SignIn'],
                  ['Create Account', 'Register'],
                ].map(([label, pg]) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => setPage(pg)}
                      className="group inline-flex items-center gap-1.5 text-sm text-coffee-200 transition-all hover:text-gold-300 hover:translate-x-0.5"
                    >
                      <span>{label}</span>
                      <ArrowUpRight size={12} className="opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-gold-400" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-black text-xs uppercase tracking-[0.22em] text-gold-500">
                Connect
              </h4>
              <div className="w-6 h-0.5 rounded-full bg-gold-500/70 mt-2 mb-5" />
              <ul className="space-y-3 text-sm text-coffee-200">
                {CONTACT_ITEMS.map(({ icon: Icon, label, href, external }) => {
                  const inner = (
                    <>
                      <span className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-gold-500/10 border border-gold-500/30 text-gold-400 transition-all duration-200 group-hover:bg-gold-500 group-hover:text-navy-800 group-hover:border-gold-400">
                        <Icon size={14} strokeWidth={2} />
                      </span>
                      <span className="transition-colors group-hover:text-gold-300 break-all">{label}</span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noreferrer' : undefined}
                          className="group flex items-center gap-3"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="group flex items-center gap-3">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Crisp bottom bar */}
      <div className="relative z-10 border-t border-gold-500/20 bg-coffee-900/85 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-6 lg:pr-20 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-coffee-300 inline-flex items-center gap-1.5">
            <Sparkles size={12} className="text-gold-500" />
            <span>© 2027 HabeshaMarket · Addis Ababa, Ethiopia</span>
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {['Privacy', 'Terms', 'Shipping'].map(l => (
              <button
                key={l}
                type="button"
                className="text-xs text-coffee-300 transition-colors hover:text-gold-300"
              >
                {l}
              </button>
            ))}
            <div className="flex items-center gap-2 pl-3 border-l border-coffee-600/60">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook,  label: 'Facebook' },
                { icon: Twitter,   label: 'Twitter' },
                { icon: Send,      label: 'Telegram', href: 'https://t.me/Mikaela_MT' },
              ].map(({ icon: Icon, label, href }) => (
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-300 flex items-center justify-center transition-all duration-200 hover:bg-gold-500 hover:text-navy-800 hover:border-gold-400 hover:scale-110"
                  >
                    <Icon size={14} strokeWidth={2} />
                  </a>
                ) : (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="w-8 h-8 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-300 flex items-center justify-center transition-all duration-200 hover:bg-gold-500 hover:text-navy-800 hover:border-gold-400 hover:scale-110"
                  >
                    <Icon size={14} strokeWidth={2} />
                  </button>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
