import { useEffect } from 'react';
import { CheckCircle, X, ShoppingBag, Heart, Info } from 'lucide-react';

const ICONS = {
  success: CheckCircle,
  cart:    ShoppingBag,
  wish:    Heart,
  info:    Info,
};

export default function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none">
      {toasts.map(t => (
        <Toast key={t.id} toast={t} onRemove={() => removeToast(t.id)} />
      ))}
    </div>
  );
}

function Toast({ toast, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(onRemove, 3500);
    return () => clearTimeout(timer);
  }, [onRemove]);

  const Icon = ICONS[toast.type] || CheckCircle;

  return (
    <div
      className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl min-w-[280px] max-w-[340px] animate-toast-in"
      style={{ background: 'linear-gradient(135deg,#26160E,#1A0F0A)', border: '1px solid #E0B44C55' }}
    >
      <span className="shrink-0" style={{ color: '#E0B44C' }}>
        <Icon size={18} />
      </span>
      <p className="flex-1 text-sm font-medium" style={{ color: '#FBF6EE' }}>{toast.message}</p>
      <button
        onClick={onRemove}
        className="shrink-0 p-1 rounded-lg hover:bg-white/10 transition-colors"
        style={{ color: '#E0B44C' }}
      >
        <X size={14} />
      </button>
    </div>
  );
}
