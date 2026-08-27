import { MapPin, Bell, User } from 'lucide-react'
import { useData } from '../data/DataContext'

export default function Header() {
  const { weather, stats } = useData()
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <MapPin className="w-5 h-5 text-emerald-600" />
        <span className="text-sm font-medium text-gray-700">{weather.village}</span>
        <span className="text-2xl">{weather.today.icon}</span>
        <span className="text-sm text-gray-600">{weather.today.condition} {weather.today.tempLow}~{weather.today.tempHigh}℃</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-gray-500">在线节点: <span className="text-emerald-600 font-semibold">{stats.onlineNodes}/{stats.monitoredNodes}</span></span>
        <button className="relative p-2 hover:bg-gray-100 rounded-lg">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">管理员</span>
        </div>
      </div>
    </header>
  )
}
