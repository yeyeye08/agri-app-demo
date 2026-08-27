import { useState } from 'react'
import { useData } from '../data/DataContext'
import { generateDecision } from '../utils/decision'
import { speak } from '../utils/speech'
import { Volume2, User, Sparkles, Leaf, Droplets, Bug, Calendar } from 'lucide-react'
import VoiceAssistant from '../components/VoiceAssistant'

export default function AIDecision() {
  const { farmers, weather, market } = useData()
  const [selectedFarmer, setSelectedFarmer] = useState(farmers[0])
  const [generated, setGenerated] = useState(false)
  const [decision, setDecision] = useState(null)

  const handleGenerate = () => {
    const result = generateDecision({ ...selectedFarmer, crop: selectedFarmer.crops[0] }, weather, market)
    setDecision(result)
    setGenerated(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Sparkles className="w-6 h-6 text-emerald-600" /> AI 农事决策</h1>
        <p className="text-gray-500 mt-1">基于气象、土壤、市场数据的智能决策建议</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 mb-4">选择农户生成决策</h3>
            <div className="grid grid-cols-4 gap-3">
              {farmers.map(f => (
                <button key={f.id} onClick={() => { setSelectedFarmer(f); setGenerated(false) }}
                  className={`p-3 rounded-lg border-2 text-left transition ${selectedFarmer.id === f.id ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-emerald-200'}`}>
                  <div className="text-2xl mb-1">{f.avatar}</div>
                  <div className="font-medium text-gray-900 text-sm">{f.name}</div>
                  <div className="text-xs text-gray-500">{f.area}亩 · {f.crops[0]}</div>
                </button>
              ))}
            </div>
            <button onClick={handleGenerate} className="btn btn-primary w-full mt-4 text-lg py-3">
              <Sparkles className="w-5 h-5" /> 生成今日农事建议
            </button>
          </div>

          {generated && decision && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-gray-900 text-lg">📋 {selectedFarmer.name}的今日农事建议</h3>
                <button onClick={() => speak(decision.speechText)} className="btn btn-secondary text-sm">
                  <Volume2 className="w-4 h-4" /> 语音播报
                </button>
              </div>

              <div className="space-y-4">
                {decision.decisions.map((d, i) => (
                  <div key={i} className={`p-4 rounded-xl border-l-4 ${
                    d.type === 'warning' ? 'bg-amber-50 border-amber-500' :
                    d.type === 'action' ? 'bg-blue-50 border-blue-500' :
                    d.type === 'market' ? 'bg-orange-50 border-orange-500' :
                    d.type === 'ok' ? 'bg-emerald-50 border-emerald-500' :
                    'bg-gray-50 border-gray-400'
                  }`}>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{d.icon}</span>
                      <p className="text-gray-800">{d.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-4 gap-4">
                <button className="btn btn-outline flex-col py-4"><Droplets className="w-6 h-6" /> 灌溉建议</button>
                <button className="btn btn-outline flex-col py-4"><Leaf className="w-6 h-6" /> 施肥建议</button>
                <button className="btn btn-outline flex-col py-4"><Bug className="w-6 h-6" /> 病虫害防治</button>
                <button className="btn btn-outline flex-col py-4"><Calendar className="w-6 h-6" /> 采收建议</button>
              </div>
            </div>
          )}
        </div>

        <div>
          <VoiceAssistant embedded />
        </div>
      </div>
    </div>
  )
}
