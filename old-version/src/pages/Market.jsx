import { useData } from '../data/DataContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Phone, MapPin, Star, RefreshCw } from 'lucide-react'

export default function Market() {
  const { market } = useData()
  const crops = Object.entries(market.prices)

  const chartData = crops[0][1].history.map((_, i) => {
    const day = {}
    crops.forEach(([name, data]) => { day[name] = data.history[i] })
    day.day = `D${i+1}`
    return day
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">市场行情</h1>
          <p className="text-gray-500 mt-1">更新时间：{market.lastUpdate}</p>
        </div>
        <button className="btn btn-outline"><RefreshCw className="w-4 h-4" /> 刷新行情</button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {crops.map(([name, data]) => (
          <div key={name} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-gray-900">{name}</span>
              <span className={`flex items-center gap-0.5 text-sm font-medium ${data.change >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                {data.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {data.change >= 0 ? '+' : ''}{data.change}%
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900">¥{data.current}<span className="text-sm text-gray-500 font-normal">/{data.unit.split('/')[1]}</span></div>
            <div className="text-xs text-gray-400 mt-1">7天前：¥{data.weekAgo}</div>
            <div className="mt-4 h-16">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.history.map((v, i) => ({ v, i }))}>
                  <Line type="monotone" dataKey="v" stroke={data.change >= 0 ? '#ef4444' : '#22c55e'} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">7天价格走势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip />
              {crops.map(([name], i) => {
                const colors = ['#059669', '#dc2626', '#f59e0b', '#7c3aed', '#0891b2', '#db2777']
                return <Line key={name} type="monotone" dataKey={name} stroke={colors[i]} strokeWidth={2} dot={{r: 3}} />
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">附近收购商</h3>
          <div className="space-y-3">
            {market.buyers.map((b, i) => (
              <div key={i} className="p-4 border border-gray-100 rounded-lg hover:border-emerald-200 transition">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{b.name}</div>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {b.distance}</span>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {b.rating}</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{b.contact}</div>
                  </div>
                  <button className="btn btn-primary text-sm py-2"><Phone className="w-4 h-4" /> 联系</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
