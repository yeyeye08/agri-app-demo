import { createContext, useContext, useState } from 'react'
import { weatherData, villageStats, sensorNodes, farmers, marketData, serviceRecords, newsData } from './mockData'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [data] = useState({
    weather: weatherData,
    stats: villageStats,
    sensors: sensorNodes,
    farmers: farmers,
    market: marketData,
    services: serviceRecords,
    news: newsData
  })
  return <DataContext.Provider value={data}>{children}</DataContext.Provider>
}

export function useData() {
  return useContext(DataContext)
}
