import { useState, useRef, useEffect } from 'react';
import {
  Eye, EyeOff, User, Mail, Lock, Phone,
  MapPin, LogIn, UserPlus, ChevronDown, Search,
} from 'lucide-react';
import HabeshaMarketLogo from '../components/Logo.jsx';
import { ETHIOPIAN_CITIES, PRODUCTS } from '../data/products.js';
import { COUNTRY_CODES } from '../data/countries.js';

/* ── Country phone dial-code picker ── */
function CountryPhonePicker({ value, onChange, darkMode }) {
  const [open, setOpen]     = useState(false);
  const [search, setSearch] = useState('');
  const ref                 = useRef(null);
  const dark                = darkMode;
  const selected = COUNTRY_CODES.find(c => c.code === value) || COUNTRY_CODES[0];
  const filtered = COUNTRY_CODES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.dial.includes(search)
  );

  useEffect(() => {
    function h(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button type="button" onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-semibold whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition-all ${
          dark ? 'bg-coffee-700 border-coffee-600 text-coffee-50' : 'bg-white border-coffee-300 text-coffee-900'
        }`}>
        <span className="text-lg leading-none">{selected.flag}</span>
        <span className="text-xs" style={{ color: '#C9A84C' }}>{selected.dial}</span>
        <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`}
          style={{ color: dark ? '#D4B896' : '#8B5E3C' }} />
      </button>

      {open && (
        <div className={`absolute top-full left-0 mt-1 w-72 rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in ${
          dark ? 'bg-coffee-700 border border-coffee-600' : 'bg-white border border-coffee-200'
        }`}>
          <div className="p-2" style={{ borderBottom: `1px solid ${dark ? '#4D2C1B' : '#EDE0CC'}` }}>
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 opacity-40" />
              <input autoFocus type="text" placeholder="Search country..."
                value={search} onChange={e => setSearch(e.target.value)}
                className={`w-full pl-7 pr-3 py-2 rounded-xl text-xs border focus:outline-none ${
                  dark ? 'bg-coffee-800 border-coffee-600 text-coffee-50 placeholder-coffee-500'
                       : 'bg-coffee-50 border-coffee-200 text-coffee-900 placeholder-coffee-400'
                }`} />
            </div>
          </div>
          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0
              ? <p className="px-4 py-3 text-xs text-coffee-400">No results</p>
              : filtered.map(c => (
                <button key={c.code} type="button"
                  onClick={() => { onChange(c.code); setOpen(false); setSearch(''); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    value === c.code
                      ? (dark ? 'bg-coffee-600' : 'bg-coffee-100')
                      : (dark ? 'hover:bg-coffee-600' : 'hover:bg-coffee-50')
                  }`}>
                  <span className="text-lg shrink-0">{c.flag}</span>
                  <span className={`flex-1 text-xs font-medium truncate ${dark ? 'text-coffee-100' : 'text-coffee-800'}`}>{c.name}</span>
                  <span className="text-xs font-bold" style={{ color: '#C9A84C' }}>{c.dial}</span>
                </button>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main page ── */
export default function SignInPage({ darkMode, mode = 'signin', onNavigate, onAuth, addToast }) {
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});
  const [touched,  setTouched]  = useState({});
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    phone: '', countryCode: 'ET', city: 'Addis Ababa',
  });
  const dark = darkMode;

  const inp = `w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-gold-500/40 ${
    dark ? 'bg-coffee-700 border-coffee-600 text-coffee-50 placeholder-coffee-400'
         : 'bg-white border-coffee-300 text-coffee-900 placeholder-coffee-400'
  }`;

  function set(k, v) {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  }

  function dial(code) {
    return COUNTRY_CODES.find(c => c.code === code)?.dial || '+251';
  }

  function validate() {
    const e = {};
    if (mode === 'register' && !form.name.trim()) e.name = 'Full name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'At least 6 characters required';
    if (mode === 'register') {
      if (!form.phone.trim()) e.phone = 'Phone number is required';
      else if (!/^[0-9\s\-]{6,15}$/.test(form.phone)) e.phone = 'Digits only (e.g. 911 234 567)';
    }
    return e;
  }

  function validateField(field) {
    setTouched(current => ({ ...current, [field]: true }));
    setErrors(current => ({ ...current, [field]: validate()[field] || '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setTouched({ name: true, email: true, password: true, phone: true });
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    const fullPhone = dial(form.countryCode) + form.phone.replace(/^0+/, '').replace(/[\s\-]/g, '');
    const accounts = JSON.parse(localStorage.getItem('hm_accounts') || '[]');
    if (mode === 'signin') {
      const found = accounts.find(a => a.email === form.email && a.password === form.password);
      if (!found) {
        setErrors({ email: 'Email or password is incorrect' });
        setTouched(current => ({ ...current, email: true }));
        setLoading(false);
        return;
      }
      const user = { name: found.name, email: found.email, phone: found.phone, city: found.city };
      localStorage.setItem('hm_user', JSON.stringify(user));
      onAuth(user);
      addToast('Welcome back, ' + user.name + '! 🎉', 'success');
    } else {
      if (accounts.some(a => a.email.toLowerCase() === form.email.toLowerCase())) {
        setErrors({ email: 'Email already registered' });
        setTouched(current => ({ ...current, email: true }));
        setLoading(false);
        return;
      }
      const user = { name: form.name.trim(), email: form.email, phone: fullPhone, city: form.city };
      accounts.push({ ...user, password: form.password });
      localStorage.setItem('hm_accounts', JSON.stringify(accounts));
      localStorage.setItem('hm_user', JSON.stringify(user));
      onAuth(user);
      addToast('Account created! Welcome, ' + user.name + '! 🌟', 'success');
    }
    setLoading(false);
  }

  return (
    <div
      className={`min-h-screen ${mode === 'signin' ? 'flex items-center justify-center p-5' : 'flex'}`}
      style={mode === 'signin'
        ? { background: 'linear-gradient(135deg,rgba(14,7,5,0.82),rgba(17,30,82,0.72)),url(/product-photo/ethiopian-roasted-coffee-hero.jpg) center/cover' }
        : { background: dark ? '#0E0705' : '#F7F1E8' }}
    >

      {/* ══════════════════════════════
          LEFT  —  Auth Form
      ══════════════════════════════ */}
      <div className={mode === 'signin'
        ? `w-full max-w-md rounded-3xl border p-7 shadow-2xl sm:p-10 ${dark ? 'border-coffee-600 bg-coffee-800' : 'border-coffee-200 bg-white'}`
        : 'flex-1 flex items-start justify-center p-6 lg:p-10 overflow-y-auto min-h-screen'}>
        <div className={mode === 'signin' ? 'w-full' : 'w-full max-w-[460px] py-10'}>

          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <HabeshaMarketLogo size={50} />
            <div>
              <p className="font-black text-xl tracking-[0.12em] uppercase" style={{ color: dark ? '#fff' : '#1B2A6B' }}>HABESHA</p>
              <p className="font-bold text-xs tracking-[0.3em] uppercase" style={{ color: '#C9A84C' }}>MARKET</p>
            </div>
          </div>

          {/* Heading */}
          <h2 className={`font-black text-3xl mb-1 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
            {mode === 'signin' ? 'Welcome back' : 'Join HabeshaMarket'}
          </h2>
          <p className="text-sm mb-7" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
            {mode === 'signin'
              ? 'Sign in to continue shopping Ethiopian-made goods.'
              : 'Create your account to discover Ethiopian food, coffee, and craft.'}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>

            {/* Full Name */}
            {mode === 'register' && <div>
              <label className={`text-xs font-bold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                Full Name <span style={{ color: '#C9A84C' }}>*</span>
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40" />
                <input type="text" placeholder="Yohannes Tesfaye" value={form.name}
                  onChange={e => set('name', e.target.value)} onBlur={() => validateField('name')}
                  className={`${inp} pl-10`} autoComplete="name" required aria-invalid={Boolean(errors.name)} />
              </div>
              {touched.name && errors.name && <p className="text-xs text-red-400 mt-1">⚠ {errors.name}</p>}
            </div>}

            {/* Email */}
            <div>
              <label className={`text-xs font-bold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                Email Address <span style={{ color: '#C9A84C' }}>*</span>
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40" />
                <input type="email" placeholder="you@example.com" value={form.email}
                  onChange={e => set('email', e.target.value)} onBlur={() => validateField('email')}
                  className={`${inp} pl-10`} autoComplete="email" required aria-invalid={Boolean(errors.email)} />
              </div>
              {touched.email && errors.email && <p className="text-xs text-red-400 mt-1">⚠ {errors.email}</p>}
            </div>

            {/* Phone with country picker */}
            {mode === 'register' && <div>
              <label className={`text-xs font-bold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                Phone Number <span style={{ color: '#C9A84C' }}>*</span>
              </label>
              <div className="flex gap-2">
                <CountryPhonePicker value={form.countryCode}
                  onChange={code => set('countryCode', code)} darkMode={dark} />
                <div className="relative flex-1">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40" />
                  <input type="tel" placeholder="911 234 567" value={form.phone}
                    onChange={e => set('phone', e.target.value)} onBlur={() => validateField('phone')}
                    className={`${inp} pl-10`} autoComplete="tel" required aria-invalid={Boolean(errors.phone)} />
                </div>
              </div>
              <p className="text-[10px] mt-1 opacity-55" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                Enter without country code — e.g. 911 234 567
              </p>
              {touched.phone && errors.phone && <p className="text-xs text-red-400 mt-1">⚠ {errors.phone}</p>}
            </div>}

            {/* Password */}
            <div>
              <label className={`text-xs font-bold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                Password <span style={{ color: '#C9A84C' }}>*</span>
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40" />
                <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password}
                  onChange={e => set('password', e.target.value)} onBlur={() => validateField('password')}
                  className={`${inp} pl-10 pr-10`}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} required aria-invalid={Boolean(errors.password)} />
                <button type="button" onClick={() => setShowPass(s => !s)} tabIndex={-1}
                  className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {touched.password && errors.password && <p className="text-xs text-red-400 mt-1">⚠ {errors.password}</p>}
            </div>

            {/* City — register only */}
            {mode === 'register' && (
              <div>
                <label className={`text-xs font-bold uppercase tracking-wide mb-1.5 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                  City <span style={{ color: '#C9A84C' }}>*</span>
                </label>
                <div className="relative">
                  <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40 z-10" />
                  <select value={form.city} onChange={e => set('city', e.target.value)}
                    className={`${inp} pl-10 appearance-none`}>
                    {ETHIOPIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-base font-black transition-all hover:scale-[1.02] active:scale-95 mt-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg"
              style={{ background: 'linear-gradient(135deg,#C9A84C,#E8D080)', color: '#0D1740' }}>
              {loading
                ? <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" />
                  </svg>
                : mode === 'signin'
                  ? <><LogIn size={18} /> Sign In to Account</>
                  : <><UserPlus size={18} /> Create My Account</>
              }
            </button>
          </form>

          {/* Switch mode */}
          <p className="text-center text-sm mt-6" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => onNavigate(mode === 'signin' ? 'Register' : 'SignIn')}
              className="font-bold hover:underline transition-colors" style={{ color: '#C9A84C' }}>
              {mode === 'signin' ? 'Create account' : 'Sign in'}
            </button>
          </p>
          <p className="text-center text-xs mt-3 opacity-50" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
            All fields marked <span style={{ color: '#C9A84C' }}>*</span> are required
          </p>
        </div>
      </div>

      {/* ══════════════════════════════
          RIGHT  —  Hero / Brand Panel
      ══════════════════════════════ */}
      <div className={`${mode === 'signin' ? 'hidden' : 'hidden lg:flex'} flex-col justify-between w-[46%] xl:w-[44%] relative overflow-hidden p-10 xl:p-14`}
        style={{ background: 'linear-gradient(145deg,#111E52,#0D1740)' }}>

        {/* Background photo */}
        <div className="absolute inset-0"
          style={{ backgroundImage: 'url(/product-photo/ethiopian-roasted-coffee-hero.jpg)',
            backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg,rgba(17,30,82,0.95),rgba(13,23,64,0.85))' }} />
        {/* Tibeb right accent stripe */}
        <div className="absolute right-0 top-0 bottom-0 w-2"
          style={{ background: 'repeating-linear-gradient(180deg,#C9A84C 0,#C9A84C 10px,#1B2A6B 10px,#1B2A6B 20px,#E8D080 20px,#E8D080 30px,#0D1740 30px,#0D1740 40px)' }} />

        <div className="relative z-10 flex flex-col h-full">
          {/* Logo + wordmark */}
          <div className="flex items-center gap-4 mb-10">
            <HabeshaMarketLogo size={68} />
            <div>
              <p className="font-black text-3xl tracking-[0.15em] uppercase text-white leading-none">HABESHA</p>
              <p className="font-bold text-sm tracking-[0.4em] uppercase mt-1" style={{ color: '#C9A84C' }}>MARKET</p>
            </div>
          </div>

          {/* Tagline */}
          <h2 className="font-black text-4xl xl:text-5xl leading-[1.1] text-white mb-5">
            {mode === 'signin'
              ? <>Welcome back<br />to <span style={{ color: '#C9A84C' }}>Ethiopian</span><br />flavours</>
              : <>Discover<br /><span style={{ color: '#C9A84C' }}>Ethiopian</span><br />craft & cuisine</>}
          </h2>
          <p className="text-sm xl:text-base leading-relaxed mb-8" style={{ color: '#8FA0D0' }}>
            Find handwoven Habesha clothing, regional dishes, and Yirgacheffe coffee, sourced from makers across Ethiopia.
          </p>

          {/* Product image strip */}
          <div className="flex gap-3 mb-auto">
            {[
              '/product-photo/photo_2026-12-09_22-53-24.jpg',
              '/product-photo/photo_2026-12-09_22-54-23.jpg',
              '/product-photo/photo_2026-12-04_21-24-49.jpg',
            ].map((src, i) => (
              <div key={i} className="flex-1 h-20 rounded-xl overflow-hidden" style={{ border: '1px solid #C9A84C30' }}>
                <img src={src} alt="" className="w-full h-full object-cover opacity-75" />
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-8">
            {[[PRODUCTS.length,'Products'],['9','Cities'],['100%','Ethiopian']].map(([n,l]) => (
              <div key={l} className="p-3 rounded-2xl text-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #C9A84C25' }}>
                <p className="font-black text-2xl" style={{ color: '#C9A84C' }}>{n}</p>
                <p className="text-[11px] mt-0.5" style={{ color: '#8FA0D0' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
