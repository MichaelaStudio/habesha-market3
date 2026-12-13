import { X, Bell, BellOff, Check } from 'lucide-react';

export default function NotifDrawer({ open, onClose, notifications, onMarkAllRead, darkMode }) {
  const dark = darkMode;
  const unread = notifications.filter(n => !n.read).length;
  return (
    <>
      {open && <div className="drawer-overlay" onClick={onClose} />}
      <div className={`fixed top-0 right-0 h-full z-[150] w-full max-w-sm flex flex-col shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'} ${dark ? 'bg-coffee-800' : 'bg-white'}`}
        style={{ borderLeft: '1px solid #E0B44C30' }}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E0B44C30' }}>
          <div className="flex items-center gap-2">
            <Bell size={20} style={{ color: '#E0B44C' }} />
            <h2 className={`font-black text-lg ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>Notifications</h2>
            {unread > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#E0B44C', color: '#1A0F0A' }}>{unread}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {unread > 0 && (
              <button onClick={onMarkAllRead} className="p-2 rounded-xl text-xs hover:bg-gold-500/10 transition-colors flex items-center gap-1"
                style={{ color: '#E0B44C' }}>
                <Check size={14} /> All read
              </button>
            )}
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-gold-500/10 transition-colors">
              <X size={20} style={{ color: dark ? '#D4B896' : '#8B5E3C' }} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
              <BellOff size={48} style={{ color: '#4D2C1B' }} />
              <p className={`text-sm ${dark ? 'text-coffee-400' : 'text-coffee-500'}`}>No notifications yet</p>
            </div>
          ) : (
            notifications.map(n => (
              <div key={n.id} className={`p-3 rounded-xl transition-colors ${n.read
                ? (dark ? 'bg-coffee-700/40' : 'bg-coffee-50/60')
                : (dark ? 'bg-coffee-700' : 'bg-coffee-50')
              }`} style={{ borderLeft: n.read ? '2px solid #4D2C1B' : '2px solid #E0B44C' }}>
                <div className="flex items-start gap-2">
                  <span className="text-lg shrink-0">{n.icon || '🔔'}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{n.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{n.message}</p>
                    <p className="text-[10px] mt-1 opacity-50" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>{n.time}</p>
                  </div>
                  {!n.read && (
                    <div className="w-2 h-2 rounded-full shrink-0 mt-1" style={{ background: '#E0B44C' }} />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
