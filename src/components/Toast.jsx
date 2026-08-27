import { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

let idSeq = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const showToast = useCallback((message, { type = 'info', duration = 3600 } = {}) => {
    const id = ++idSeq
    setToasts((t) => [...t, { id, message, type }])
    if (duration > 0) setTimeout(() => remove(id), duration)
    return id
  }, [remove])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[min(92vw,380px)]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast flex items-start gap-3 rounded-xl bg-white border border-sand-200 shadow-card px-4 py-3"
          >
            <span className="mt-0.5 shrink-0">
              {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-ok" />}
              {t.type === 'warn' && <AlertTriangle className="w-5 h-5 text-warn" />}
              {t.type === 'info' && <Info className="w-5 h-5 text-brand-600" />}
            </span>
            <p className="text-sm text-brand-800 leading-snug flex-1">{t.message}</p>
            <button
              onClick={() => remove(t.id)}
              className="text-brand-400 hover:text-brand-700 transition"
              aria-label="关闭"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast 必须在 ToastProvider 内使用')
  return ctx
}
