import { ArrowRight, Coffee, Shirt, UtensilsCrossed, Quote, Wine } from 'lucide-react';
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
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-800' : 'bg-coffee-100'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <h2 className={`font-black mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(2rem,4vw,2.5rem)' }}>
              Shop by <span style={{ color: '#C9A84C' }}>Category</span>
            </h2>
            <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Three pillars of Ethiopian heritage</p>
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
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className={`font-black mb-2 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.3rem)' }}>
                Featured <span style={{ color: '#C9A84C' }}>Picks</span>
              </h2>
              <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Bestsellers and new arrivals from our artisans</p>
            </div>
            <button onClick={() => onProductCategory('All')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:scale-105"
              style={{ borderColor: '#C9A84C', color: '#C9A84C' }}>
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
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className={`font-black mb-2 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.3rem)' }}>
                Top <span style={{ color: '#C9A84C' }}>Rated</span>
              </h2>
              <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Highest-rated products by our customers</p>
            </div>
            <button onClick={() => onProductCategory('All')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:scale-105"
              style={{ borderColor: '#C9A84C', color: '#C9A84C' }}>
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

      {/* ══════════════ FULL COLLECTION ══════════════ */}
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-10">
            <h2 className={`font-black mb-2 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`} style={{ fontSize: 'clamp(1.8rem,3.5vw,2.3rem)' }}>
              Explore <span style={{ color: '#C9A84C' }}>Our Collection</span>
            </h2>
            <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Handcrafted garments, regional cuisine, and highland coffee</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PRODUCTS.map(p => (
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

      {/* ══════════════ NEWSLETTER CTA ══════════════ */}
      <section className="relative py-16 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg,#111E52,#0D1740)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'url(/product-photo/photo_2026-12-09_22-54-32.jpg)', backgroundSize: 'cover' }} />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: '#C9A84C' }}>Stay Connected</p>
          <h2 className="font-black text-3xl sm:text-4xl text-white mb-4">
            Get harvest & restock<br /><span style={{ color: '#C9A84C' }}>updates first</span>
          </h2>
          <p className="mb-8 text-sm" style={{ color: '#8FA0D0' }}>
            Be the first to know when new Yirgacheffe batches arrive and when limited Kemis collections drop.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl text-sm bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-gold-500/40" />
            <button className="px-6 py-3 rounded-xl text-sm font-black transition-all hover:scale-105 shrink-0"
              style={{ background: 'linear-gradient(135deg,#C9A84C,#E8D080)', color: '#0D1740' }}>
              Subscribe
            </button>
          </div>
          <p className="text-xs mt-3 opacity-40 text-white">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}

