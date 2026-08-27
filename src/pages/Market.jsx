import { useState, useEffect } from 'react'
import { Search, Phone, TrendingUp, TrendingDown, Minus, MapPin, Clock, ChevronRight, Volume2 } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { marketData, buyers } from '../data/mockData'
import { speak } from '../utils/speech'
import { useApp } from '../context/AppContext'

export default function Market() {
  const { highlightCrop } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCrop, setSelectedCrop] = useState(marketData[0])
  const [selectedYear, setSelectedYear] = useState('2026')
  const [showBuyerPhone, setShowBuyerPhone] = useState(null)

  useEffect(() => {
    if (highlightCrop) {
      const crop = marketData.find(c => c.id === highlightCrop)
      if (crop) setSelectedCrop(crop)
    }
  }, [highlightCrop])

  const filteredCrops = marketData.filter(c =>
    c.name.includes(searchTerm)
  )

  const handleSpeakPrice = () => {
    const text = `今天${selectedCrop.name}平均收购价${selectedCrop.price}元${selectedCrop.unit.includes('斤') ? '每斤' : ''}，比昨天${selectedCrop.change >= 0 ? '涨了' : '跌了'}${Math.abs(selectedCrop.change).toFixed(2)}元。${selectedCrop.advice}`
    speak(text)
  }

  const TrendIcon = selectedCrop.trend === 'up' ? TrendingUp : selectedCrop.trend === 'down' ? TrendingDown : Minus
  const trendColor = selectedCrop.trend === 'up' ? 'text-ok' : selectedCrop.trend === 'down' ? 'text-risk' : 'text-gray-500'
  const trendBg = selectedCrop.trend === 'up' ? 'bg-ok/10' : selectedCrop.trend === 'down' ? 'bg-risk/10' : 'bg-gray-100'

  const years = ['2023', '2024', '2025', '2026']

  return (
    <div className="pb-4">
      {/* 页面标题 */}
      <div className="pt-2 pb-4">
        <h1 className="text-2xl font-bold text-brand-900">今天卖多少钱？</h1>
      </div>

      {/* 搜索框 */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="搜索：辣椒、水稻、柑橘..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input pl-12"
        />
      </div>

      {/* 作物选择 */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 hide-scrollbar -mx-4 px-4">
        {filteredCrops.map((crop) => (
          <button
            key={crop.id}
            onClick={() => setSelectedCrop(crop)}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition
              ${selectedCrop.id === crop.id ? 'bg-brand-600 text-white' : 'bg-white text-brand-700 border border-sand-200'}`}
          >
            <span className="text-xl">{crop.emoji}</span>
            <span>{crop.name}</span>
          </button>
        ))}
      </div>

      {/* 今日价格大卡片 */}
      <div className="card-pad mb-4 bg-gradient-to-br from-brand-50 to-white border-brand-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{selectedCrop.emoji}</span>
            <span className="text-xl font-bold">{selectedCrop.name}</span>
          </div>
          <button onClick={handleSpeakPrice} className="btn-ghost text-sm py-2 px-3 min-h-0">
            <Volume2 className="w-4 h-4" /> 听价格
          </button>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-gray-500 text-base">今日参考收购价</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="num-big text-brand-700">{selectedCrop.price.toFixed(2)}</span>
              <span className="text-gray-500 text-lg">{selectedCrop.unit}</span>
            </div>
          </div>
          <div className={`px-3 py-2 rounded-xl ${trendBg}`}>
            <div className={`flex items-center gap-1 ${trendColor} font-bold text-lg`}>
              <TrendIcon className="w-5 h-5" />
              <span>{selectedCrop.change >= 0 ? '+' : ''}{selectedCrop.changePercent.toFixed(1)}%</span>
            </div>
            <p className="text-sm text-gray-600">比昨天{selectedCrop.change >= 0 ? '涨' : '跌'}{Math.abs(selectedCrop.change).toFixed(2)}元</p>
          </div>
        </div>

        <div className={`mt-4 p-3 rounded-xl ${trendBg}`}>
          <p className={`${trendColor} font-medium`}>💡 {selectedCrop.advice}</p>
        </div>
      </div>

      {/* 近7天价格折线图 */}
      <div className="card-pad mb-4">
        <h2 className="text-lg font-bold text-brand-800 mb-3">近7天价格走势</h2>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={selectedCrop.history7d} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ece8da" />
              <XAxis dataKey="date" tick={{ fontSize: 14 }} stroke="#888" />
              <YAxis domain={['dataMin - 0.1', 'dataMax + 0.1']} tick={{ fontSize: 14 }} stroke="#888" />
              <Tooltip
                contentStyle={{ fontSize: '16px', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                formatter={(value) => [`${value.toFixed(2)} 元`, '价格']}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#2f5b3d"
                strokeWidth={3}
                dot={{ fill: '#2f5b3d', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 历年价格 */}
      <div className="card-pad mb-4">
        <h2 className="text-lg font-bold text-brand-800 mb-3">近几年价格参考</h2>
        <div className="flex gap-2 mb-4">
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-4 py-2 rounded-xl font-medium transition min-h-0
                ${selectedYear === year ? 'bg-brand-600 text-white' : 'bg-sand-100 text-brand-700'}`}
            >
              {year}年
            </button>
          ))}
        </div>
        {selectedCrop.historyYears[selectedYear] && (
          <div className="space-y-2">
            <div className="flex justify-between items-center p-3 bg-sand-50 rounded-xl">
              <span className="text-gray-600">全年均价</span>
              <span className="font-bold text-lg">{selectedCrop.historyYears[selectedYear].avg} 元/斤</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-sand-50 rounded-xl">
              <span className="text-gray-600">价格区间</span>
              <span className="font-bold text-lg">{selectedCrop.historyYears[selectedYear].range} 元/斤</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-sand-50 rounded-xl">
              <span className="text-gray-600">走势特点</span>
              <span className="font-bold text-lg">{selectedCrop.historyYears[selectedYear].trend}</span>
            </div>
          </div>
        )}

        {/* 明年预测 */}
        {selectedYear === '2026' && (
          <div className="mt-4 p-4 bg-brand-50 border border-brand-200 rounded-xl">
            <p className="font-bold text-brand-800 text-lg">🤖 AI明年行情参考（2027年）</p>
            <div className="mt-2 space-y-1">
              <p className="text-brand-700">预测区间：<span className="font-bold">{selectedCrop.forecast2027.range} 元/斤</span></p>
              <p className="text-brand-700">趋势判断：<span className="font-bold">{selectedCrop.forecast2027.trend}</span></p>
              <p className="text-sm text-brand-600 mt-2">{selectedCrop.forecast2027.note}</p>
            </div>
            <p className="text-xs text-gray-500 mt-3">⚠️ AI预测仅供种植经营参考，不代表未来实际成交价格。</p>
          </div>
        )}
      </div>

      {/* 附近收购商 */}
      <div className="card-pad">
        <h2 className="text-lg font-bold text-brand-800 mb-1">附近有人收 📍</h2>
        <p className="text-sm text-gray-500 mb-4">演示数据 · 真实版将加入实名认证和信用评分</p>

        <div className="space-y-4">
          {buyers.map((buyer) => {
            const buysOurCrop = buyer.buys.includes(selectedCrop.name)
            return (
              <div key={buyer.id} className={`p-4 rounded-xl border-2 ${buysOurCrop ? 'border-brand-200 bg-brand-50/50' : 'border-sand-200 bg-white'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg">{buyer.name}</h3>
                      {buyer.verified && <span className="chip bg-ok/10 text-ok text-xs">已认证</span>}
                    </div>
                    <p className="text-gray-600 mt-1">收购：{buyer.buys.join(' / ')}</p>
                    <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{buyer.distance}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{buyer.updated}</span>
                    </div>
                    <div className="mt-2">
                      <p className="text-xl font-bold text-brand-700">{buyer.priceRange}</p>
                      <p className="text-sm text-gray-500">{buyer.priceNote}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => setShowBuyerPhone(showBuyerPhone === buyer.id ? null : buyer.id)}
                    className="btn-ghost flex-1"
                  >
                    {showBuyerPhone === buyer.id ? (
                      <span className="font-bold text-lg">{buyer.phone}</span>
                    ) : (
                      <>
                        <Phone className="w-5 h-5" /> 打电话
                      </>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
