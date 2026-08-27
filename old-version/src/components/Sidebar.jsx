import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Radio, Users, Sparkles, TrendingUp, Database, FileText, Building2 } from 'lucide-react'

const menu = [
  { to: '/', icon: LayoutDashboard, label: '村级总览' },
  { to: '/monitoring', icon: Radio, label: '共享监测' },
  { to: '/farmers', icon: Users, label: '农户档案' },
  { to: '/ai', icon: Sparkles, label: 'AI决策' },
  { to: '/market', icon: TrendingUp, label: '市场行情' },
  { to: '/data', icon: Database, label: '数据中心' },
  { to: '/services', icon: FileText, label: '服务记录' },
  { to: '/business', icon: Building2, label: '商业模式' }
]

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 bg-white border-r border-gray-100 flex flex-col z-40">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white text-xl">🌾</div>
          <div>
            <div className="font-bold text-gray-900">晓香农</div>
            <div className="text-xs text-gray-500">共享农业决策平台</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
        {menu.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-100">
        <div className="text-xs text-gray-400 text-center">v1.0 演示版</div>
      </div>
    </aside>
  )
}
