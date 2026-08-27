import { useData } from '../data/DataContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts'
import { Database, Cloud, Radio, Users, Sprout, TrendingUp } from 'lucide-react'

export default function DataCenter() {
  const { stats, sensors, farmers } = useData()

  const cropData = [
    { name: '水稻', value: 420, color: '#059669' },
    { name: '辣椒', value: 180, color: '#dc2626' },
    { name: '柑橘', value: 150, color: '#f59e0b' },
    { name: '茶叶', value: 85, color: '#7c3aed' },
    { name: '其他', value: 57, color: '#6b7280' }
  ]

  const yieldData = [
    { month: '3月', 早稻: 0, 中稻: 0, 晚稻: 0, 蔬菜: 120 },
    { month: '4月', 早稻: 0, 中稻: 0, 晚稻: 0, 蔬菜: 180 },
    { month: '5月', 早稻: 0, 中稻: 0, 晚稻: 0, 蔬菜: 220 },
    { month: '6月', 早稻: 0, 中稻: 0, 晚稻: 0, 蔬菜: 280 },
    { month: '7月', 早稻: 980, 中稻: 0, 晚稻: 0, 蔬菜: 320 },
    { month: '8月', 早稻: 0, 中稻: 850, 晚稻: 0, 蔬菜: 290 }
  ]

  const radarData = [
    { subject: '土壤肥力', A: 85, fullMark: 100 },
    { subject: '水分条件', A: 78, fullMark: 100 },
    { subject: '气象适宜', A: 72, fullMark: 100 },
    { subject: '病虫害风险', A: 65, fullMark: 100 },
    { subject: '市场行情', A: 88, fullMark: 100 },
    { subject: '技术覆盖', A: 90, fullMark: 100 }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Database className="w-6 h-6 text-emerald-600" /> 数据中心</h1>
        <p className="text-gray-500 mt-1">全村农业数据统计与分析</p>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {[
          { label: '数据总量', value: '1.2GB', icon: Database, color: 'blue' },
          { label: '气象数据', value: '365天', icon: Cloud, color: 'cyan' },
          { label: '传感器数据', value: '24节点', icon: Radio, color: 'emerald' },
          { label: '农户数据', value: stats.totalFarmers + '户', icon: Users, color: 'purple' },
          { label: '作物种类', value: '8种', icon: Sprout, color: 'amber' },
          { label: '数据上报率', value: '98.5%', icon: TrendingUp, color: 'green' }
        ].map((s, i) => (
          <div key={i} className="card p-4">
            <s.icon className={`w-8 h-8 text-${s.color}-500 mb-2`} />
            <div className="text-xs text-gray-500">{s.label}</div>
            <div className="text-xl font-bold text-gray-900 mt-1">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">作物种植面积分布（亩）</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={cropData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({name, value}) => `${name} ${value}`}>
                {cropData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">月度产量趋势（斤/亩）</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={yieldData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip />
              <Legend />
              <Bar dataKey="早稻" fill="#059669" radius={[4,4,0,0]} />
              <Bar dataKey="中稻" fill="#0891b2" radius={[4,4,0,0]} />
              <Bar dataKey="晚稻" fill="#7c3aed" radius={[4,4,0,0]} />
              <Bar dataKey="蔬菜" fill="#f59e0b" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-gray-900 mb-4">综合生产条件雷达图</h3>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <PolarRadiusAxis angle={30} domain={[0, 100]} />
            <Radar name="当前评分" dataKey="A" stroke="#059669" fill="#059669" fillOpacity={0.3} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
