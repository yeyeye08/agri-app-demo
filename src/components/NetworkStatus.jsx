import { useState, useEffect } from 'react'
import { Wifi, WifiOff, Cloud, Download } from 'lucide-react'

export default function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [showOffline, setShowOffline] = useState(false)
  const [showInstall, setShowInstall] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [cached, setCached] = useState(false)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      setShowOffline(false)
    }
    const handleOffline = () => {
      setIsOnline(false)
      setShowOffline(true)
    }
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    if ('caches' in window) {
      caches.has('tianxiaozhi-v1').then(has => setCached(has))
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstall(true)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
    }
  }, [])

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        setShowInstall(false)
      }
      setDeferredPrompt(null)
    }
  }

  if (showInstall) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[60] bg-emerald-600 text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          <span className="text-sm">添加到手机桌面，离线也能使用</span>
        </div>
        <div className="flex gap-2">
          <button onClick={handleInstall} className="px-3 py-1 bg-white text-emerald-700 rounded text-sm font-medium">
            添加
          </button>
          <button onClick={() => setShowInstall(false)} className="px-3 py-1 text-white/80 text-sm">
            稍后
          </button>
        </div>
      </div>
    )
  }

  if (showOffline) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[60] bg-amber-600 text-white px-4 py-2 flex items-center justify-center gap-2">
        <WifiOff className="w-4 h-4" />
        <span className="text-sm">当前处于离线模式，已加载缓存数据，功能可正常使用</span>
      </div>
    )
  }

  return null
}
