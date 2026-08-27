import { NavLink, useLocation, useNavigate } from 'react-router-dom'

const tabs = [
  { to: '/home', label: '天气', emoji: '🌤' },
  { to: '/market', label: '市场', emoji: '💰' },
  { to: '/news', label: '资讯', emoji: '📰' },
  { to: '/plant', label: '种植', emoji: '🌱' },
  { to: '/ai', label: '小智', emoji: '🎙', highlight: true },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const isAIPage = location.pathname === '/ai'

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 border-t shadow-[0_-4px_20px_-8px_rgba(0,0,0,0.1)]
      ${isAIPage ? 'bg-brand-800/95 backdrop-blur-sm border-white/10' : 'bg-white border-sand-200'}`}>
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2 safe-bottom">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.to || (tab.to === '/home' && location.pathname === '/')
          if (tab.highlight) {
            return (
              <button
                key={tab.to}
                onClick={() => navigate(tab.to)}
                className="flex flex-col items-center justify-center -mt-6"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition shadow-lg
                  ${isActive ? 'bg-white text-brand-700 mic-pulse' : 'bg-brand-500 text-white'}`}>
                  <span>{tab.emoji}</span>
                </div>
                <span className={`mt-1 text-sm font-medium ${isActive ? (isAIPage ? 'text-white' : 'text-brand-700') : (isAIPage ? 'text-white/70' : 'text-gray-500')}`}>
                  {tab.label}
                </span>
              </button>
            )
          }
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className="flex flex-col items-center justify-center py-1 px-3 min-w-[60px]"
            >
              <span className={`text-2xl mb-0.5 transition ${isActive ? 'scale-110' : 'opacity-70'}`}>
                {tab.emoji}
              </span>
              <span className={`text-sm font-medium ${isActive ? (isAIPage ? 'text-white' : 'text-brand-700') : (isAIPage ? 'text-white/70' : 'text-gray-500')}`}>
                {tab.label}
              </span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
