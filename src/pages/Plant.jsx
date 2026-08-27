import { useState, useRef } from 'react'
import { MapPin, Camera, Volume2, X, ChevronRight, CheckCircle2, AlertTriangle, Upload, Mountain } from 'lucide-react'
import { cropRecommendations, aiRecognitionResult, userInfo, getAltitudeAdvice } from '../data/mockData'
import { speak, stopSpeak } from '../utils/speech'

export default function Plant() {
  const [locationSet, setLocationSet] = useState(true)
  const [selectedCrop, setSelectedCrop] = useState(null)
  const [showRecognition, setShowRecognition] = useState(false)
  const [recognizing, setRecognizing] = useState(false)
  const [recognitionResult, setRecognitionResult] = useState(null)
  const [speakingSteps, setSpeakingSteps] = useState(false)
  const fileInputRef = useRef(null)

  const altitudeInfo = getAltitudeAdvice(userInfo.altitude)

  // 根据海拔调整作物适合度
  const getAdjustedRecommendations = () => {
    return cropRecommendations.map(crop => {
      let adjustedScore = crop.score
      const zone = altitudeInfo
      // 高海拔适合：茶叶加分；低海拔适合：水稻加分；中海拔适合：辣椒加分
      if (zone.suitableCrops.includes(crop.name)) {
        adjustedScore = Math.min(99, adjustedScore + 3)
      } else if (userInfo.altitude > 800 && crop.name === '水稻') {
        adjustedScore = Math.max(60, adjustedScore - 10) // 高海拔种水稻扣分
      }
      return { ...crop, adjustedScore }
    }).sort((a, b) => b.adjustedScore - a.adjustedScore)
  }

  const adjustedCrops = getAdjustedRecommendations()

  const handleUseLocation = () => {
    setLocationSet(true)
  }

  const handleSpeakSteps = () => {
    if (!selectedCrop) return
    if (speakingSteps) {
      stopSpeak()
      setSpeakingSteps(false)
      return
    }
    setSpeakingSteps(true)
    const stepsText = selectedCrop.steps.map(s => `第${s.step}步，${s.title}：${s.desc}`).join('。')
    const text = `${selectedCrop.name}的种植方法：${stepsText}`
    speak(text, {
      onEnd: () => setSpeakingSteps(false),
    })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setRecognizing(true)
    setRecognitionResult(null)
    // 模拟AI识别延迟
    setTimeout(() => {
      setRecognizing(false)
      setRecognitionResult(aiRecognitionResult)
    }, 2000)
  }

  const handleOpenCamera = () => {
    fileInputRef.current?.click()
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-ok'
    if (score >= 80) return 'text-brand-600'
    if (score >= 70) return 'text-warn'
    return 'text-risk'
  }

  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-ok/10'
    if (score >= 80) return 'bg-brand-50'
    if (score >= 70) return 'bg-warn/10'
    return 'bg-risk/10'
  }

  return (
    <div className="pb-4">
      {/* 页面标题 */}
      <div className="pt-2 pb-4">
        <h1 className="text-2xl font-bold text-brand-900">我这块地适合种什么？</h1>
      </div>

      {/* 拍一拍问AI - 醒目按钮 */}
      <button
        onClick={() => setShowRecognition(true)}
        className="w-full card-pad bg-gradient-to-r from-brand-600 to-brand-700 text-white border-0 mb-6 flex items-center justify-between"
      >
        <div className="text-left">
          <p className="text-xl font-bold">📸 拍一拍，问晓香农</p>
          <p className="text-white/80 mt-1 text-base">作物病害、缺素问题一拍就知道</p>
        </div>
        <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
          <Camera className="w-7 h-7" />
        </div>
      </button>

      {/* 位置信息 */}
      {!locationSet ? (
        <div className="card-pad mb-6 text-center">
          <MapPin className="w-12 h-12 text-brand-500 mx-auto mb-3" />
          <p className="text-lg font-bold mb-2">请先设置您的位置</p>
          <p className="text-gray-600 mb-4">系统将根据当地气候土壤推荐适合的作物</p>
          <button onClick={handleUseLocation} className="btn-brand w-full">
            <MapPin className="w-5 h-5" /> 📍 使用当前位置
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-3 text-base text-brand-700">
            <MapPin className="w-5 h-5" />
            <span>当前位置：{userInfo.location}</span>
            <CheckCircle2 className="w-5 h-5 text-ok" />
          </div>
          <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
            <Mountain className="w-4 h-4" />
            <span>海拔 {userInfo.altitude} 米 · {altitudeInfo.name}</span>
          </div>

          {/* 推荐作物列表 */}
          <h2 className="text-lg font-bold text-brand-800 mb-3">为您推荐种植</h2>
          <div className="space-y-4 mb-6">
            {adjustedCrops.map((crop) => (
              <div
                key={crop.id}
                className="card-pad cursor-pointer hover:border-brand-300 transition"
                onClick={() => setSelectedCrop(crop)}
              >
                <div className="flex items-start gap-4">
                  <span className="text-5xl">{crop.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">{crop.name}</h3>
                      <div className={`text-right ${getScoreBg(crop.adjustedScore)} px-3 py-1 rounded-xl`}>
                        <span className={`text-2xl font-bold ${getScoreColor(crop.adjustedScore)}`}>{crop.adjustedScore}%</span>
                        <p className="text-xs text-gray-500">适合度</p>
                      </div>
                    </div>
                    <p className="text-gray-600 mt-1 text-base leading-relaxed">{crop.reason}</p>
                    <p className="text-sm text-brand-600 mt-2 flex items-center">
                      怎么种？ <ChevronRight className="w-4 h-4" />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 种植详情弹窗 */}
      {selectedCrop && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => { setSelectedCrop(null); stopSpeak(); setSpeakingSteps(false); }}>
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 max-h-[90vh] overflow-y-auto animate-pop" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-5xl">{selectedCrop.emoji}</span>
                <div>
                  <h2 className="text-2xl font-bold">{selectedCrop.name}</h2>
                  <p className="text-gray-500">{selectedCrop.season}</p>
                </div>
              </div>
              <button
                onClick={() => { setSelectedCrop(null); stopSpeak(); setSpeakingSteps(false); }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-sand-100 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleSpeakSteps}
              className={`w-full mb-6 ${speakingSteps ? 'btn-danger' : 'btn-brand'}`}
            >
              <Volume2 className="w-5 h-5" />
              {speakingSteps ? '停止朗读' : '🔊 听种植方法'}
            </button>

            <h3 className="text-lg font-bold text-brand-800 mb-4">种植步骤</h3>
            <div className="relative">
              {/* 时间轴竖线 */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-brand-200"></div>
              
              <div className="space-y-6">
                {selectedCrop.steps.map((step, idx) => (
                  <div key={step.step} className="relative flex gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg flex-shrink-0 z-10
                      ${idx === selectedCrop.steps.length - 1 ? 'bg-brand-600' : 'bg-brand-500'}`}>
                      {step.step}
                    </div>
                    <div className="flex-1 pt-2 pb-2">
                      <h4 className="text-lg font-bold text-brand-900">{step.title}</h4>
                      <p className="text-gray-600 mt-1 text-base leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 拍照识别弹窗 */}
      {showRecognition && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => { setShowRecognition(false); setRecognitionResult(null); setRecognizing(false); }}>
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 max-h-[90vh] overflow-y-auto animate-pop" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">📸 拍一拍，问晓香农</h2>
              <button
                onClick={() => { setShowRecognition(false); setRecognitionResult(null); setRecognizing(false); }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-sand-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleImageUpload}
            />

            {!recognitionResult && !recognizing && (
              <div className="text-center py-8">
                <div className="w-32 h-32 mx-auto bg-brand-50 rounded-full flex items-center justify-center mb-6">
                  <Camera className="w-16 h-16 text-brand-500" />
                </div>
                <p className="text-lg text-gray-600 mb-6">请上传作物照片，AI将帮您识别</p>
                <div className="space-y-3">
                  <button onClick={handleOpenCamera} className="btn-brand w-full">
                    <Camera className="w-5 h-5" /> 拍照识别
                  </button>
                  <button onClick={() => fileInputRef.current?.click()} className="btn-ghost w-full">
                    <Upload className="w-5 h-5" /> 从相册选择
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-6">Demo版本使用模拟识别结果</p>
              </div>
            )}

            {recognizing && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
                <p className="text-lg font-medium">AI正在识别中...</p>
                <p className="text-gray-500 mt-2">请稍候</p>
              </div>
            )}

            {recognitionResult && (
              <div>
                <div className="text-center mb-6">
                  <span className="text-7xl">{recognitionResult.emoji}</span>
                  <h3 className="text-2xl font-bold mt-2">{recognitionResult.crop}</h3>
                  <p className="text-gray-600 text-lg">
                    生长阶段：<span className="font-bold text-brand-700">{recognitionResult.stage}</span>
                  </p>
                  <p className="text-sm text-gray-400 mt-1">识别置信度：{recognitionResult.confidence}%</p>
                </div>

                <div className="space-y-3 mb-4">
                  {recognitionResult.issues.map((issue, i) => (
                    <div key={i} className={`p-4 rounded-xl flex items-start gap-3
                      ${issue.level === 'warn' ? 'bg-warn/10 border border-warn/30' : 'bg-ok/10 border border-ok/30'}`}>
                      {issue.level === 'warn'
                        ? <AlertTriangle className="w-6 h-6 text-warn flex-shrink-0 mt-0.5" />
                        : <CheckCircle2 className="w-6 h-6 text-ok flex-shrink-0 mt-0.5" />}
                      <div>
                        <p className={`font-bold text-lg ${issue.level === 'warn' ? 'text-warn' : 'text-ok'}`}>
                          {issue.title}
                        </p>
                        <p className="text-gray-700 mt-1">{issue.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-brand-50 rounded-xl border border-brand-200 mb-4">
                  <p className="font-bold text-brand-800 text-lg mb-2">💡 AI建议</p>
                  <p className="text-brand-700 leading-relaxed">{recognitionResult.advice}</p>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  ⚠️ {recognitionResult.disclaimer}
                </p>

                <button
                  onClick={() => { setRecognitionResult(null); }}
                  className="btn-ghost w-full mt-4"
                >
                  重新识别
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
