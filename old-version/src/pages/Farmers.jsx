import { useState } from 'react'
import { useData } from '../data/DataContext'
import { Search, Plus, Eye, Phone, MapPin, Sprout, Calendar, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Farmers() {
  const { farmers } = useData()
  const [search, setSearch] = useState('')
  const [groupFilter, setGroupFilter] = useState('all')

  const groups = [...new Set(farmers.map(f => f.group))]
  const filtered = farmers.filter(f => {
    const matchSearch = f.name.includes(search) || f.phone.includes(search)
    const matchGroup = groupFilter === 'all' || f.group === groupFilter
    return matchSearch && matchGroup
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">农户档案</h1>
          <p className="text-gray-500 mt-1">共 {farmers.length} 户注册农户</p>
        </div>
        <button className="btn btn-primary"><Plus className="w-4 h-4" /> 添加农户</button>
      </div>

      <div className="card p-5">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input className="input pl-10" placeholder="搜索农户姓名或电话..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="input w-40" value={groupFilter} onChange={e => setGroupFilter(e.target.value)}>
            <option value="all">全部村组</option>
            {groups.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {filtered.map(f => (
          <div key={f.id} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-2xl">{f.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900">{f.name}</div>
                <div className="text-sm text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3" /> {f.phone}</div>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600"><MapPin className="w-4 h-4 text-gray-400" /> {f.group}</div>
              <div className="flex items-center gap-2 text-gray-600"><Sprout className="w-4 h-4 text-gray-400" /> {f.area}亩 · {f.crops.join('、')}</div>
              <div className="flex items-center gap-2 text-gray-600"><Calendar className="w-4 h-4 text-gray-400" /> 入社 {f.joinDate}</div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-500">服务 <span className="text-emerald-600 font-semibold">{f.services}</span> 次</span>
              <Link to={`/farmers/${f.id}`} className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
                查看详情 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
