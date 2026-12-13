import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() { setVisible(window.scrollY > 400); }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 right-6 z-[180] w-11 h-11 rounded-2xl flex items-center justify-center shadow-xl transition-all hover:scale-110 hover:shadow-gold-500/30 animate-bounce-in"
      style={{ background: 'linear-gradient(135deg,#E0B44C,#C99A30)', color: '#1A0F0A' }}
      aria-label="Scroll to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
