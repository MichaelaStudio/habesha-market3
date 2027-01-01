import { useState } from 'react';
import { ArrowRight, Coffee, Shirt, UtensilsCrossed, Quote, Wine, Mail, Check } from 'lucide-react';
import TibebDivider from '../components/TibebDivider.jsx';
import ProductCard  from '../components/ProductCard.jsx';
import StarRating   from '../components/StarRating.jsx';
import { PRODUCTS } from '../data/products.js';

const FEATURED    = PRODUCTS.filter(p => p.badge).slice(0, 4);
const TOP_RATED   = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);

const CAT_CARDS = [
  {
    key: 'Cloth', icon: Shirt, label: 'Traditional Kemis',
    desc: 'Handwoven Habesha dresses & kaftans from master artisans',
    color: '#1B4D6E', img: '/product-photo/photo_2026-12-04_21-24-49.jpg',
  },
  {
    key: 'Food', icon: UtensilsCrossed, label: 'Ethiopian Cuisine',
    desc: 'Regional dishes prepared with traditional ingredients',
    color: '#6B2A1A', img: '/product-photo/photo_2026-12-09_22-53-24.jpg',
  },
  {
    key: 'Coffee', icon: Coffee, label: 'Ethiopian Coffee',
    desc: 'Highland coffee and traditional buna ceremony',
    color: '#3B2A0E', img: '/product-photo/photo_2026-12-09_22-54-23.jpg',
  },
  {
    key: 'Tej', icon: Wine, label: 'Ethiopian Tej',
    desc: 'Traditional honey wine from Ethiopia',
    color: '#5A3514', img: '/product-photo/tej-addis-abeba.jpg',
  },
];

const TESTIMONIALS = [
  {
    name: 'Miriam K.', city: 'Addis Ababa', rating: 5,
    text: 'The Teal & Gold Lalibela Kemis arrived beautifully packaged. The craftsmanship is extraordinary — you can feel the care in every stitch.',
    product: 'Teal & Gold Lalibela Arch Habesha Kemis',
  },
  {
    name: 'Samuel B.', city: 'Bahir Dar', rating: 5,
    text: "The Yirgacheffe coffee is unlike anything I've tasted. Floral, bright, with a silky finish.",
    product: 'Yirgacheffe Grade 1 Coffee',
  },
  {
    name: 'Hana T.', city: 'Toronto, Canada', rating: 5,
    text: 'HabeshaMarket lets me share Ethiopian culture with my family. The Doro Wat reminded me of home.',
    product: 'Royal Holiday Doro Wat Platter',
  },
];

export default function HomePage({ darkMode, currency, onProductCategory, onQuickView, onAddToCart, onToggleWish, wishlist }) {
  const dark = darkMode;
  const [subEmail, setSubEmail] = useState('');
  const [subError, setSubError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subTopics, setSubTopics] = useState(['Coffee Harvests', 'Kemis Drops']);

  function toggleSubTopic(topic) {
    setSubTopics(prev =>
      prev.includes(topic)
        ? (prev.length > 1 ? prev.filter(t => t !== topic) : prev)
        : [...prev, topic]
    );
  }

  function handleSubscribe(e) {
    e.preventDefault();
    const clean = subEmail.trim().toLowerCase();
    if (!clean) {
      setSubError('Email address is required');
      return;
    }
    if (/\s/.test(subEmail)) {
      setSubError('Email address cannot contain spaces');
      return;
    }
    const beforeAt = clean.split('@')[0];
    if (beforeAt && !/^[A-Za-z]/.test(beforeAt)) {
      setSubError('Email address must start with a letter');
      return;
    }
    if (!clean.includes('@')) {
      setSubError('Email address must include @');
      return;
    }
    const parts = clean.split('@');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      setSubError('Enter a valid email address');
      return;
    }
    const [local, domain] = parts;
    if (!/^[A-Za-z0-9._%+-]+$/.test(local) || !/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(domain)) {
      setSubError('Enter a valid email address');
      return;
    }
    const list = JSON.parse(localStorage.getItem('hm_newsletter') || '[]');
    if (!list.some(item => (typeof item === 'string' ? item === clean : item.email === clean))) {
      list.push({ email: clean, topics: subTopics });
      localStorage.setItem('hm_newsletter', JSON.stringify(list));
    }
    setSubError('');
    setSubscribed(true);
    setSubEmail('');
  }

  return (
    <div>
      {/* ══════════════ HERO ══════════════ */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0"
          style={{ backgroundImage: 'url(/product-photo/ethiopian-roasted-coffee-hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(14,7,5,0.93) 0%,rgba(17,30,82,0.55) 60%,rgba(14,7,5,0.80) 100%)' }} />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-24 w-full">
          <div className="max-w-2xl">
            <h1 className="font-black leading-[1.05] mb-6 text-shadow-lg" style={{ fontSize: 'clamp(2.8rem,6vw,4rem)' }}>
              <span className="text-white">Rooted in</span><br />
              <span style={{ background: 'linear-gradient(135deg,#E8D080,#C9A84C,#9A6D18)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Ethiopian Craft
              </span>
            </h1>

            <p className="text-lg leading-relaxed mb-8 text-shadow" style={{ color: '#E0D0B8' }}>
              Explore handwoven Habesha clothing, traditional Ethiopian cuisine, and highland coffee, thoughtfully sourced from local makers.
            </p>

            <div className="flex flex-wrap gap-4">
              <button onClick={() => onProductCategory('All')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-base transition-all hover:scale-105 active:scale-95 shadow-xl"
                style={{ background: 'linear-gradient(135deg,#C9A84C,#E8D080)', color: '#0D1740' }}>
                Shop All Products <ArrowRight size={18} />
              </button>
              <button onClick={() => onProductCategory('Cloth')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-105 active:scale-95 border-2"
                style={{ borderColor: '#C9A84C', color: '#C9A84C' }}>
                Explore Kemis
              </button>
            </div>

          </div>
        </div>
      </section>

      <TibebDivider />

      {/* ══════════════ CATEGORY CARDS ══════════════ */}
      <section className={`py-20 px-6 ${dark ? 'bg-coffee-800' : 'bg-coffee-100'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <h2 className={`font-black mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(2rem,4vw,2.5rem)' }}>
              Shop by <span style={{ color: '#E0B44C' }}>Category</span>
            </h2>
            <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Four pillars of Ethiopian heritage</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {CAT_CARDS.map(cat => {
              const Icon = cat.icon;
              return (
                <button key={cat.key} onClick={() => onProductCategory(cat.key)}
                  className="group relative overflow-hidden rounded-3xl text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  style={{ border: '1px solid #C9A84C25' }}>
                  {/* Background image */}
                  <div className="relative h-52 overflow-hidden">
                    <img src={cat.img} alt={cat.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom,${cat.color}80,${cat.color}EE)` }} />
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-3"
                        style={{ background: '#C9A84C20', border: '1px solid #C9A84C40' }}>
                        <Icon size={24} style={{ color: '#C9A84C' }} />
                      </div>
                      <h3 className="font-black text-xl text-white mb-1">{cat.label}</h3>
                      <p className="text-xs" style={{ color: '#D4B896' }}>{cat.desc}</p>
                    </div>
                  </div>
                  <div className={`flex items-center justify-between px-6 py-4 ${dark ? 'bg-coffee-700' : 'bg-white'}`}>
                    <span className="text-xs font-semibold" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                      Explore category
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold transition-all group-hover:gap-2" style={{ color: '#C9A84C' }}>
                      Shop now <ArrowRight size={14} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* ══════════════ FEATURED PRODUCTS ══════════════ */}
      <section className={`py-20 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className={`font-black mb-2 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.3rem)' }}>
                Featured <span style={{ color: '#E0B44C' }}>Picks</span>
              </h2>
              <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Bestsellers and new arrivals from our artisans</p>
            </div>
            <button onClick={() => onProductCategory('All')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:scale-105"
              style={{ borderColor: '#E0B44C', color: '#E0B44C' }}>
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED.map(p => (
              <ProductCard key={p.id} product={p} darkMode={dark} currency={currency}
                onQuickView={onQuickView}
                onAddToCart={prod => onAddToCart(prod, 1, prod.sizes?.[0])}
                onToggleWish={onToggleWish}
                isWished={wishlist.some(w => w.id === p.id)} />
            ))}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* ══════════════ BRAND STORY + COLLAGE ══════════════ */}
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-800' : 'bg-coffee-50'}`}>
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6"
              style={{ background: '#C9A84C18', border: '1px solid #C9A84C35', color: '#C9A84C' }}>
              Our Heritage Story
            </div>
            <h2 className={`font-black leading-tight mb-6 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.5rem)' }}>
              From Ethiopian<br /><span style={{ color: '#C9A84C' }}>highlands to your door</span>
            </h2>
            <p className="text-base leading-relaxed mb-7" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
              HabeshaMarket partners with Ethiopian weavers, farmers, and makers to bring traditional craftsmanship, regional cuisine, and highland coffee to your home.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                ['Cooperative Sourced', 'Directly from certified artisan cooperatives'],
                ['Origin Traceable',    'Every product traced to its region & family'],
                ['Generational Craft',  'Techniques preserved for 12+ generations'],
                ['Zero Imitations',     'No mass-produced products — ever'],
              ].map(([title, desc]) => (
                <div key={title} className={`p-4 rounded-2xl ${dark ? 'bg-coffee-700' : 'bg-white'}`}
                  style={{ border: '1px solid #C9A84C18' }}>
                  <p className="font-bold text-sm mb-1" style={{ color: '#C9A84C' }}>{title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{desc}</p>
                </div>
              ))}
            </div>
            <button onClick={() => onProductCategory('All')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-black text-sm transition-all hover:scale-105 shadow-lg"
              style={{ background: 'linear-gradient(135deg,#C9A84C,#E8D080)', color: '#0D1740' }}>
              Shop the Collection <ArrowRight size={16} />
            </button>
          </div>

          {/* Collage */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: '/product-photo/photo_2026-12-09_22-54-32.jpg', span: true  },
              { src: '/product-photo/photo_2026-12-09_22-53-01.jpg', span: false },
              { src: '/product-photo/photo_2026-12-09_22-54-23.jpg', span: false },
              { src: '/product-photo/photo_2026-12-04_21-24-49.jpg', span: false },
            ].map((item, i) => (
              <div key={i}
                className={`overflow-hidden rounded-2xl ${item.span ? 'row-span-2' : ''}`}
                style={{ height: item.span ? '340px' : '162px', border: '1px solid #C9A84C15' }}>
                <img src={item.src} alt="" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* ══════════════ TOP RATED ══════════════ */}
      <section className={`py-20 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className={`font-black mb-2 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.3rem)' }}>
                Top <span style={{ color: '#E0B44C' }}>Rated</span>
              </h2>
              <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Highest-rated products by our customers</p>
            </div>
            <button onClick={() => onProductCategory('All')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:scale-105"
              style={{ borderColor: '#E0B44C', color: '#E0B44C' }}>
              All Products <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOP_RATED.map(p => (
              <ProductCard key={p.id} product={p} darkMode={dark} currency={currency}
                onQuickView={onQuickView}
                onAddToCart={prod => onAddToCart(prod, 1, prod.sizes?.[0])}
                onToggleWish={onToggleWish}
                isWished={wishlist.some(w => w.id === p.id)} />
            ))}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-800' : 'bg-coffee-50'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <h2 className={`font-black mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.3rem)' }}>
              What our <span style={{ color: '#C9A84C' }}>customers say</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className={`p-6 rounded-3xl flex flex-col gap-4 ${dark ? 'bg-coffee-700' : 'bg-white'}`}
                style={{ border: '1px solid #C9A84C20' }}>
                <Quote size={28} style={{ color: '#C9A84C', opacity: 0.6 }} />
                <p className={`text-sm leading-relaxed flex-1 ${dark ? 'text-coffee-200' : 'text-coffee-700'}`}>"{t.text}"</p>
                <div>
                  <p className="text-xs font-semibold mb-1.5" style={{ color: '#C9A84C' }}>{t.product}</p>
                  <StarRating rating={t.rating} size={13} />
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-sm"
                      style={{ background: 'linear-gradient(135deg,#C9A84C,#E8D080)', color: '#0D1740' }}>
                      {t.name[0]}
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>{t.name}</p>
                      <p className="text-xs" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{t.city}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* ══════════════ NEWSLETTER CTA ══════════════ */}
      <section className={`relative py-16 px-6 overflow-hidden ${dark ? 'bg-coffee-900' : 'bg-coffee-100'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className={`relative overflow-hidden rounded-3xl border shadow-2xl ${
            dark ? 'bg-coffee-800 border-gold-500/30' : 'bg-white border-coffee-200'
          }`}>
            {/* Ethiopian roasted coffee & craft background image */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-105"
              style={{
                backgroundImage: 'url(/product-photo/ethiopian-roasted-coffee-hero.jpg)',
                opacity: dark ? 0.38 : 0.18,
              }}
            />
            {/* Atmospheric gradient scrim for readability */}
            <div
              className="absolute inset-0"
              style={{
                background: dark
                  ? 'linear-gradient(115deg, rgba(20,11,7,0.93) 0%, rgba(26,15,10,0.78) 52%, rgba(17,30,82,0.72) 100%)'
                  : 'linear-gradient(115deg, rgba(251,246,238,0.94) 0%, rgba(247,241,232,0.84) 55%, rgba(237,224,204,0.82) 100%)',
              }}
            />
            {/* Warm ambient gold glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(224,180,76,0.20) 0%, transparent 70%)' }} />

            {/* Top Gold & Navy Tibeb accent stripe */}
            <div className="relative z-10 h-1.5 w-full"
              style={{ background: 'repeating-linear-gradient(90deg,#E0B44C 0,#E0B44C 14px,#1B2A6B 14px,#1B2A6B 28px,#F3D179 28px,#F3D179 42px,#0D1740 42px,#0D1740 56px)' }} />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-10 lg:p-12">
              {/* Left editorial & interactive form column */}
              <div className="lg:col-span-7 text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase mb-4 border"
                  style={{ background: '#E0B44C18', borderColor: '#E0B44C45', color: dark ? '#F3D179' : '#A67B20' }}>
                  <Coffee size={13} /> Stay Connected
                </span>

                <h2 className={`font-black text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.08] mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
                  Get harvest & restock{' '}
                  <span style={{ background: 'linear-gradient(135deg,#F3D179,#E0B44C,#C99A30)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    updates first
                  </span>
                </h2>

                <p className="text-sm sm:text-base leading-relaxed mb-5 max-w-xl"
                  style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                  Pick what you love and be first in line when fresh Yirgacheffe lots, handwoven Kemis, and seasonal Tej arrive.
                </p>

                {/* Interactive topic selector pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Coffee Harvests', 'Kemis Drops', 'Food & Tej'].map(topic => {
                    const active = subTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleSubTopic(topic)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all hover:scale-105 ${
                          active
                            ? 'border-gold-500 bg-gold-500/20 text-gold-300 shadow-sm'
                            : (dark ? 'bg-coffee-700/60 border-coffee-600 text-coffee-300 hover:border-gold-500/40' : 'bg-coffee-50 border-coffee-200 text-coffee-600 hover:border-gold-500')
                        }`}
                        style={active && !dark ? { color: '#A67B20' } : {}}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                          active ? 'bg-gold-500 text-navy-800' : (dark ? 'bg-coffee-600' : 'bg-coffee-200')
                        }`}>
                          {active && <Check size={9} strokeWidth={3.5} />}
                        </span>
                        {topic}
                      </button>
                    );
                  })}
                </div>

                {/* Inline floating-label form */}
                {subscribed ? (
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-sm font-semibold max-w-lg">
                    <Check size={18} strokeWidth={3} className="shrink-0" />
                    <span>Subscribed to {subTopics.join(', ')}! Watch your inbox for upcoming drops.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="max-w-lg" noValidate>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400" />
                        <input
                          id="newsletter-email"
                          type="email"
                          placeholder=" "
                          value={subEmail}
                          onChange={e => { setSubEmail(e.target.value); if (subError) setSubError(''); }}
                          aria-invalid={Boolean(subError)}
                          className={`peer w-full h-14 pt-5 pb-1.5 pl-11 pr-4 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                            subError
                              ? 'border-red-400/80 focus:border-red-400 focus:ring-red-400/20'
                              : (dark
                                  ? 'border-coffee-600 focus:border-gold-500 focus:ring-gold-500/25'
                                  : 'border-coffee-300 focus:border-gold-500 focus:ring-gold-500/25')
                          } ${dark ? 'bg-coffee-900/85 text-coffee-50' : 'bg-coffee-50 text-coffee-900'}`}
                        />
                        <label
                          htmlFor="newsletter-email"
                          className={`pointer-events-none absolute left-11 top-2 text-[11px] font-semibold tracking-wide transition-all duration-200
                            peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal
                            peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:tracking-wide ${
                              subError
                                ? 'text-red-400 peer-focus:text-red-400'
                                : (dark
                                    ? 'text-gold-500 peer-placeholder-shown:text-coffee-400 peer-focus:text-gold-500'
                                    : 'text-gold-700 peer-placeholder-shown:text-coffee-400 peer-focus:text-gold-700')
                            }`}
                        >
                          Email Address
                        </label>
                      </div>
                      <button
                        type="submit"
                        className="h-14 px-7 rounded-xl text-sm font-black inline-flex items-center justify-center gap-2 transition-all hover:scale-[1.03] active:scale-95 shrink-0 shadow-lg"
                        style={{ background: 'linear-gradient(135deg,#E0B44C,#F3D179)', color: '#0D1740' }}
                      >
                        Subscribe <ArrowRight size={16} />
                      </button>
                    </div>
                    {subError && <p className="text-xs text-red-400 mt-1.5 pl-1">{subError}</p>}
                  </form>
                )}

                <p className="text-xs mt-3" style={{ color: dark ? '#C49A6C' : '#8B5E3C', opacity: 0.75 }}>
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              {/* Right curated Ethiopian craft photo collage */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 h-[280px] sm:h-[310px]">
                <div className="relative rounded-2xl overflow-hidden border border-gold-500/30 group shadow-xl">
                  <img
                    src="/product-photo/photo_2026-12-04_21-24-49.jpg"
                    alt="Handwoven Habesha Kemis"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/90 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold backdrop-blur-md"
                    style={{ background: '#140B07CC', color: '#F3D179', border: '1px solid #E0B44C40' }}>
                    Handwoven Kemis
                  </span>
                </div>

                <div className="grid grid-rows-2 gap-3">
                  <div className="relative rounded-2xl overflow-hidden border border-gold-500/30 group shadow-xl">
                    <img
                      src="/product-photo/photo_2026-12-09_22-54-23.jpg"
                      alt="Yirgacheffe Coffee"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold backdrop-blur-md"
                      style={{ background: '#140B07CC', color: '#F3D179', border: '1px solid #E0B44C40' }}>
                      Yirgacheffe Harvest
                    </span>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-gold-500/30 group shadow-xl">
                    <img
                      src="/product-photo/tej-addis-abeba.jpg"
                      alt="Ethiopian Tej"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold backdrop-blur-md"
                      style={{ background: '#140B07CC', color: '#F3D179', border: '1px solid #E0B44C40' }}>
                      Traditional Tej
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

