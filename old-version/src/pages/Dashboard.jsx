import { useData } from '../data/DataContext'
import StatCard from '../components/StatCard'
import SensorMap from '../components/SensorMap'
import VoiceAssistant from '../components/VoiceAssistant'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { stats, weather, market, sensors, news } = useData()
  const navigate = useNavigate()

  const priceTrend = Object.entries(market.prices).map(([crop, data]) => ({ name: crop, price: data.current, change: data.change }))
  const weatherTrend = weather.forecast.map(f => ({ date: f.date, 高: f.high, 低: f.low }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">村级总览</h1>
        <p className="text-gray-500 mt-1">{weather.village} · 实时数据概览</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="注册农户" value={stats.totalFarmers} unit="户" icon="👨‍🌾" sub={`种植面积 ${stats.totalArea} 亩`} tone="emerald" />
        <StatCard label="监测节点" value={stats.onlineNodes} unit={`/${stats.monitoredNodes}`} icon="📡" sub={`在线率 ${Math.round(stats.onlineNodes/stats.monitoredNodes*100)}%`} tone="blue" />
        <StatCard label="今日服务" value={stats.todayServices} unit="次" icon="🛠" sub={`累计服务 ${stats.serviceCount} 次`} tone="amber" />
        <StatCard label="平均亩产" value={stats.avgYield} unit="斤" icon="🌾" sub="较去年 +5.2%" tone="purple" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <SensorMap />
        </div>
        <div>
          <VoiceAssistant embedded onNavigate={navigate} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">未来7天温度趋势</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weatherTrend}>
              <defs>
                <linearGradient id="high" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/></linearGradient>
                <linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip />
              <Area type="monotone" dataKey="高" stroke="#f59e0b" fill="url(#high)" strokeWidth={2} />
              <Area type="monotone" dataKey="低" stroke="#3b82f6" fill="url(#low)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">今日收购价</h3>
          <div className="space-y-3">
            {priceTrend.map(item => (
              <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-800">{item.name}</span>
                <div className="text-right">
                  <span className="font-bold text-gray-900">¥{item.price}</span>
                  <span className={`ml-2 text-sm ${item.change >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {item.change >= 0 ? '↑' : '↓'}{Math.abs(item.change)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-gray-900 mb-4">农业资讯</h3>
        <div className="grid grid-cols-2 gap-4">
          {news.slice(0, 4).map((n, i) => (
            <div key={i} className="p-4 border border-gray-100 rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 cursor-pointer transition">
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">{n.category}</span>
                <span>{n.source}</span>
              </div>
              <div className="font-medium text-gray-900 mb-1">{n.title}</div>
              <div className="text-sm text-gray-500 line-clamp-2">{n.summary}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
