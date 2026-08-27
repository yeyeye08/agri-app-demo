import { useState } from 'react'
import { Volume2, ChevronRight, X, Wind, Droplets, ThermometerSun, CloudRain, Mountain } from 'lucide-react'
import { weatherData, userInfo, getAltitudeAdvice } from '../data/mockData'
import { speak, stopSpeak } from '../utils/speech'

const weatherIcons = {
  sun: '☀️',
  cloud: '⛅',
  rain: '🌦️',
  heavy_rain: '🌧️',
  snow: '❄️',
}

const adviceToneBg = {
  ok: 'bg-ok/10 border-ok/30',
  warn: 'bg-warn/10 border-warn/30',
  risk: 'bg-risk/10 border-risk/30',
}

const adviceToneText = {
  ok: 'text-ok',
  warn: 'text-warn',
  risk: 'text-risk',
}

export default function Weather() {
  const [selectedDay, setSelectedDay] = useState(null)
  const [speaking, setSpeaking] = useState(false)

  const today = weatherData.today
  const { forecast, alerts, speechText } = weatherData
  const altitudeInfo = getAltitudeAdvice(userInfo.altitude)

  const handleSpeak = () => {
    if (speaking) {
      stopSpeak()
      setSpeaking(false)
      return
    }
    setSpeaking(true)
    speak(speechText, {
      onEnd: () => setSpeaking(false),
    })
  }

  return (
    <div className="pb-4">
      {/* 页面标题 */}
      <div className="pt-2 pb-4">
        <h1 className="text-2xl font-bold text-brand-900">今天适合干农活吗？</h1>
      </div>

      {/* 今日核心农事建议 */}
      <div className={`card-pad border-2 ${adviceToneBg[today.farmingAdvice.tone]} mb-6`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{today.farmingAdvice.icon}</span>
          <div>
            <h2 className="text-xl font-bold">{today.farmingAdvice.title}</h2>
            <p className="text-base text-gray-700 mt-1">{today.farmingAdvice.reason}</p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className={`chip ${adviceToneBg[today.farmingAdvice.tone]} ${adviceToneText[today.farmingAdvice.tone]}`}>
            💡 建议：{today.farmingAdvice.action}
          </div>
          <button
            onClick={handleSpeak}
            className={`btn ${speaking ? 'btn-danger' : 'btn-brand'}`}
          >
            <Volume2 className="w-5 h-5" />
            {speaking ? '停止' : '🔊 播放天气'}
          </button>
        </div>
      </div>

      {/* 极端天气预警 */}
      {alerts.length > 0 && (
        <div className="card-pad bg-warn/10 border-warn/30 border-2 mb-6">
          {alerts.map((alert, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-3xl">{alert.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-warn">{alert.title}</h3>
                <p className="text-base text-gray-700 mt-1">{alert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 未来7天天气 - 横向滚动 */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-brand-800 mb-3">未来7天天气</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar -mx-4 px-4">
          {forecast.map((day, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDay(day)}
              className={`flex-shrink-0 w-24 card p-3 text-center transition
                ${idx === 0 ? 'border-brand-500 border-2 bg-brand-50' : ''}`}
            >
              <p className="font-bold text-base">{day.day}</p>
              <p className="text-3xl my-2">{weatherIcons[day.icon] || '⛅'}</p>
              <p className="font-bold">{day.high}°</p>
              <p className="text-gray-500 text-sm">{day.low}°</p>
              <div className="mt-2 pt-2 border-t border-sand-200">
                <p className="text-blue-500 text-xs flex items-center justify-center gap-0.5">
                  <CloudRain className="w-3 h-3" />{day.rainProb}%
                </p>
              </div>
              <p className={`text-xs mt-1 font-medium ${adviceToneText[day.adviceTone]}`}>
                {day.advice}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* 今日详细参数 */}
      <div className="card-pad">
        <h2 className="text-lg font-bold text-brand-800 mb-4">今日详细天气</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-sand-50 rounded-xl">
            <ThermometerSun className="w-8 h-8 text-orange-500" />
            <div>
              <p className="text-sm text-gray-500">最高/最低</p>
              <p className="font-bold text-lg">{today.tempHigh}° / {today.tempLow}°</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-sand-50 rounded-xl">
            <Droplets className="w-8 h-8 text-blue-500" />
            <div>
              <p className="text-sm text-gray-500">湿度</p>
              <p className="font-bold text-lg">{today.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-sand-50 rounded-xl">
            <Wind className="w-8 h-8 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">风力</p>
              <p className="font-bold text-lg">{today.wind}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-sand-50 rounded-xl">
            <CloudRain className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">降雨概率</p>
              <p className="font-bold text-lg">{today.rainProb}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* 海拔与地势提示 */}
      <div className="card-pad bg-blue-50/50 border-blue-200/50 border mt-6">
        <div className="flex items-center gap-3 mb-3">
          <Mountain className="w-7 h-7 text-blue-600" />
          <div>
            <h2 className="text-lg font-bold text-gray-800">您地块的海拔：{userInfo.altitude}米</h2>
            <p className="text-sm text-gray-600">{altitudeInfo.name}（{altitudeInfo.range}）- {altitudeInfo.desc}</p>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-blue-100">
          <p className="font-medium text-gray-700 mb-2">📌 本地海拔农事提示：</p>
          <ul className="space-y-1.5">
            {altitudeInfo.advice.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 pt-3 border-t border-blue-100">
          <p className="text-sm text-gray-600">适合种植：<span className="font-medium text-blue-700">{altitudeInfo.suitableCrops.join('、')}</span></p>
        </div>
      </div>

      {/* 日期详情弹窗 */}
      {selectedDay && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4" onClick={() => setSelectedDay(null)}>
          <div className="bg-white w-full max-w-md rounded-3xl p-6 animate-pop" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{selectedDay.day} ({selectedDay.date})</h3>
              <button onClick={() => setSelectedDay(null)} className="w-10 h-10 flex items-center justify-center rounded-full bg-sand-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center py-4">
              <span className="text-7xl">{weatherIcons[selectedDay.icon] || '⛅'}</span>
              <p className="text-3xl font-bold mt-2">{selectedDay.low}° ~ {selectedDay.high}°</p>
              <p className="text-lg text-gray-600">{selectedDay.cond}</p>
            </div>

            <div className={`card p-4 border-2 ${adviceToneBg[selectedDay.adviceTone]} mb-4`}>
              <p className={`text-lg font-bold ${adviceToneText[selectedDay.adviceTone]}`}>
                💡 农事建议：{selectedDay.advice}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-sand-50 rounded-xl text-center">
                <Droplets className="w-6 h-6 text-blue-500 mx-auto" />
                <p className="text-sm text-gray-500 mt-1">湿度</p>
                <p className="font-bold text-lg">{selectedDay.humidity}%</p>
              </div>
              <div className="p-3 bg-sand-50 rounded-xl text-center">
                <CloudRain className="w-6 h-6 text-blue-600 mx-auto" />
                <p className="text-sm text-gray-500 mt-1">降雨概率</p>
                <p className="font-bold text-lg">{selectedDay.rainProb}%</p>
              </div>
            </div>

            {selectedDay.low <= 5 && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <p className="font-bold text-blue-800 text-lg">❄️ 霜冻风险提醒</p>
                <p className="text-blue-700 mt-1">夜间温度较低，请注意幼苗和果树防冻。</p>
              </div>
            )}

            {selectedDay.high >= 35 && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="font-bold text-red-800 text-lg">🔥 高温提醒</p>
                <p className="text-red-700 mt-1">温度较高，建议17点后再下田，注意防暑。</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
