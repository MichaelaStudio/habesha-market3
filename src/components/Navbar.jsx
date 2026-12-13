import { useState, useRef, useEffect } from 'react';
import {
  Search, Sun, Moon, Bell, ShoppingCart, Heart,
  User, LogOut, Package, Menu, X,
} from 'lucide-react';

export default function Navbar({
  page, setPage,
  darkMode, toggleDark,
  currency, toggleCurrency,
  cartCount, wishCount, notifCount,
  user, onSignOut,
  onOpenCart, onOpenWish, onOpenNotif,
  searchQuery, setSearchQuery,
  onProductCategory,
}) {
  const [userOpen, setUserOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const userRef = useRef(null);
  const dark = darkMode;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (userRef.current && !userRef.current.contains(event.target)) setUserOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function goToPage(nextPage) {
    setPage(nextPage);
    setMobileOpen(false);
    setUserOpen(false);
  }

  function goToCategory(category) {
    onProductCategory(category);
    setMobileOpen(false);
  }

  function submitSearch(event) {
    event.preventDefault();
    goToCategory('All');
  }

  const linkStyle = pageName => ({
    color: page === pageName ? '#E8D080' : '#F8F5EC',
  });

  return (
    <header className="sticky top-0 z-40 text-white shadow-lg">
      <div className="bg-[#111E52]">
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center gap-3 px-3 sm:px-5">
          <button
            type="button"
            className="flex shrink-0 items-center gap-2 rounded-md p-1 text-left hover:outline hover:outline-1 hover:outline-white"
            onClick={() => goToPage('Home')}
            aria-label="HabeshaMarket home"
          >
            <img src="/habesha-market-mark.png" alt="" className="h-10 w-10 object-contain" />
            <span className="hidden leading-none md:flex md:flex-col">
              <span className="text-sm font-black tracking-[0.12em]">HABESHA</span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.25em] text-[#E8D080]">MARKET</span>
            </span>
          </button>

          <form onSubmit={submitSearch} role="search" className="flex min-w-0 flex-1 overflow-hidden rounded-md bg-white focus-within:ring-2 focus-within:ring-[#C9A84C]">
            <label className="sr-only" htmlFor="market-search">Search HabeshaMarket</label>
            <input
              id="market-search"
              type="search"
              placeholder="Search HabeshaMarket"
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              className="min-w-0 flex-1 px-3 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-500"
            />
            <button type="submit" aria-label="Search" className="flex w-11 shrink-0 items-center justify-center bg-[#C9A84C] text-[#111E52] transition-colors hover:bg-[#E8D080]">
              <Search size={20} />
            </button>
          </form>

          <button
            type="button"
            onClick={toggleCurrency}
            className="hidden shrink-0 items-center gap-1 rounded-md p-2 text-xs font-bold hover:outline hover:outline-1 hover:outline-white lg:flex"
            title="Change currency"
          >
            <span>{currency}</span>
          </button>

          <div className="relative hidden shrink-0 lg:block" ref={userRef}>
            <button
              type="button"
              onClick={() => user ? setUserOpen(open => !open) : goToPage('SignIn')}
              className="rounded-md p-2 text-left leading-tight hover:outline hover:outline-1 hover:outline-white"
              aria-expanded={user ? userOpen : undefined}
            >
              <span className="block text-[10px] text-white/80">{user ? `Hello, ${user.name?.split(' ')[0] || 'there'}` : 'Hello, sign in'}</span>
              <span className="block whitespace-nowrap text-xs font-bold">Account & Lists</span>
            </button>
            {user && userOpen && (
              <div className={`absolute right-0 top-full mt-2 w-56 rounded-lg border p-2 shadow-xl ${dark ? 'border-coffee-600 bg-coffee-800' : 'border-coffee-200 bg-white text-coffee-900'}`}>
                <p className="px-3 py-2 text-sm font-bold">{user.name}</p>
                <p className="px-3 pb-2 text-xs opacity-70">{user.email}</p>
                <button type="button" onClick={() => goToPage('Orders')} className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm hover:bg-black/5">
                  <Package size={15} /> My Orders
                </button>
                <button type="button" onClick={() => { onSignOut(); setUserOpen(false); }} className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-red-500 hover:bg-black/5">
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => goToPage('Orders')}
            className="hidden shrink-0 rounded-md p-2 text-left leading-tight hover:outline hover:outline-1 hover:outline-white xl:block"
          >
            <span className="block text-[10px] text-white/80">Returns &</span>
            <span className="block whitespace-nowrap text-xs font-bold">Orders</span>
          </button>

          <button
            type="button"
            onClick={onOpenNotif}
            className="relative hidden rounded-md p-2 hover:outline hover:outline-1 hover:outline-white xl:block"
            aria-label="Notifications"
          >
            <Bell size={20} />
            {notifCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9A84C] px-1 text-[9px] font-bold text-[#111E52]">{notifCount > 9 ? '9+' : notifCount}</span>}
          </button>

          <button
            type="button"
            onClick={onOpenWish}
            className="relative hidden rounded-md p-2 hover:outline hover:outline-1 hover:outline-white xl:block"
            aria-label={`Wishlist${wishCount ? `, ${wishCount} items` : ''}`}
          >
            <Heart size={20} />
            {wishCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9A84C] px-1 text-[9px] font-bold text-[#111E52]">{wishCount > 9 ? '9+' : wishCount}</span>}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex shrink-0 items-center gap-1 rounded-md p-2 hover:outline hover:outline-1 hover:outline-white"
            aria-label={`Cart${cartCount ? `, ${cartCount} items` : ''}`}
          >
            <ShoppingCart size={23} />
            {cartCount > 0 && <span className="absolute left-[22px] top-0 text-xs font-black text-[#E8D080]">{cartCount > 9 ? '9+' : cartCount}</span>}
            <span className="hidden pt-3 text-xs font-bold xl:block">Cart</span>
          </button>

          <button
            type="button"
            className="rounded-md p-2 hover:outline hover:outline-1 hover:outline-white lg:hidden"
            onClick={() => goToPage(user ? 'Orders' : 'SignIn')}
            aria-label={user ? 'Account' : 'Sign in'}
          >
            <User size={19} />
          </button>
          <button
            type="button"
            className="rounded-md p-2 hover:outline hover:outline-1 hover:outline-white sm:hidden"
            onClick={() => setMobileOpen(open => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className="hidden items-center gap-1 overflow-x-auto bg-[#0D1740] px-4 py-1 sm:flex" aria-label="Main navigation">
        <button type="button" onClick={() => goToCategory('All')} className="flex shrink-0 items-center gap-1 rounded px-3 py-2 text-sm font-bold hover:outline hover:outline-1 hover:outline-[#C9A84C]">
          <Menu size={16} /> All
        </button>
        <button type="button" onClick={() => goToPage('Home')} style={linkStyle('Home')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">Home</button>
        <button type="button" onClick={() => goToCategory('All')} style={linkStyle('Products')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">Shop all</button>
        <button type="button" onClick={() => goToCategory('Cloth')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">Clothing</button>
        <button type="button" onClick={() => goToCategory('Food')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">Food</button>
        <button type="button" onClick={() => goToCategory('Coffee')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">Ethiopian coffee</button>
        <button type="button" onClick={() => goToPage('About')} style={linkStyle('About')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">About</button>
        {!user && <button type="button" onClick={() => goToPage('SignIn')} style={linkStyle('SignIn')} className="shrink-0 rounded px-3 py-2 text-sm hover:outline hover:outline-1 hover:outline-[#C9A84C]">Sign in</button>}
        <button type="button" onClick={toggleDark} className="ml-auto shrink-0 rounded px-3 py-2 hover:outline hover:outline-1 hover:outline-[#C9A84C]" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {dark ? <Sun size={17} className="text-[#E8D080]" /> : <Moon size={17} />}
        </button>
      </nav>

      {mobileOpen && (
        <nav className="border-t border-white/10 bg-[#0D1740] px-3 py-2 sm:hidden" aria-label="Mobile navigation">
          <button type="button" onClick={() => goToCategory('All')} className="block w-full rounded px-3 py-2 text-left text-sm font-bold hover:bg-white/10">Shop all</button>
          <button type="button" onClick={() => goToCategory('Cloth')} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Clothing</button>
          <button type="button" onClick={() => goToCategory('Food')} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Food</button>
          <button type="button" onClick={() => goToCategory('Coffee')} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Ethiopian coffee</button>
          <button type="button" onClick={() => { onOpenWish(); setMobileOpen(false); }} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Wishlist{wishCount > 0 ? ` (${wishCount})` : ''}</button>
          <button type="button" onClick={() => { onOpenNotif(); setMobileOpen(false); }} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Notifications</button>
          <button type="button" onClick={() => { toggleCurrency(); }} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Currency: {currency}</button>
          {!user && <button type="button" onClick={() => goToPage('SignIn')} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Sign in</button>}
          {user && <button type="button" onClick={() => { onSignOut(); setMobileOpen(false); }} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Sign out</button>}
          <button type="button" onClick={() => goToPage('Orders')} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">Returns & Orders</button>
          <button type="button" onClick={() => goToPage('About')} className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-white/10">About</button>
        </nav>
      )}
    </header>
  );
}
