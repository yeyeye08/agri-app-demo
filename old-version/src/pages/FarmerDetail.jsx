import { useParams, Link } from 'react-router-dom'
import { useData } from '../data/DataContext'
import { ArrowLeft, Phone, MapPin, Sprout, Calendar, FileText, Volume2 } from 'lucide-react'
import { speak } from '../utils/speech'
import { generateDecision } from '../utils/decision'

export default function FarmerDetail() {
  const { id } = useParams()
  const { farmers, weather, market } = useData()
  const farmer = farmers.find(f => f.id === id)

  if (!farmer) return <div>农户不存在</div>

  const mainCrop = farmer.crops[0]
  const decision = generateDecision({ ...farmer, crop: mainCrop }, weather, market)

  return (
    <div className="space-y-6">
      <Link to="/farmers" className="inline-flex items-center gap-1 text-gray-600 hover:text-gray-900">
        <ArrowLeft className="w-4 h-4" /> 返回农户列表
      </Link>

      <div className="card p-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center text-4xl">{farmer.avatar}</div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{farmer.name}</h1>
            <div className="flex gap-6 mt-3 text-sm text-gray-600">
              <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {farmer.phone}</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {farmer.group}</span>
              <span className="flex items-center gap-1"><Sprout className="w-4 h-4" /> {farmer.area}亩</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {farmer.joinDate}入社</span>
            </div>
            <div className="mt-3 flex gap-2">
              {farmer.crops.map(c => <span key={c} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">{c}</span>)}
            </div>
          </div>
          <button className="btn btn-primary"><Phone className="w-4 h-4" /> 联系农户</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">🤖 AI 今日农事建议（{mainCrop}）</h3>
              <button onClick={() => speak(decision.speechText)} className="text-sm text-emerald-600 flex items-center gap-1">
                <Volume2 className="w-4 h-4" /> 语音播报
              </button>
            </div>
            <div className="space-y-3">
              {decision.decisions.map((d, i) => (
                <div key={i} className={`p-4 rounded-lg flex items-start gap-3 ${
                  d.type === 'warning' ? 'bg-amber-50 border border-amber-200' :
                  d.type === 'action' ? 'bg-blue-50 border border-blue-200' :
                  d.type === 'market' ? 'bg-orange-50 border border-orange-200' :
                  d.type === 'ok' ? 'bg-emerald-50 border border-emerald-200' :
                  'bg-gray-50 border border-gray-200'
                }`}>
                  <span className="text-xl">{d.icon}</span>
                  <p className={`text-sm ${
                    d.type === 'warning' ? 'text-amber-800' :
                    d.type === 'action' ? 'text-blue-800' :
                    d.type === 'market' ? 'text-orange-800' :
                    d.type === 'ok' ? 'text-emerald-800' :
                    'text-gray-800'
                  }`}>{d.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><FileText className="w-5 h-5" /> 服务记录</h3>
            {farmer.serviceHistory.length > 0 ? (
              <div className="space-y-3">
                {farmer.serviceHistory.map((s, i) => (
                  <div key={i} className="flex gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 w-24 flex-shrink-0">{s.date}</div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{s.type}</div>
                      <div className="text-sm text-gray-600">{s.content}</div>
                    </div>
                    <div className="text-sm text-gray-500">{s.staff}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">暂无服务记录</div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 mb-3">服务统计</h3>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-gray-500">累计服务</span><span className="font-bold text-gray-900">{farmer.services} 次</span></div>
              <div className="flex justify-between"><span className="text-gray-500">技术指导</span><span className="font-medium">{farmer.serviceHistory.filter(s => s.type.includes('技术')).length} 次</span></div>
              <div className="flex justify-between"><span className="text-gray-500">土壤检测</span><span className="font-medium">{farmer.serviceHistory.filter(s => s.type.includes('检测')).length} 次</span></div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 mb-3">快捷操作</h3>
            <div className="space-y-2">
              <button className="w-full btn btn-outline text-sm">📋 记录服务</button>
              <button className="w-full btn btn-outline text-sm">📞 电话联系</button>
              <button className="w-full btn btn-outline text-sm">🧪 预约检测</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
