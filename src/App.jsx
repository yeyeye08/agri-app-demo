import { Routes, Route, Navigate } from 'react-router-dom'
import { ToastProvider } from './components/Toast'
import { AppProvider } from './context/AppContext'
import AppLayout from './components/AppLayout'
import Home from './pages/Home'
import Weather from './pages/Weather'
import Market from './pages/Market'
import News from './pages/News'
import Plant from './pages/Plant'
import AIAssistant from './pages/AIAssistant'
import { warmUpVoices } from './utils/speech'

// 预热语音
warmUpVoices()

export default function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="weather" element={<Weather />} />
            <Route path="market" element={<Market />} />
            <Route path="news" element={<News />} />
            <Route path="plant" element={<Plant />} />
            <Route path="ai" element={<AIAssistant />} />
          </Route>
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </AppProvider>
    </ToastProvider>
  )
}
