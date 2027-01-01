import { useState, useRef, useEffect } from 'react';
import {
  Eye, EyeOff, User, Mail, Lock, Phone,
  MapPin, LogIn, UserPlus, ChevronDown, Search,
  KeyRound, ShieldCheck, ArrowLeft, Check, X,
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
        className={`h-14 flex items-center gap-1.5 px-3.5 rounded-xl border text-sm font-semibold whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 transition-all ${
          dark ? 'bg-coffee-700/80 border-coffee-600 text-coffee-50 hover:border-[#C9A84C]/50' : 'bg-white border-coffee-300 text-coffee-900 hover:border-[#C9A84C]'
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

/* ── Floating-label input field ── */
function FloatingInput({
  id, label, type = 'text', value, onChange, onBlur,
  icon: Icon, error, isValid, darkMode, autoComplete = 'off', required, rightSlot, inputMode, maxLength,
}) {
  const [unlocked, setUnlocked] = useState(false);
  const dark = darkMode;
  const hasError = Boolean(error);

  return (
    <div>
      <div className="relative group">
        {Icon && (
          <Icon
            size={16}
            className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
              hasError ? 'text-red-400' : (isValid ? 'text-emerald-400' : 'text-coffee-400 group-focus-within:text-[#C9A84C]')
            }`}
          />
        )}
        <input
          id={id}
          type={type}
          placeholder=" "
          value={value}
          readOnly={!unlocked}
          onFocus={() => setUnlocked(true)}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          required={required}
          inputMode={inputMode}
          maxLength={maxLength}
          aria-invalid={hasError}
          className={`peer w-full h-14 pt-5 pb-1.5 ${Icon ? 'pl-11' : 'pl-4'} ${rightSlot || isValid ? 'pr-11' : 'pr-4'} rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
            hasError
              ? 'border-red-400/80 focus:border-red-400 focus:ring-red-400/20'
              : (isValid
                  ? 'border-emerald-500/50 focus:border-[#C9A84C] focus:ring-[#C9A84C]/25'
                  : (dark
                      ? 'border-coffee-600 focus:border-[#C9A84C] focus:ring-[#C9A84C]/25'
                      : 'border-coffee-300 focus:border-[#C9A84C] focus:ring-[#C9A84C]/25'))
          } ${
            dark
              ? 'bg-coffee-700/75 text-coffee-50'
              : 'bg-white text-coffee-900'
          }`}
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute ${Icon ? 'left-11' : 'left-4'} top-2 text-[11px] font-semibold tracking-wide transition-all duration-200
            peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal
            peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:tracking-wide
            ${hasError
              ? 'text-red-400 peer-focus:text-red-400'
              : (dark
                  ? 'text-[#C9A84C] peer-placeholder-shown:text-coffee-400 peer-focus:text-[#C9A84C]'
                  : 'text-[#9A6D18] peer-placeholder-shown:text-coffee-400 peer-focus:text-[#9A6D18]')
            }`}
        >
          {label}
        </label>
        {rightSlot || (isValid && !hasError && (
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <Check size={12} strokeWidth={3} />
          </span>
        ))}
      </div>
      {hasError && <p className="text-xs text-red-400 mt-1.5 pl-1">{error}</p>}
    </div>
  );
}

/* ── Email validation helper ── */
function getEmailError(raw) {
  const value = raw.trim();
  if (!value) return 'Email address is required';
  if (/\s/.test(raw)) return 'Email address cannot contain spaces';
  const beforeAt = value.split('@')[0];
  if (beforeAt && !/^[A-Za-z]/.test(beforeAt)) return 'Email address must start with a letter';
  if (!value.includes('@')) return 'Email address must include @';
  const parts = value.split('@');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return 'Enter a valid email address';
  const [local, domain] = parts;
  if (!/^[A-Za-z0-9._%+-]+$/.test(local)) return 'Email name contains invalid characters';
  if (!/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(domain)) return 'Enter a valid email domain';
  return '';
}

/* ── Password validation helper ── */
function getPasswordError(pw, isStrict) {
  if (!pw) return 'Password is required';
  if (isStrict) {
    if (/\s/.test(pw)) return 'Password cannot contain spaces';
    if (pw.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw) || !/[0-9]/.test(pw) || !/[^A-Za-z0-9]/.test(pw)) {
      return 'Include uppercase, lowercase, number, and symbol';
    }
  } else if (pw.length < 6) {
    return 'At least 6 characters required';
  }
  return '';
}

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  countryCode: 'ET',
  city: 'Addis Ababa',
  otp: '',
  agreeTerms: false,
};

/* ── Main page ── */
export default function SignInPage({ darkMode, mode = 'signin', onNavigate, onAuth, addToast }) {
  const [authMethod, setAuthMethod]     = useState('password'); // 'password' | 'otp' | 'magic' | 'forgot'
  const [codeSent, setCodeSent]         = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [resendTimer, setResendTimer]   = useState(0);
  const [socialModal, setSocialModal]   = useState(null); // null | 'Google' | 'Apple' | 'Passkey'
  const [socialName, setSocialName]     = useState('');
  const [socialEmail, setSocialEmail]   = useState('');
  const [socialError, setSocialError]   = useState('');
  const [showPass, setShowPass]         = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [loading, setLoading]           = useState(false);
  const [errors, setErrors]             = useState({});
  const [touched, setTouched]           = useState({});
  const [form, setForm]                 = useState(INITIAL_FORM);
  const dark = darkMode;

  useEffect(() => {
    setErrors({});
    setTouched({});
    setAuthMethod('password');
    setCodeSent(false);
    setGeneratedCode('');
    setResendTimer(0);
    setSocialModal(null);
    setShowPass(false);
    setShowConfirm(false);
    setForm(INITIAL_FORM);
  }, [mode]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  function dial(code) {
    return COUNTRY_CODES.find(c => c.code === code)?.dial || '+251';
  }

  function validateFieldValue(field, nextForm) {
    const f = nextForm;
    if (field === 'name' && mode === 'register') {
      const trimmed = f.name.trim();
      if (!trimmed) return 'Full name is required';
      if (!/^[A-Za-z\s]+$/.test(f.name)) return 'Full name must contain alphabetical letters only';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters';
      return '';
    }
    if (field === 'email') {
      return getEmailError(f.email);
    }
    if (field === 'phone') {
      if (!f.phone.trim()) return 'Phone number is required';
      if (!/^[0-9\s\-]+$/.test(f.phone)) return 'Phone number must contain digits only';
      const digits = f.phone.replace(/[\s\-]/g, '');
      if (digits.length < 7 || digits.length > 15) return 'Phone number must be 7–15 digits';
      return '';
    }
    if (field === 'password') {
      return getPasswordError(f.password, mode === 'register' || authMethod === 'forgot');
    }
    if (field === 'confirmPassword' && (mode === 'register' || authMethod === 'forgot')) {
      if (!f.confirmPassword) return 'Please confirm your password';
      if (f.confirmPassword !== f.password) return 'Passwords do not match';
      return '';
    }
    if (field === 'otp' && (authMethod === 'otp' || authMethod === 'magic')) {
      if (!f.otp.trim()) return 'Verification code is required';
      if (!/^\d{6}$/.test(f.otp.trim())) return 'Enter the 6-digit verification code';
      return '';
    }
    if (field === 'agreeTerms' && mode === 'register') {
      if (!f.agreeTerms) return 'Please accept the Terms of Service and Privacy Policy';
      return '';
    }
    return '';
  }

  function set(k, v) {
    const nextForm = { ...form, [k]: v };
    setForm(nextForm);

    const emailLocal = k === 'email' ? v.trim().split('@')[0] : '';
    const immediateInvalid =
      (k === 'name' && mode === 'register' && v !== '' && !/^[A-Za-z\s]+$/.test(v)) ||
      (k === 'phone' && v !== '' && !/^[0-9\s\-]+$/.test(v)) ||
      (k === 'email' && v !== '' && (/\s/.test(v) || (emailLocal.length > 0 && !/^[A-Za-z]/.test(emailLocal))));

    if (immediateInvalid || touched[k] || errors[k]) {
      if (immediateInvalid) setTouched(t => ({ ...t, [k]: true }));
      const msg = validateFieldValue(k, nextForm);
      setErrors(e => {
        const updated = { ...e, [k]: msg };
        if (k === 'password' && (touched.confirmPassword || errors.confirmPassword)) {
          updated.confirmPassword = validateFieldValue('confirmPassword', nextForm);
        }
        return updated;
      });
    }
  }

  function validateField(field) {
    setTouched(current => ({ ...current, [field]: true }));
    setErrors(current => ({ ...current, [field]: validateFieldValue(field, form) }));
  }

  function isFieldValid(field) {
    return Boolean(touched[field]) && Boolean(form[field]) && !errors[field] && !validateFieldValue(field, form);
  }

  function validateForm() {
    let fields = [];
    if (authMethod === 'forgot') {
      fields = ['email', 'password', 'confirmPassword'];
    } else if (mode === 'signin' && authMethod === 'otp') {
      fields = codeSent ? ['phone', 'otp'] : ['phone'];
    } else if (mode === 'signin' && authMethod === 'magic') {
      fields = codeSent ? ['email', 'otp'] : ['email'];
    } else if (mode === 'register') {
      fields = ['name', 'email', 'phone', 'password', 'confirmPassword', 'agreeTerms'];
    } else {
      fields = ['email', 'password'];
    }

    const e = {};
    const t = {};
    fields.forEach(field => {
      t[field] = true;
      const err = validateFieldValue(field, form);
      if (err) e[field] = err;
    });
    setTouched(prev => ({ ...prev, ...t }));
    setErrors(e);
    return e;
  }

  function handleSendCode() {
    const targetField = authMethod === 'otp' ? 'phone' : 'email';
    const err = validateFieldValue(targetField, form);
    setTouched(t => ({ ...t, [targetField]: true }));
    if (err) {
      setErrors(e => ({ ...e, [targetField]: err }));
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedCode(code);
    setCodeSent(true);
    setResendTimer(30);
    setErrors({});
    const target = authMethod === 'otp'
      ? `${dial(form.countryCode)} ${form.phone}`
      : form.email.trim();
    addToast(`Verification code sent to ${target}: ${code}`, 'info');
  }

  function openSocialSheet(provider) {
    setSocialModal(provider);
    setSocialName('');
    setSocialEmail('');
    setSocialError('');
  }

  function submitSocialSheet(e) {
    e.preventDefault();
    const cleanEmail = socialEmail.trim().toLowerCase();
    const cleanName = socialName.trim();
    if (!cleanName || !/^[A-Za-z\s]+$/.test(cleanName) || cleanName.length < 2) {
      setSocialError('Enter your alphabetical full name (letters only)');
      return;
    }
    const emailErr = getEmailError(socialEmail);
    if (emailErr) {
      setSocialError(emailErr);
      return;
    }

    const accounts = JSON.parse(localStorage.getItem('hm_accounts') || '[]');
    let existing = accounts.find(a => a.email.toLowerCase() === cleanEmail);
    if (!existing) {
      existing = {
        name: cleanName.replace(/\s+/g, ' '),
        email: cleanEmail,
        phone: '+251911000000',
        city: 'Addis Ababa',
        provider: socialModal,
      };
      accounts.push(existing);
      localStorage.setItem('hm_accounts', JSON.stringify(accounts));
    }
    const user = {
      name: existing.name,
      email: existing.email,
      phone: existing.phone,
      city: existing.city,
    };
    localStorage.setItem('hm_user', JSON.stringify(user));
    setSocialModal(null);
    onAuth(user);
    addToast(`Authenticated via ${socialModal}! Welcome, ${user.name}.`, 'success');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateForm();
    if (Object.keys(errs).length) return;

    setLoading(true);
    const accounts = JSON.parse(localStorage.getItem('hm_accounts') || '[]');
    const cleanEmail = form.email.trim().toLowerCase();

    if (authMethod === 'forgot') {
      const idx = accounts.findIndex(a => a.email.toLowerCase() === cleanEmail);
      if (idx === -1) {
        setErrors({ email: 'No account found with this email address' });
        setLoading(false);
        return;
      }
      accounts[idx] = { ...accounts[idx], password: form.password };
      localStorage.setItem('hm_accounts', JSON.stringify(accounts));
      addToast('Password updated! Please sign in with your new password.', 'success');
      setAuthMethod('password');
      setForm({ ...INITIAL_FORM, email: cleanEmail });
      setErrors({});
      setTouched({});
      setLoading(false);
      return;
    }

    if (mode === 'signin' && (authMethod === 'otp' || authMethod === 'magic')) {
      if (!codeSent) {
        handleSendCode();
        setLoading(false);
        return;
      }
      if (form.otp.trim() !== generatedCode) {
        setErrors({ otp: 'Invalid verification code' });
        setLoading(false);
        return;
      }
      const fullPhone = authMethod === 'otp'
        ? dial(form.countryCode) + form.phone.replace(/^0+/, '').replace(/[\s\-]/g, '')
        : '';
      let found = authMethod === 'otp'
        ? accounts.find(a => a.phone === fullPhone)
        : accounts.find(a => a.email.toLowerCase() === cleanEmail);

      if (!found) {
        found = {
          name: authMethod === 'magic' ? cleanEmail.split('@')[0] : 'Verified Customer',
          email: authMethod === 'magic' ? cleanEmail : '',
          phone: fullPhone || '+251911000000',
          city: 'Addis Ababa',
        };
        accounts.push(found);
        localStorage.setItem('hm_accounts', JSON.stringify(accounts));
      }
      const user = { name: found.name, email: found.email, phone: found.phone, city: found.city };
      localStorage.setItem('hm_user', JSON.stringify(user));
      onAuth(user);
      addToast('Verified! Welcome to HabeshaMarket.', 'success');
      setLoading(false);
      return;
    }

    const fullPhone = dial(form.countryCode) + form.phone.replace(/^0+/, '').replace(/[\s\-]/g, '');

    if (mode === 'signin') {
      const found = accounts.find(
        a => a.email.toLowerCase() === cleanEmail && a.password === form.password
      );
      if (!found) {
        setErrors({ email: 'Email or password is incorrect' });
        setLoading(false);
        return;
      }
      const user = { name: found.name, email: found.email, phone: found.phone, city: found.city };
      localStorage.setItem('hm_user', JSON.stringify(user));
      onAuth(user);
      addToast('Welcome back, ' + user.name + '!', 'success');
    } else {
      if (accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
        setErrors({ email: 'This email is already registered' });
        setLoading(false);
        return;
      }
      const user = {
        name: form.name.trim().replace(/\s+/g, ' '),
        email: cleanEmail,
        phone: fullPhone,
        city: form.city,
      };
      accounts.push({ ...user, password: form.password });
      localStorage.setItem('hm_accounts', JSON.stringify(accounts));
      localStorage.setItem('hm_user', JSON.stringify(user));
      onAuth(user);
      addToast('Account created! Welcome, ' + user.name + '!', 'success');
    }
    setLoading(false);
  }

  const passChecks = [
    { label: '8+ chars', ok: form.password.length >= 8 },
    { label: 'A-Z',      ok: /[A-Z]/.test(form.password) },
    { label: 'a-z',      ok: /[a-z]/.test(form.password) },
    { label: '0-9',      ok: /[0-9]/.test(form.password) },
    { label: '!@#',      ok: /[^A-Za-z0-9]/.test(form.password) },
  ];
  const passScore = passChecks.filter(c => c.ok).length;
  const strengthMeta = passScore <= 1
    ? { label: 'Weak',   color: '#EF4444' }
    : passScore <= 3
      ? { label: 'Fair', color: '#F59E0B' }
      : passScore === 4
        ? { label: 'Good', color: '#EAB308' }
        : { label: 'Strong', color: '#10B981' };

  const showPasswordStrength = mode === 'register' || authMethod === 'forgot';

  return (
    <div
      className={`min-h-screen relative ${mode === 'signin' ? 'flex items-center justify-center p-5' : 'flex'}`}
      style={mode === 'signin'
        ? { background: 'linear-gradient(135deg,rgba(20,11,7,0.86),rgba(17,30,82,0.76)),url(/product-photo/ethiopian-roasted-coffee-hero.jpg) center/cover' }
        : { background: dark ? '#140B07' : '#F7F1E8' }}
    >

      {/* ══════════════════════════════
          LEFT  —  Auth Form
      ══════════════════════════════ */}
      <div className={mode === 'signin'
        ? `relative overflow-hidden w-full max-w-md rounded-3xl border p-7 shadow-2xl backdrop-blur-xl sm:p-9 ${
            dark ? 'border-gold-500/25 bg-coffee-800/95' : 'border-coffee-200 bg-white/95'
          }`
        : 'flex-1 flex items-start justify-center p-6 lg:p-10 overflow-y-auto min-h-screen'}>

        {/* Brand Gold & Navy Tibeb top accent bar */}
        {mode === 'signin' && (
          <div className="absolute top-0 left-0 right-0 h-1.5"
            style={{ background: 'repeating-linear-gradient(90deg,#E0B44C 0,#E0B44C 14px,#1B2A6B 14px,#1B2A6B 28px,#F3D179 28px,#F3D179 42px,#0D1740 42px,#0D1740 56px)' }} />
        )}

        <div className={mode === 'signin' ? 'w-full' : 'w-full max-w-[460px] py-8'}>

          {/* Brand header */}
          <div className={`flex items-center gap-3 mb-6 ${mode === 'register' ? 'lg:hidden' : ''}`}>
            <HabeshaMarketLogo size={46} />
            <div>
              <p className="font-black text-lg tracking-[0.14em] uppercase leading-none" style={{ color: dark ? '#fff' : '#1B2A6B' }}>HABESHA</p>
              <p className="font-bold text-[11px] tracking-[0.32em] uppercase mt-0.5" style={{ color: '#C9A84C' }}>MARKET</p>
            </div>
          </div>

          {/* Heading */}
          <h2 className={`font-black text-3xl mb-1 ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
            {authMethod === 'forgot'
              ? 'Reset Password'
              : mode === 'signin'
                ? 'Welcome back'
                : 'Join HabeshaMarket'}
          </h2>
          <p className="text-sm mb-6" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
            {authMethod === 'forgot'
              ? 'Enter your registered email and choose a new password.'
              : mode === 'signin'
                ? 'Choose your preferred way to access your account.'
                : 'Create your account to discover Ethiopian food, coffee, and craft.'}
          </p>

          {/* 3-tab Luxury Sign-In Method Switcher */}
          {mode === 'signin' && authMethod !== 'forgot' && (
            <div className={`grid grid-cols-3 gap-1 p-1 rounded-xl mb-6 border ${
              dark ? 'bg-coffee-900/70 border-coffee-700' : 'bg-coffee-100 border-coffee-200'
            }`}>
              {[
                { key: 'password', label: 'Password',   icon: Lock },
                { key: 'otp',      label: 'Phone OTP',  icon: Phone },
                { key: 'magic',    label: 'Email Code', icon: Mail },
              ].map(tab => {
                const TabIcon = tab.icon;
                const active = authMethod === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setAuthMethod(tab.key);
                      setErrors({});
                      setTouched({});
                      setCodeSent(false);
                      setResendTimer(0);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg text-xs font-bold transition-all ${
                      active
                        ? 'text-coffee-900 shadow-sm'
                        : (dark ? 'text-coffee-300 hover:text-coffee-100' : 'text-coffee-600 hover:text-coffee-900')
                    }`}
                    style={active ? { background: 'linear-gradient(135deg,#C9A84C,#E8D080)' } : {}}
                  >
                    <TabIcon size={13} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Form */}
          <form key={`${mode}-${authMethod}`} onSubmit={handleSubmit} className="space-y-4" autoComplete="off" noValidate>

            {/* Back to Sign In when in Forgot Password */}
            {authMethod === 'forgot' && (
              <button
                type="button"
                onClick={() => {
                  setAuthMethod('password');
                  setErrors({});
                  setTouched({});
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline mb-1"
                style={{ color: '#C9A84C' }}
              >
                <ArrowLeft size={14} /> Back to Sign In
              </button>
            )}

            {/* Full Name — register only */}
            {mode === 'register' && (
              <FloatingInput
                id="auth-name"
                label="Full Name"
                type="text"
                icon={User}
                value={form.name}
                onChange={e => set('name', e.target.value)}
                onBlur={() => validateField('name')}
                error={touched.name ? errors.name : ''}
                isValid={isFieldValid('name')}
                darkMode={dark}
                autoComplete="off"
                required
              />
            )}

            {/* Email — password, magic, register, or forgot */}
            {(authMethod !== 'otp' || mode === 'register') && (
              <FloatingInput
                id="auth-email"
                label="Email Address"
                type="email"
                icon={Mail}
                value={form.email}
                onChange={e => set('email', e.target.value)}
                onBlur={() => validateField('email')}
                error={touched.email ? errors.email : ''}
                isValid={isFieldValid('email')}
                darkMode={dark}
                autoComplete="off"
                required
              />
            )}

            {/* Phone with country picker — register or Phone OTP */}
            {(mode === 'register' || (mode === 'signin' && authMethod === 'otp')) && (
              <div className="flex gap-2 items-start">
                <CountryPhonePicker value={form.countryCode}
                  onChange={code => set('countryCode', code)} darkMode={dark} />
                <div className="flex-1">
                  <FloatingInput
                    id="auth-phone"
                    label="Phone Number"
                    type="tel"
                    inputMode="tel"
                    icon={Phone}
                    value={form.phone}
                    onChange={e => set('phone', e.target.value)}
                    onBlur={() => validateField('phone')}
                    error={touched.phone ? errors.phone : ''}
                    isValid={isFieldValid('phone')}
                    darkMode={dark}
                    autoComplete="off"
                    required
                  />
                </div>
              </div>
            )}

            {/* 6-Digit Verification Code — Phone OTP or Email Code */}
            {mode === 'signin' && (authMethod === 'otp' || authMethod === 'magic') && codeSent && (
              <div>
                <FloatingInput
                  id="auth-otp"
                  label="6-Digit Verification Code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  icon={KeyRound}
                  value={form.otp}
                  onChange={e => set('otp', e.target.value)}
                  onBlur={() => validateField('otp')}
                  error={touched.otp ? errors.otp : ''}
                  isValid={isFieldValid('otp')}
                  darkMode={dark}
                  autoComplete="one-time-code"
                  required
                />
                <div className="flex justify-end mt-1.5">
                  <button
                    type="button"
                    disabled={resendTimer > 0}
                    onClick={handleSendCode}
                    className="text-xs font-semibold hover:underline disabled:opacity-50 disabled:no-underline"
                    style={{ color: '#C9A84C' }}
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend code'}
                  </button>
                </div>
              </div>
            )}

            {/* Password — password, register, or forgot */}
            {(authMethod === 'password' || mode === 'register' || authMethod === 'forgot') && (
              <div>
                <FloatingInput
                  id="auth-password"
                  label={authMethod === 'forgot' ? 'New Password' : 'Password'}
                  type={showPass ? 'text' : 'password'}
                  icon={Lock}
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  onBlur={() => validateField('password')}
                  error={touched.password ? errors.password : ''}
                  darkMode={dark}
                  autoComplete="new-password"
                  required
                  rightSlot={
                    <button type="button" onClick={() => setShowPass(s => !s)} tabIndex={-1}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity">
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />
                {mode === 'signin' && authMethod === 'password' && (
                  <div className="flex justify-end mt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMethod('forgot');
                        setErrors({});
                        setTouched({});
                      }}
                      className="text-xs font-semibold hover:underline"
                      style={{ color: '#C9A84C' }}
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
                {showPasswordStrength && (
                  <div className="mt-2.5 space-y-2">
                    {/* Animated 5-segment strength bar */}
                    {form.password.length > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 grid grid-cols-5 gap-1">
                          {[1, 2, 3, 4, 5].map(step => (
                            <div
                              key={step}
                              className="h-1.5 rounded-full transition-all duration-300"
                              style={{
                                background: passScore >= step
                                  ? strengthMeta.color
                                  : (dark ? '#4D2C1B' : '#EDE0CC'),
                              }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold" style={{ color: strengthMeta.color }}>
                          {strengthMeta.label}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {passChecks.map(c => (
                        <span
                          key={c.label}
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border transition-colors ${
                            c.ok
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                              : (dark ? 'bg-coffee-700/50 border-coffee-600 text-coffee-400' : 'bg-coffee-100 border-coffee-200 text-coffee-500')
                          }`}
                        >
                          {c.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Confirm Password — register or forgot */}
            {(mode === 'register' || authMethod === 'forgot') && (
              <FloatingInput
                id="auth-confirm-password"
                label="Confirm Password"
                type={showConfirm ? 'text' : 'password'}
                icon={Lock}
                value={form.confirmPassword}
                onChange={e => set('confirmPassword', e.target.value)}
                onBlur={() => validateField('confirmPassword')}
                error={touched.confirmPassword ? errors.confirmPassword : ''}
                isValid={isFieldValid('confirmPassword')}
                darkMode={dark}
                autoComplete="new-password"
                required
                rightSlot={
                  <button type="button" onClick={() => setShowConfirm(s => !s)} tabIndex={-1}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity">
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />
            )}

            {/* City — register only */}
            {mode === 'register' && (
              <div className="relative">
                <MapPin size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400 z-10" />
                <select
                  id="auth-city"
                  value={form.city}
                  onChange={e => set('city', e.target.value)}
                  className={`w-full h-14 pt-5 pb-1.5 pl-11 pr-9 rounded-xl border text-sm appearance-none transition-all focus:outline-none focus:ring-2 focus:border-[#C9A84C] focus:ring-[#C9A84C]/25 ${
                    dark ? 'bg-coffee-700/75 border-coffee-600 text-coffee-50' : 'bg-white border-coffee-300 text-coffee-900'
                  }`}
                >
                  {ETHIOPIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <label
                  htmlFor="auth-city"
                  className={`pointer-events-none absolute left-11 top-2 text-[11px] font-semibold tracking-wide ${
                    dark ? 'text-[#C9A84C]' : 'text-[#9A6D18]'
                  }`}
                >
                  City
                </label>
                <ChevronDown size={15} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 opacity-50" />
              </div>
            )}

            {/* Terms & Privacy — register only */}
            {mode === 'register' && (
              <div>
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={form.agreeTerms}
                    onClick={() => set('agreeTerms', !form.agreeTerms)}
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                      form.agreeTerms
                        ? 'border-[#C9A84C] text-[#0D1740]'
                        : (errors.agreeTerms && touched.agreeTerms
                            ? 'border-red-400/80 bg-transparent'
                            : (dark ? 'border-coffee-600 bg-coffee-700/60' : 'border-coffee-300 bg-white'))
                    }`}
                    style={form.agreeTerms ? { background: 'linear-gradient(135deg,#C9A84C,#E8D080)' } : {}}
                  >
                    {form.agreeTerms && <Check size={13} strokeWidth={3} />}
                  </button>
                  <span className={`text-xs leading-relaxed ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                    I agree to the <span className="font-semibold" style={{ color: '#C9A84C' }}>Terms of Service</span> and{' '}
                    <span className="font-semibold" style={{ color: '#C9A84C' }}>Privacy Policy</span>
                  </span>
                </label>
                {touched.agreeTerms && errors.agreeTerms && (
                  <p className="text-xs text-red-400 mt-1.5 pl-1">{errors.agreeTerms}</p>
                )}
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
                : authMethod === 'forgot'
                  ? <><KeyRound size={18} /> Update Password</>
                  : mode === 'signin' && (authMethod === 'otp' || authMethod === 'magic')
                    ? (codeSent
                        ? <><ShieldCheck size={18} /> Verify & Sign In</>
                        : <><KeyRound size={18} /> Send Verification Code</>)
                    : mode === 'signin'
                      ? <><LogIn size={18} /> Sign In to Account</>
                      : <><UserPlus size={18} /> Create My Account</>
              }
            </button>
          </form>

          {/* Alternative authentication methods */}
          {authMethod !== 'forgot' && (
            <>
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px" style={{ background: dark ? '#4D2C1B' : '#EDE0CC' }} />
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: dark ? '#C49A6C' : '#8B5E3C' }}>
                  instant access
                </span>
                <div className="flex-1 h-px" style={{ background: dark ? '#4D2C1B' : '#EDE0CC' }} />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => openSocialSheet('Google')}
                  className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                    dark
                      ? 'bg-coffee-700/70 border-coffee-600 text-coffee-50 hover:border-[#C9A84C]/60'
                      : 'bg-white border-coffee-200 text-coffee-900 hover:border-[#C9A84C]'
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.14H1.02v3.14C3.03 21.14 7.19 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.03 14.01A7.2 7.2 0 0 1 4.65 12c0-.7.13-1.38.38-2.01V6.85H1.02A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.02 5.15l4.01-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.03 2.86 1.02 6.85l4.01 3.14c.98-2.95 3.73-5.24 6.97-5.24Z" />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => openSocialSheet('Apple')}
                  className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                    dark
                      ? 'bg-coffee-700/70 border-coffee-600 text-coffee-50 hover:border-[#C9A84C]/60'
                      : 'bg-white border-coffee-200 text-coffee-900 hover:border-[#C9A84C]'
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
                  </svg>
                  <span>Apple</span>
                </button>

                <button
                  type="button"
                  onClick={() => openSocialSheet('Passkey')}
                  className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                    dark
                      ? 'bg-coffee-700/70 border-coffee-600 text-coffee-50 hover:border-[#C9A84C]/60'
                      : 'bg-white border-coffee-200 text-coffee-900 hover:border-[#C9A84C]'
                  }`}
                >
                  <KeyRound size={15} style={{ color: '#C9A84C' }} />
                  <span>Passkey</span>
                </button>
              </div>
            </>
          )}

          {/* Switch mode */}
          <p className="text-center text-sm mt-6" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => onNavigate(mode === 'signin' ? 'Register' : 'SignIn')}
              className="font-bold hover:underline transition-colors" style={{ color: '#C9A84C' }}>
              {mode === 'signin' ? 'Create account' : 'Sign in'}
            </button>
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

      {/* ── Interactive Social / Passkey Quick-Connect Modal ── */}
      {socialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
          <div className={`w-full max-w-sm rounded-3xl border p-6 shadow-2xl relative ${
            dark ? 'bg-coffee-800 border-[#C9A84C]/30 text-coffee-50' : 'bg-white border-coffee-200 text-coffee-900'
          }`}>
            <button
              type="button"
              onClick={() => setSocialModal(null)}
              aria-label="Close"
              className="absolute right-4 top-4 p-1.5 rounded-lg opacity-60 hover:opacity-100"
            >
              <X size={18} />
            </button>

            <h3 className="font-black text-xl mb-1">Continue with {socialModal}</h3>
            <p className="text-xs mb-5" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
              Confirm your name and email to link your {socialModal} account.
            </p>

            <form onSubmit={submitSocialSheet} className="space-y-3.5" autoComplete="off" noValidate>
              <FloatingInput
                id="social-name"
                label="Full Name"
                type="text"
                icon={User}
                value={socialName}
                onChange={e => { setSocialName(e.target.value); setSocialError(''); }}
                darkMode={dark}
                required
              />
              <FloatingInput
                id="social-email"
                label="Email Address"
                type="email"
                icon={Mail}
                value={socialEmail}
                onChange={e => { setSocialEmail(e.target.value); setSocialError(''); }}
                darkMode={dark}
                required
              />
              {socialError && <p className="text-xs text-red-400 pl-1">{socialError}</p>}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-black text-sm transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
                style={{ background: 'linear-gradient(135deg,#C9A84C,#E8D080)', color: '#0D1740' }}
              >
                Continue as {socialName.trim() || socialModal + ' User'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
