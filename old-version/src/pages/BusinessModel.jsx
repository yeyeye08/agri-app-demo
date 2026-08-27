import { Building2, Users, Radio, Headphones, ShoppingBag, TrendingUp, DollarSign } from 'lucide-react'

export default function BusinessModel() {
  const stakeholders = [
    { icon: Users, name: '普通农户', benefits: ['免费基础气象服务', '低成本土壤监测', '市场价格信息', 'AI农事建议'], color: 'emerald' },
    { icon: Building2, name: '合作社/村集体', benefits: ['数据大屏展示', '统一管理后台', '服务记录追踪', '农户档案管理'], color: 'blue' },
    { icon: ShoppingBag, name: '收购商/企业', benefits: ['产地直连信息', '作物产量预测', '品质数据溯源', '供需对接'], color: 'amber' },
    { icon: Headphones, name: '农技服务商', benefits: ['精准服务派单', '农户需求对接', '服务记录数字化', '信用评价体系'], color: 'purple' }
  ]

  const revenue = [
    { name: '硬件设备销售', desc: '共享监测节点设备', pct: 35 },
    { name: 'SaaS服务费', desc: '合作社/企业年度订阅', pct: 30 },
    { name: '农技服务抽成', desc: '对接服务佣金', pct: 20 },
    { name: '数据增值服务', desc: '产业分析报告', pct: 15 }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Building2 className="w-6 h-6 text-emerald-600" /> 商业模式</h1>
        <p className="text-gray-500 mt-1">南方丘陵小农户共享农业决策服务平台</p>
      </div>

      <div className="card p-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <h2 className="text-xl font-bold mb-4">🌾 核心价值主张</h2>
        <p className="text-lg opacity-90 leading-relaxed">
          针对南方丘陵地区小农户分散经营、监测成本高的痛点，通过"共享监测节点+AI决策+社会化服务"模式，
          让小农户以极低的成本享受精准农业技术服务，解决"最后一公里"的农技推广难题。
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">🎯 多方利益相关者</h2>
        <div className="grid grid-cols-4 gap-4">
          {stakeholders.map((s, i) => (
            <div key={i} className="card p-5">
              <div className={`w-12 h-12 bg-${s.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                <s.icon className={`w-6 h-6 text-${s.color}-600`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">{s.name}</h3>
              <ul className="space-y-2">
                {s.benefits.map((b, j) => (
                  <li key={j} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span> {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><DollarSign className="w-5 h-5 text-emerald-600" /> 收入结构</h2>
          <div className="space-y-4">
            {revenue.map((r, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <div>
                    <span className="font-medium text-gray-900">{r.name}</span>
                    <span className="text-sm text-gray-500 ml-2">{r.desc}</span>
                  </div>
                  <span className="font-semibold text-emerald-600">{r.pct}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" style={{width: `${r.pct}%`}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-600" /> 数据架构</h2>
          <div className="space-y-3">
            {[
              { num: 1, title: '感知层', desc: '共享土壤/气象传感器节点，低成本组网' },
              { num: 2, title: '网络层', desc: 'LoRa/NB-IoT低功耗广域通信，覆盖丘陵地区' },
              { num: 3, title: '平台层', desc: '云端数据存储、AI模型推理、决策引擎' },
              { num: 4, title: '应用层', desc: '农户小程序、管理后台、农技人员APP' }
            ].map((l, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">{l.num}</div>
                <div>
                  <div className="font-medium text-gray-900">{l.title}</div>
                  <div className="text-sm text-gray-500">{l.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">🚀 项目愿景</h2>
        <div className="grid grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <div className="text-4xl mb-3">🌱</div>
            <div className="text-2xl font-bold text-emerald-600 mb-2">让小农户</div>
            <p className="text-gray-600">也能用得起、用得好精准农业技术</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">🔗</div>
            <div className="text-2xl font-bold text-blue-600 mb-2">打通链条</div>
            <p className="text-gray-600">连接农户、合作社、收购商、服务商</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">📈</div>
            <div className="text-2xl font-bold text-amber-600 mb-2">降本增收</div>
            <p className="text-gray-600">降低生产成本，提高产量和销售收入</p>
          </div>
        </div>
      </div>
    </div>
  )
}
