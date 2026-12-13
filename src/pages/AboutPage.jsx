import { MapPin, Award, Leaf, Users, ArrowRight } from 'lucide-react';
import TibebDivider from '../components/TibebDivider.jsx';
import HabeshaMarketLogo from '../components/Logo.jsx';

const PILLARS = [
  {
    icon: Leaf,
    color: '#2D7A4F',
    title: 'Origin Traceability',
    desc: 'Every product carries a full origin story — the cooperative, the region, and the artisan family behind it. We use QR traceability on all packaging so customers can verify provenance.',
  },
  {
    icon: Award,
    color: '#E0B44C',
    title: 'Master Craftsmanship',
    desc: 'Our weaver cooperatives in Lalibela, Gondar, and Addis Ababa have preserved Tibeb embroidery techniques for over twelve generations. We document and protect these methods.',
  },
  {
    icon: Users,
    color: '#8B4A2F',
    title: 'Community First',
    desc: 'HabeshaMarket pays artisans 3× the market rate and reinvests 10% of every sale into cooperative infrastructure — looms, drying beds, and cold storage for food producers.',
  },
];

const COOPS = [
  { name: 'Lalibela Weavers Cooperative', region: 'Amhara, North Wollo', members: 240, specialty: 'Tibeb Kemis Embroidery', since: 1987 },
  { name: 'Yirgacheffe Farmers Union',    region: 'Gedeo Zone, SNNPR',  members: 1800, specialty: 'Grade 1 Specialty Coffee', since: 1999 },
  { name: 'Addis Textile Artisans Guild', region: 'Addis Ababa, Merkato', members: 380, specialty: 'Silk-Chiffon Kemis', since: 2005 },
  { name: 'Tigray Heritage Brewers',      region: 'Tigray, Mekelle Area', members: 90, specialty: 'Aged Tej & Tella', since: 1972 },
  { name: 'Gurage Culinary Circle',       region: 'Gurage Zone, SNNPR',  members: 110, specialty: 'Kitfo & Traditional Dishes', since: 2010 },
];

export default function AboutPage({ darkMode, onProductCategory }) {
  const dark = darkMode;

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg,#140B07,#26160E)' }}>
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(/coffee-ceremony.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-[1400px] mx-auto text-center">
          <div className="flex justify-center mb-6">
            <HabeshaMarketLogo size={80} />
          </div>
          <h1 className="font-black text-5xl sm:text-6xl mb-4">
            <span className="text-white">About </span>
            <span style={{ color: '#C9A84C' }}>HabeshaMarket</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: '#EDE0CC' }}>
            Discover Ethiopia through its coffee ceremonies, handwoven clothing, regional foods, and the artisans who keep these traditions alive.
          </p>
        </div>
      </section>

      <TibebDivider />

      {/* Three Craft Pillars */}
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-800' : 'bg-coffee-50'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <h2 className={`font-black text-4xl mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
              Three <span className="gold-text">Craft Pillars</span>
            </h2>
            <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>The values that guide every product we carry</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PILLARS.map(p => {
              const Icon = p.icon;
              return (
                <div key={p.title} className={`p-8 rounded-3xl ${dark ? 'bg-coffee-700' : 'bg-white'}`}
                  style={{ border: '1px solid #E0B44C30' }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: p.color + '25', color: p.color }}>
                    <Icon size={28} />
                  </div>
                  <h3 className={`font-black text-xl mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>{p.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* Ethiopian Coffee History */}
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/coffee-ceremony.png"
            alt="Ethiopian coffee ceremony"
            className="w-full h-72 sm:h-96 object-cover rounded-3xl shadow-lg"
            loading="lazy"
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] mb-3" style={{ color: '#C9A84C' }}>
              Buna — Ethiopian Coffee
            </p>
            <h2 className={`font-black text-3xl sm:text-4xl mb-5 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
              A story rooted in the highlands
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
              <p>
                Ethiopia is widely recognized as the birthplace of Arabica coffee. Coffee plants are native to its
                highlands, especially the forests of the southwest, where coffee has long been part of daily life
                and culture.
              </p>
              <p>
                The familiar story of a goatherd named Kaldi discovering coffee is a beloved legend, not a confirmed
                historical account. By the 15th century, coffee drinking was established in Yemen; from there, coffee
                spread through Red Sea trade and across the world.
              </p>
              <p>
                In Ethiopia, the buna ceremony is still a treasured act of hospitality: coffee is roasted, ground,
                and brewed while family and guests gather to share conversation. Each cup connects the ritual to
                generations of Ethiopian tradition.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* Cooperative Partners */}
      <section className={`py-16 px-6 ${dark ? 'bg-coffee-900' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <h2 className={`font-black text-4xl mb-3 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
              Our <span className="gold-text">Cooperative Partners</span>
            </h2>
            <p style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>The families and communities behind every product</p>
          </div>
          <div className="space-y-4">
            {COOPS.map((c, i) => (
              <div key={i} className={`flex flex-wrap items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md ${dark ? 'bg-coffee-700' : 'bg-coffee-50'}`}
                style={{ border: '1px solid #E0B44C20' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-lg shrink-0"
                  style={{ background: 'linear-gradient(135deg,#E0B44C,#C99A30)', color: '#1A0F0A' }}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-bold text-base ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>{c.name}</p>
                  <div className="flex flex-wrap gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                      <MapPin size={11} /> {c.region}
                    </span>
                    <span className="text-xs" style={{ color: '#E0B44C' }}>{c.specialty}</span>
                  </div>
                </div>
                <div className="flex gap-6 shrink-0">
                  <div className="text-center">
                    <p className="font-black text-lg gold-text">{c.members.toLocaleString()}</p>
                    <p className="text-[10px]" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Members</p>
                  </div>
                  <div className="text-center">
                    <p className="font-black text-lg gold-text">{c.since}</p>
                    <p className="text-[10px]" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>Founded</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TibebDivider />

      {/* CTA */}
      <section className={`py-16 px-6 text-center ${dark ? 'bg-coffee-800' : 'bg-coffee-50'}`}>
        <div className="max-w-2xl mx-auto">
          <h2 className={`font-black text-4xl mb-4 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
            Ready to <span className="gold-text">explore?</span>
          </h2>
          <p className="mb-8" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
            Explore Ethiopian clothing, cuisine, and coffee — each with a story worth knowing.
          </p>
          <button onClick={() => onProductCategory('All')} className="btn-gold text-base px-10 py-4">
            Shop the Full Collection <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
