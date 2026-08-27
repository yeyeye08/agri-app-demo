import { useNavigate } from 'react-router-dom'
import { Mic, Volume2, ChevronRight, CloudRain, Thermometer, Droplets } from 'lucide-react'
import TopBar from '../components/TopBar'
import { userInfo, weatherData, marketData, newsData, todayTopCards, cropRecommendations } from '../data/mockData'
import { speak } from '../utils/speech'

const toneStyles = {
  ok: 'bg-ok/10 border-ok/20',
  warn: 'bg-warn/10 border-warn/20',
  risk: 'bg-risk/10 border-risk/20',
  brand: 'bg-brand-50 border-brand-200',
}

const toneIconBg = {
  ok: 'bg-ok text-white',
  warn: 'bg-warn text-white',
  risk: 'bg-risk text-white',
  brand: 'bg-brand-600 text-white',
}

export default function Home() {
  const navigate = useNavigate()
  const today = weatherData.today
  const hotNews = newsData.find(n => n.important) || newsData[0]
  const topCrop = cropRecommendations[0]
  const pepper = marketData.find(m => m.id === 'pepper')

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 9) return '早上好'
    if (hour < 12) return '上午好'
    if (hour < 14) return '中午好'
    if (hour < 18) return '下午好'
    return '晚上好'
  }

  const handleSpeakCard = (text) => {
    speak(text)
  }

  return (
    <div className="pb-4">
      {/* 问候语 */}
      <div className="pt-2 pb-4">
        <p className="text-gray-500 text-base">{userInfo.locationShort}</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-900 mt-1">
          {getGreeting()}，{userInfo.name}
        </h1>
        <p className="text-lg text-brand-700 mt-1">今天这样安排 👇</p>
      </div>

      {/* 一键问AI - 大麦克风 */}
      <button
        onClick={() => navigate('/ai')}
        className="w-full card-pad bg-gradient-to-br from-brand-600 to-brand-700 text-white border-0 mb-6 flex items-center justify-between"
      >
        <div className="text-left">
          <p className="text-xl font-bold">🎙 按住说话，问晓香农</p>
          <p className="text-white/80 mt-1 text-base">"明天会不会下雨？"</p>
          <p className="text-white/80 text-base">"辣椒今天多少钱？"</p>
        </div>
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mic-pulse">
          <Mic className="w-8 h-8" />
        </div>
      </button>

      {/* 3张最重要的卡片 */}
      <div className="space-y-4 mb-6">
        {todayTopCards.map((card) => (
          <div
            key={card.id}
            className={`card-pad border-2 ${toneStyles[card.tone]} animate-pop`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 ${toneIconBg[card.tone]}`}>
                {card.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-brand-900">{card.title}</h3>
                <p className="text-lg text-brand-700 font-medium mt-0.5">{card.subtitle}</p>
                <p className="text-base text-gray-600 mt-1">{card.detail}</p>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => handleSpeakCard(card.title + '。' + card.detail)}
                    className="btn-ghost text-sm py-2 px-3 min-h-0"
                  >
                    <Volume2 className="w-4 h-4" /> 听建议
                  </button>
                  <button
                    onClick={() => navigate(card.actionTarget)}
                    className="btn-brand text-sm py-2 px-3 min-h-0"
                  >
                    {card.action} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 今日天气概览 */}
      <div className="card-pad mb-4" onClick={() => navigate('/weather')}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-brand-800">今日天气</h2>
          <span className="text-sm text-brand-600 flex items-center">
            详情 <ChevronRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-5xl">🌦</span>
            <div>
              <p className="text-2xl font-bold">{today.tempLow}° ~ {today.tempHigh}°</p>
              <p className="text-base text-gray-600">{today.condition} · 降雨{today.rainProb}%</p>
            </div>
          </div>
          <div className="flex gap-4 text-center">
            <div>
              <Droplets className="w-6 h-6 text-blue-500 mx-auto" />
              <p className="text-sm text-gray-500 mt-1">湿度</p>
              <p className="font-bold">{today.humidity}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* 今日行情 */}
      <div className="card-pad mb-4" onClick={() => navigate('/market')}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-brand-800">今日行情</h2>
          <span className="text-sm text-brand-600 flex items-center">
            更多 <ChevronRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{pepper.emoji}</span>
            <div>
              <p className="font-bold text-lg">{pepper.name}</p>
              <p className={`text-base ${pepper.trend === 'up' ? 'text-ok' : pepper.trend === 'down' ? 'text-risk' : 'text-gray-500'}`}>
                {pepper.trend === 'up' ? '↑' : pepper.trend === 'down' ? '↓' : '→'} {pepper.change > 0 ? '+' : ''}{pepper.change.toFixed(2)}元
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="num-big text-brand-700">{pepper.price.toFixed(2)}</p>
            <p className="text-sm text-gray-500">元/斤</p>
          </div>
        </div>
      </div>

      {/* 重要政策新闻 */}
      <div className="card-pad mb-4" onClick={() => navigate('/news')}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-brand-800">重要消息</h2>
          <span className="text-sm text-brand-600 flex items-center">
            更多 <ChevronRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-start gap-3">
          <span className="chip bg-red-100 text-risk text-xs mt-0.5">重要</span>
          <div className="flex-1">
            <p className="font-bold text-base">{hotNews.title}</p>
            <p className="text-gray-600 mt-1 text-sm leading-relaxed">{hotNews.summary}</p>
            <p className="text-xs text-gray-400 mt-2">{hotNews.source} · {hotNews.time}</p>
          </div>
        </div>
      </div>

      {/* 推荐种植 */}
      <div className="card-pad" onClick={() => navigate('/plant')}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-brand-800">推荐种植</h2>
          <span className="text-sm text-brand-600 flex items-center">
            详情 <ChevronRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-4xl">{topCrop.emoji}</span>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-bold text-lg">{topCrop.name}</p>
              <span className="chip bg-ok/10 text-ok text-sm">适合度 {topCrop.score}%</span>
            </div>
            <p className="text-gray-600 text-sm mt-1 leading-relaxed">{topCrop.reason}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
