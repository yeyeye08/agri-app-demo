import { useData } from '../data/DataContext'
import { MapPin, Wifi, WifiOff, AlertTriangle } from 'lucide-react'

export default function SensorMap() {
  const { sensors } = useData()
  const onlineCount = sensors.filter(s => s.status === 'online').length
  const warningCount = sensors.filter(s => s.status === 'warning').length
  const offlineCount = sensors.filter(s => s.status === 'offline').length

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">监测节点分布</h3>
        <div className="flex gap-4 text-sm">
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span> 在线 {onlineCount}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-500 rounded-full"></span> 告警 {warningCount}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-gray-400 rounded-full"></span> 离线 {offlineCount}</span>
        </div>
      </div>
      <div className="relative h-72 bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl overflow-hidden border border-emerald-200">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23059669\" fill-opacity=\"0.1\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700">
          🌾 黄花镇农田监测区域
        </div>
        {sensors.map((sensor, i) => {
          const positions = [
            { top: '20%', left: '30%' }, { top: '25%', left: '55%' }, { top: '45%', left: '25%' },
            { top: '50%', left: '15%' }, { top: '35%', left: '70%' }, { top: '65%', left: '35%' },
            { top: '40%', left: '45%' }, { top: '70%', left: '60%' }
          ]
          const pos = positions[i] || { top: '50%', left: '50%' }
          const statusColor = sensor.status === 'online' ? 'bg-emerald-500' : sensor.status === 'warning' ? 'bg-amber-500' : 'bg-gray-400'
          const StatusIcon = sensor.status === 'online' ? Wifi : sensor.status === 'warning' ? AlertTriangle : WifiOff
          return (
            <div key={sensor.id} className="absolute group" style={pos}>
              <div className={`w-8 h-8 ${statusColor} rounded-full flex items-center justify-center text-white shadow-lg animate-pulse cursor-pointer`}>
                <MapPin className="w-4 h-4" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
                  <div className="font-semibold mb-1">{sensor.name}</div>
                  <div className="text-gray-300">{sensor.crop} · 电量{sensor.battery}%</div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
            </div>
          )
        })}
        <div className="absolute bottom-4 right-4 flex flex-col gap-1">
          <button className="w-8 h-8 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 hover:bg-gray-50 font-bold">+</button>
          <button className="w-8 h-8 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 hover:bg-gray-50 font-bold">−</button>
        </div>
      </div>
    </div>
  )
}
