import { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

const icons = {
  success: <CheckCircle size={16} className="text-[#34d399]" />,
  error: <XCircle size={16} className="text-[#f87171]" />,
  info: <Info size={16} className="text-[#6c63ff]" />,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
  }, [])

  const remove = (id) => setToasts(prev => prev.filter(t => t.id !== id))

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
        {toasts.map(t => (
          <div
            key={t.id}
            className="flex items-center gap-3 px-4 py-3 bg-[#1a1a2e] border border-[#2d2d4a] rounded-xl shadow-lg min-w-64 animate-in"
          >
            {icons[t.type]}
            <span className="text-sm text-[#e2e8f0] flex-1">{t.message}</span>
            <button onClick={() => remove(t.id)} className="text-[#94a3b8] hover:text-[#e2e8f0]">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
