import { useState } from 'react'
import { Volume2, X, ChevronRight, Speaker } from 'lucide-react'
import { newsData, newsCategories } from '../data/mockData'
import { speak, stopSpeak } from '../utils/speech'

const categoryColors = {
  policy: 'bg-blue-100 text-blue-700',
  subsidy: 'bg-green-100 text-green-700',
  disaster: 'bg-red-100 text-red-700',
  market: 'bg-orange-100 text-orange-700',
  tech: 'bg-purple-100 text-purple-700',
}

export default function News() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedNews, setSelectedNews] = useState(null)
  const [speakingId, setSpeakingId] = useState(null)

  const filteredNews = activeCategory === 'all'
    ? newsData
    : newsData.filter(n => n.category === activeCategory)

  const handleSpeak = (news, e) => {
    e.stopPropagation()
    if (speakingId === news.id) {
      stopSpeak()
      setSpeakingId(null)
      return
    }
    stopSpeak()
    setSpeakingId(news.id)
    const text = `${news.source}消息：${news.title}。${news.summary}`
    speak(text, {
      onEnd: () => setSpeakingId(null),
    })
  }

  return (
    <div className="pb-4">
      {/* 页面标题 */}
      <div className="pt-2 pb-4">
        <h1 className="text-2xl font-bold text-brand-900">今天有什么新消息？</h1>
      </div>

      {/* 分类标签 */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 hide-scrollbar -mx-4 px-4">
        {newsCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full font-medium transition min-h-0
              ${activeCategory === cat.id
                ? 'bg-brand-600 text-white'
                : 'bg-white text-brand-700 border border-sand-200'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* 新闻列表 */}
      <div className="space-y-4">
        {filteredNews.map((news) => (
          <div
            key={news.id}
            className="card-pad cursor-pointer hover:border-brand-300 transition"
            onClick={() => setSelectedNews(news)}
          >
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {news.important && (
                    <span className="chip bg-red-100 text-risk text-xs">重要</span>
                  )}
                  <span className={`chip text-xs ${categoryColors[news.category]}`}>
                    {newsCategories.find(c => c.id === news.category)?.name}
                  </span>
                  <span className="text-xs text-gray-400">{news.source}</span>
                  <span className="text-xs text-gray-400">{news.time}</span>
                </div>
                <h3 className="font-bold text-lg text-brand-900 leading-snug">{news.title}</h3>
                <p className="text-gray-600 mt-2 text-base leading-relaxed">{news.summary}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-sand-100">
              <button
                onClick={(e) => handleSpeak(news, e)}
                className={`flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-full transition
                  ${speakingId === news.id ? 'bg-brand-600 text-white' : 'text-brand-600 bg-brand-50'}`}
              >
                <Volume2 className="w-4 h-4" />
                {speakingId === news.id ? '停止朗读' : '🔊 听新闻'}
              </button>
              <span className="text-sm text-brand-600 flex items-center">
                查看详情 <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 新闻详情弹窗 */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4" onClick={() => { setSelectedNews(null); stopSpeak(); setSpeakingId(null); }}>
          <div className="bg-white w-full max-w-md rounded-3xl p-6 max-h-[85vh] overflow-y-auto animate-pop" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                {selectedNews.important && (
                  <span className="chip bg-red-100 text-risk">重要</span>
                )}
                <span className={`chip ${categoryColors[selectedNews.category]}`}>
                  {newsCategories.find(c => c.id === selectedNews.category)?.name}
                </span>
              </div>
              <button
                onClick={() => { setSelectedNews(null); stopSpeak(); setSpeakingId(null); }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-sand-100 flex-shrink-0 ml-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-xl font-bold text-brand-900 leading-snug">{selectedNews.title}</h2>
            <p className="text-sm text-gray-500 mt-2">{selectedNews.source} · {selectedNews.time}</p>

            <div className="mt-4 p-4 bg-sand-50 rounded-xl">
              <p className="text-base font-medium text-brand-800">一句话看懂：</p>
              <p className="text-lg text-brand-900 mt-2 leading-relaxed">{selectedNews.summary}</p>
            </div>

            <button
              onClick={(e) => handleSpeak(selectedNews, e)}
              className={`w-full mt-4 ${speakingId === selectedNews.id ? 'btn-danger' : 'btn-brand'}`}
            >
              <Volume2 className="w-5 h-5" />
              {speakingId === selectedNews.id ? '停止朗读' : '🔊 朗读这条新闻'}
            </button>

            <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-700">
                ℹ️ 演示版新闻内容为模拟数据。真实版本将接入新华社、农业农村部、湖南省农业农村厅等权威来源。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
