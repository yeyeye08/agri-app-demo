import { useNavigate } from 'react-router-dom'
import { MapPin, ArrowLeft, Type, Mountain } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { userInfo } from '../data/mockData'

export default function TopBar({ title, showBack = false, transparent = false }) {
  const navigate = useNavigate()
  const { largeFont, toggleLargeFont } = useApp()

  return (
    <header className={`sticky top-0 z-40 ${transparent ? 'bg-transparent' : 'bg-sand-100/95 backdrop-blur-sm'} px-4 py-3`}>
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBack ? (
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 text-brand-700" />
            </button>
          ) : (
            <div className="flex items-center gap-1 text-brand-700">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">{userInfo.locationShort}</span>
              <span className="flex items-center gap-0.5 text-xs text-gray-500 ml-1">
                <Mountain className="w-3.5 h-3.5" />
                {userInfo.altitude}m
              </span>
            </div>
          )}
        </div>

        {title && !showBack && (
          <h1 className="text-lg font-bold text-brand-800">{title}</h1>
        )}

        <button
          onClick={toggleLargeFont}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition
            ${largeFont ? 'bg-brand-600 text-white' : 'bg-white text-brand-700 border border-sand-200'}`}
        >
          <Type className="w-4 h-4" />
          <span>A{largeFont ? 'A' : '⁺'}</span>
        </button>
      </div>
    </header>
  )
}
