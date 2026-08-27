import { useEffect } from 'react'

export default function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])

  const colors = {
    info: 'bg-gray-800',
    success: 'bg-emerald-600',
    error: 'bg-red-600',
    warn: 'bg-amber-500'
  }

  return (
    <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] ${colors[type]} text-white px-6 py-3 rounded-lg shadow-xl text-sm font-medium animate-bounce-in`}>
      {message}
    </div>
  )
}
