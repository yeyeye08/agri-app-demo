import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Monitoring from './pages/Monitoring'
import Farmers from './pages/Farmers'
import FarmerDetail from './pages/FarmerDetail'
import AIDecision from './pages/AIDecision'
import Market from './pages/Market'
import DataCenter from './pages/DataCenter'
import ServiceRecords from './pages/ServiceRecords'
import BusinessModel from './pages/BusinessModel'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="monitoring" element={<Monitoring />} />
        <Route path="farmers" element={<Farmers />} />
        <Route path="farmers/:id" element={<FarmerDetail />} />
        <Route path="ai" element={<AIDecision />} />
        <Route path="market" element={<Market />} />
        <Route path="data" element={<DataCenter />} />
        <Route path="services" element={<ServiceRecords />} />
        <Route path="business" element={<BusinessModel />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
