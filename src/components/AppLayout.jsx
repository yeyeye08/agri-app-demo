import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'
import TopBar from './TopBar'
import NetworkStatus from './NetworkStatus'

export default function AppLayout() {
  const location = useLocation()
  const isAIPage = location.pathname === '/ai'

  return (
    <div className={`min-h-screen pb-24 ${isAIPage ? 'bg-gradient-to-b from-brand-600 to-brand-800' : 'bg-sand-100'}`}>
      <NetworkStatus />
      {!isAIPage && <TopBar />}
      <main className={isAIPage ? '' : 'max-w-lg mx-auto px-4'}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
