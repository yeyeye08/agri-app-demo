import { useState } from 'react'
import { useData } from '../data/DataContext'
import SensorMap from '../components/SensorMap'
import { Wifi, WifiOff, AlertTriangle, Battery, Thermometer, Droplets, RefreshCw, Mountain } from 'lucide-react'

export default function Monitoring() {
  const { sensors } = useData()
  const [selected, setSelected] = useState(sensors[0])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">共享监测</h1>
          <p className="text-gray-500 mt-1">田间传感器实时数据监控</p>
        </div>
        <button className="btn btn-primary"><RefreshCw className="w-4 h-4" /> 刷新数据</button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '在线节点', value: sensors.filter(s => s.status === 'online').length, icon: '🟢', total: sensors.length },
          { label: '告警节点', value: sensors.filter(s => s.status === 'warning').length, icon: '🟡', total: sensors.length },
          { label: '离线节点', value: sensors.filter(s => s.status === 'offline').length, icon: '⚪', total: sensors.length },
          { label: '平均电量', value: Math.round(sensors.filter(s => s.battery).reduce((a, b) => a + b.battery, 0) / sensors.filter(s => s.battery).length), icon: '🔋', total: '%' }
        ].map((s, i) => (
          <div key={i} className="card p-4">
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="text-2xl font-bold mt-1">{s.value}<span className="text-sm text-gray-400 font-normal">/{s.total}</span></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <SensorMap />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">节点详情</h3>
          {selected && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selected.status === 'online' ? 'bg-emerald-100 text-emerald-600' : selected.status === 'warning' ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-500'}`}>
                  {selected.status === 'online' ? <Wifi className="w-5 h-5" /> : selected.status === 'warning' ? <AlertTriangle className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{selected.name}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    {selected.id} · {selected.crop} · <Mountain className="w-3 h-3" />海拔{selected.altitude}m · {selected.lastUpdate}
                  </div>
                </div>
              </div>
              {selected.status !== 'offline' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-center gap-1 text-orange-600 text-xs mb-1"><Thermometer className="w-3 h-3" /> 温度</div>
                      <div className="text-xl font-bold text-orange-700">{selected.temp}°C</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-1 text-blue-600 text-xs mb-1"><Droplets className="w-3 h-3" /> 湿度</div>
                      <div className="text-xl font-bold text-blue-700">{selected.humidity}%</div>
                    </div>
                    {selected.ph && (
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="text-purple-600 text-xs mb-1">pH值</div>
                        <div className="text-xl font-bold text-purple-700">{selected.ph}</div>
                      </div>
                    )}
                    <div className="p-3 bg-indigo-50 rounded-lg">
                      <div className="flex items-center gap-1 text-indigo-600 text-xs mb-1"><Mountain className="w-3 h-3" /> 海拔</div>
                      <div className="text-xl font-bold text-indigo-700">{selected.altitude}m</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-1 text-gray-600 text-xs mb-1"><Battery className="w-3 h-3" /> 电量</div>
                      <div className={`text-xl font-bold ${selected.battery > 50 ? 'text-emerald-600' : selected.battery > 20 ? 'text-amber-600' : 'text-red-600'}`}>{selected.battery}%</div>
                    </div>
                  </div>
                  {selected.altitude >= 500 && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                      ❄️ 高海拔监测点提示：该点海拔{selected.altitude}米，秋冬季节注意防霜冻，春季注意倒春寒。
                    </div>
                  )}
                  {selected.status === 'warning' && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
                      ⚠️ 该节点电量不足，请及时更换电池
                    </div>
                  )}
                </>
              )}
              {selected.status === 'offline' && (
                <div className="p-4 bg-gray-50 rounded-lg text-center text-gray-500 text-sm">
                  节点离线中，暂无实时数据
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">节点列表</h3>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">节点ID</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">名称</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">类型</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">作物</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">海拔</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">温度</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">湿度</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">电量</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">状态</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">更新时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sensors.map(s => (
              <tr key={s.id} onClick={() => setSelected(s)} className={`cursor-pointer hover:bg-emerald-50/50 ${selected?.id === s.id ? 'bg-emerald-50' : ''}`}>
                <td className="px-5 py-3 text-sm font-mono text-gray-600">{s.id}</td>
                <td className="px-5 py-3 text-sm font-medium text-gray-900">{s.name}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{s.type === 'soil' ? '土壤' : '气象'}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{s.crop}</td>
                <td className="px-5 py-3 text-sm text-gray-600 flex items-center gap-1">
                  <Mountain className="w-3 h-3 text-indigo-500" />
                  {s.altitude}m
                </td>
                <td className="px-5 py-3 text-sm text-gray-900">{s.temp ? `${s.temp}°C` : '-'}</td>
                <td className="px-5 py-3 text-sm text-gray-900">{s.humidity ? `${s.humidity}%` : '-'}</td>
                <td className="px-5 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${s.battery > 50 ? 'bg-emerald-500' : s.battery > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{width: `${s.battery}%`}}></div>
                    </div>
                    <span className="text-xs text-gray-500">{s.battery}%</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${s.status === 'online' ? 'bg-emerald-100 text-emerald-700' : s.status === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.status === 'online' ? 'bg-emerald-500' : s.status === 'warning' ? 'bg-amber-500' : 'bg-gray-400'}`}></span>
                    {s.status === 'online' ? '在线' : s.status === 'warning' ? '告警' : '离线'}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-gray-500">{s.lastUpdate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
