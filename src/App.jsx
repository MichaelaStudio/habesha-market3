import { useState, useEffect, useCallback } from 'react';

import Navbar          from './components/Navbar.jsx';
import ToastContainer  from './components/Toast.jsx';
import CartDrawer      from './components/CartDrawer.jsx';
import NotifDrawer     from './components/NotifDrawer.jsx';
import WishlistDrawer  from './components/WishlistDrawer.jsx';
import QuickViewModal  from './components/QuickViewModal.jsx';
import CheckoutModal   from './components/CheckoutModal.jsx';
import Footer          from './components/Footer.jsx';
import ScrollToTop     from './components/ScrollToTop.jsx';

import HomePage     from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import SignInPage   from './pages/SignInPage.jsx';
import AboutPage    from './pages/AboutPage.jsx';
import OrdersPage   from './pages/OrdersPage.jsx';

// localStorage helpers
function ls(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

// Seed default notifications
const DEFAULT_NOTIFS = [
  { id: 'n1', icon: '☕', title: 'New harvest arrived', message: 'Yirgacheffe Grade 1 - 2026 single-origin crop now in stock.', time: '2 hours ago', read: false },
  { id: 'n2', icon: '👗', title: 'Restock alert', message: 'Imperial Gold & Olive Cross Kemis restocked in sizes S-XL.', time: '5 hours ago', read: false },
  { id: 'n3', icon: '✨', title: 'Welcome to HabeshaMarket', message: 'Discover authentic Ethiopian goods from artisan cooperatives.', time: 'Today', read: true },
];

export default function App() {
  // Theme
  const [darkMode,  setDarkMode]  = useState(() => ls('hm_dark', true));
  const [currency,  setCurrency]  = useState(() => ls('hm_curr', 'ETB'));

  // Routing
  const [page,          setPage]          = useState('Home');
  const [productCat,    setProductCat]    = useState('All');
  const [searchQuery,   setSearchQuery]   = useState('');

  // Auth
  const [user, setUser] = useState(() => ls('hm_user', null));

  // Cart
  const [cart, setCart] = useState(() => ls('hm_cart', []));

  // Wishlist
  const [wishlist, setWishlist] = useState(() => ls('hm_wish', []));

  // Notifications
  const [notifications, setNotifications] = useState(() => ls('hm_notifs', DEFAULT_NOTIFS));

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Drawers / Modals
  const [cartOpen,     setCartOpen]     = useState(false);
  const [wishOpen,     setWishOpen]     = useState(false);
  const [notifOpen,    setNotifOpen]    = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Persist to localStorage on change
  useEffect(() => { lsSet('hm_dark',   darkMode);      document.documentElement.classList.toggle('dark', darkMode); }, [darkMode]);
  useEffect(() => { lsSet('hm_curr',   currency);     }, [currency]);
  useEffect(() => { lsSet('hm_cart',   cart);         }, [cart]);
  useEffect(() => { lsSet('hm_wish',   wishlist);     }, [wishlist]);
  useEffect(() => { lsSet('hm_notifs', notifications);}, [notifications]);

  // Toast helper
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, message, type }]);
  }, []);
  const removeToast = useCallback(id => setToasts(t => t.filter(x => x.id !== id)), []);

  // Cart helpers
  function addToCart(product, qty = 1, selectedSize = '') {
    const size = selectedSize || '';
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id && i.selectedSize === size);
      if (existing) {
        return prev.map(i => i.id === product.id && i.selectedSize === size
          ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...product, qty, selectedSize: size }];
    });
    addToast(product.name.substring(0, 30) + '... added to bag', 'cart');
  }

  function updateCartQty(id, selectedSize, newQty) {
    if (newQty < 1) { removeFromCart(id, selectedSize); return; }
    setCart(prev => prev.map(i => i.id === id && i.selectedSize === selectedSize ? { ...i, qty: newQty } : i));
  }

  function removeFromCart(id, selectedSize) {
    setCart(prev => prev.filter(i => !(i.id === id && i.selectedSize === selectedSize)));
    addToast('Item removed from bag', 'info');
  }

  // Wishlist helpers
  function toggleWish(product) {
    setWishlist(prev => {
      const isIn = prev.some(w => w.id === product.id);
      if (isIn) {
        addToast('Removed from wishlist', 'wish');
        return prev.filter(w => w.id !== product.id);
      }
      addToast(product.name.substring(0, 30) + '... saved to wishlist', 'wish');
      return [...prev, product];
    });
  }

  // Notification helpers
  function markAllRead() { setNotifications(n => n.map(x => ({ ...x, read: true }))); }
  const unreadCount = notifications.filter(n => !n.read).length;

  // Page navigation
  function goToProductCategory(cat) {
    setProductCat(cat);
    setPage('Products');
  }

  // Checkout complete
  function handleOrderComplete(order) {
    setCart([]);
    setCartOpen(false);
    const newNotif = {
      id:      'order_' + order.id,
      icon:    '📦',
      title:   'Test Order Saved',
      message: 'Demo order #' + order.id + ' saved. No payment was processed.',
      time:    'Just now',
      read:    false,
    };
    setNotifications(n => [newNotif, ...n]);
    addToast('Demo order #' + order.id + ' saved', 'success');
  }

  // Sign out
  function signOut() {
    localStorage.removeItem('hm_user');
    setUser(null);
    setPage('Home');
    addToast('Signed out successfully', 'info');
  }

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  // Redirect to products if search is active
  useEffect(() => {
    if (searchQuery && page === 'Home') setPage('Products');
  }, [searchQuery, page]);

  // Apply theme class to <html> on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // Page background
  const pageBg = darkMode ? 'bg-coffee-900' : 'bg-coffee-100';

  return (
    <div className={`min-h-screen ${pageBg} transition-colors duration-300`}>
      {/* Navbar */}
      <Navbar
        page={page}
        setPage={setPage}
        darkMode={darkMode}
        toggleDark={() => setDarkMode(d => !d)}
        currency={currency}
        toggleCurrency={() => setCurrency(c => c === 'ETB' ? 'USD' : 'ETB')}
        cartCount={cartCount}
        wishCount={wishlist.length}
        notifCount={unreadCount}
        user={user}
        onSignOut={signOut}
        onOpenCart={() => setCartOpen(true)}
        onOpenWish={() => setWishOpen(true)}
        onOpenNotif={() => setNotifOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onProductCategory={goToProductCategory}
      />

      {/* Main Page */}
      <main>
        {page === 'Home' && (
          <HomePage
            darkMode={darkMode}
            currency={currency}
            onProductCategory={goToProductCategory}
            onQuickView={setQuickProduct}
            onAddToCart={addToCart}
            onToggleWish={toggleWish}
            wishlist={wishlist}
          />
        )}

        {page === 'Products' && (
          <ProductsPage
            darkMode={darkMode}
            currency={currency}
            initialCategory={productCat}
            searchQuery={searchQuery}
            onQuickView={setQuickProduct}
            onAddToCart={addToCart}
            onToggleWish={toggleWish}
            wishlist={wishlist}
          />
        )}

        {(page === 'SignIn' || page === 'Register') && (
          <SignInPage
            darkMode={darkMode}
            mode={page === 'Register' ? 'register' : 'signin'}
            onNavigate={setPage}
            onAuth={u => { setUser(u); setPage('Home'); }}
            addToast={addToast}
          />
        )}

        {page === 'About' && (
          <AboutPage
            darkMode={darkMode}
            onProductCategory={goToProductCategory}
          />
        )}

        {page === 'Orders' && (
          <OrdersPage
            darkMode={darkMode}
            currency={currency}
            onProductCategory={goToProductCategory}
          />
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        darkMode={darkMode}
        currency={currency}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        open={wishOpen}
        onClose={() => setWishOpen(false)}
        wishlist={wishlist}
        onRemove={id => { setWishlist(w => w.filter(x => x.id !== id)); addToast('Removed from wishlist', 'wish'); }}
        onAddToCart={prod => { addToCart(prod, 1, prod.sizes?.[0]); }}
        darkMode={darkMode}
        currency={currency}
      />

      {/* Notifications Drawer */}
      <NotifDrawer
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={notifications}
        onMarkAllRead={markAllRead}
        darkMode={darkMode}
      />

      {/* Quick View Modal */}
      {quickProduct && (
        <QuickViewModal
          product={quickProduct}
          darkMode={darkMode}
          currency={currency}
          onClose={() => setQuickProduct(null)}
          onAddToCart={addToCart}
          onToggleWish={toggleWish}
          isWished={wishlist.some(w => w.id === quickProduct.id)}
        />
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <CheckoutModal
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          cart={cart}
          user={user}
          darkMode={darkMode}
          currency={currency}
          onOrderComplete={handleOrderComplete}
        />
      )}

      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Footer */}
      {page !== 'SignIn' && page !== 'Register' && (
        <Footer
          darkMode={darkMode}
          setPage={setPage}
          onProductCategory={goToProductCategory}
        />
      )}

      {/* Scroll to top */}
      <ScrollToTop />
    </div>
  );
}
