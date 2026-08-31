import { AlertTriangle, CheckCircle, Info, X, XCircle } from 'lucide-react'
import { createContext, useCallback, useContext, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }, [])

  const remove = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), [])

  const config = {
    success: { icon: <CheckCircle size={15} />, iconColor: '#10B981', bar: '#10B981' },
    error:   { icon: <XCircle    size={15} />, iconColor: '#EF4444', bar: '#EF4444' },
    warning: { icon: <AlertTriangle size={15} />, iconColor: '#F59E0B', bar: '#F59E0B' },
    info:    { icon: <Info       size={15} />, iconColor: '#3B82F6', bar: '#3B82F6' },
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div style={{
        position: 'fixed', bottom: 20, right: 20,
        zIndex: 100, display: 'flex', flexDirection: 'column',
        gap: 8, maxWidth: 340, width: '100%',
        pointerEvents: 'none',
      }}>
        {toasts.map(t => {
          const c = config[t.type] || config.info
          return (
            <div key={t.id} className="animate-fade-in" style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: 10,
              boxShadow: '0 4px 16px rgba(15,23,42,0.10)',
              padding: '11px 14px',
              fontSize: 13,
              color: '#374151',
              pointerEvents: 'auto',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Left accent */}
              <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0,
                width: 3, background: c.bar, borderRadius: '10px 0 0 10px',
              }} />
              <span style={{ color: c.iconColor, flexShrink: 0, display: 'flex', marginLeft: 4 }}>
                {c.icon}
              </span>
              <span style={{ flex: 1, lineHeight: 1.4 }}>{t.message}</span>
              <button
                onClick={() => remove(t.id)}
                style={{
                  border: 'none', background: 'transparent',
                  color: '#CBD5E1', cursor: 'pointer',
                  display: 'flex', alignItems: 'center',
                  padding: 2, borderRadius: 4,
                  transition: 'color 0.15s',
                  flexShrink: 0,
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#64748B'}
                onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
              >
                <X size={13} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
