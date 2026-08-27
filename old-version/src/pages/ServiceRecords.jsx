import { useState } from 'react'
import { useData } from '../data/DataContext'
import { FileText, Search, Filter, CheckCircle, Clock, Phone } from 'lucide-react'

export default function ServiceRecords() {
  const { services } = useData()
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = services.filter(s => statusFilter === 'all' || s.status === statusFilter)

  const statusConfig = {
    'completed': { label: '已完成', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
    'in-progress': { label: '进行中', color: 'bg-blue-100 text-blue-700', icon: Clock }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-6 h-6 text-emerald-600" /> 服务记录</h1>
        <p className="text-gray-500 mt-1">共记录 {services.length} 次农业服务</p>
      </div>

      <div className="card p-5">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input className="input pl-10" placeholder="搜索农户或服务内容..." />
          </div>
          <div className="flex gap-2">
            {['all', 'completed', 'in-progress'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${statusFilter === s ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {s === 'all' ? '全部' : statusConfig[s].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">服务编号</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">日期</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">农户</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">服务类型</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">服务内容</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">服务人员</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">状态</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-500">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(s => {
              const cfg = statusConfig[s.status]
              const StatusIcon = cfg.icon
              return (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 text-sm font-mono text-gray-600">{s.id}</td>
                  <td className="px-5 py-4 text-sm text-gray-900">{s.date}</td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-900">{s.farmer}</td>
                  <td className="px-5 py-4"><span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700">{s.type}</span></td>
                  <td className="px-5 py-4 text-sm text-gray-600 max-w-xs truncate">{s.content}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{s.staff}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                      <StatusIcon className="w-3 h-3" /> {cfg.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"><Phone className="w-4 h-4" /></button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '本月服务', value: 48, unit: '次', change: '+12%' },
          { label: 'AI服务占比', value: 35, unit: '%', change: '+8%' },
          { label: '农户满意度', value: 96, unit: '%', change: '+2%' },
          { label: '平均响应', value: 2.5, unit: '小时', change: '-15%' }
        ].map((s, i) => (
          <div key={i} className="card p-5">
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-3xl font-bold text-gray-900">{s.value}</span>
              <span className="text-gray-500 text-sm">{s.unit}</span>
            </div>
            <div className="text-xs text-emerald-600 mt-1">{s.change} 较上月</div>
          </div>
        ))}
      </div>
    </div>
  )
}
