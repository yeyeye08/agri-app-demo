import { useState, useEffect } from 'react'
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react'
import { speak, stopSpeak, isSpeaking as checkSpeaking } from '../utils/speech'
import { aiCommands } from '../data/mockData'
import Toast from './Toast'

export default function VoiceAssistant({ onNavigate, embedded = false }) {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [speaking, setSpeaking] = useState(false)
  const [reply, setReply] = useState('')
  const [toast, setToast] = useState(null)
  const [recognition, setRecognition] = useState(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition
      const rec = new SR()
      rec.lang = 'zh-CN'
      rec.continuous = false
      rec.interimResults = false
      rec.onresult = (e) => {
        const text = e.results[0][0].transcript
        setTranscript(text)
        processCommand(text)
      }
      rec.onend = () => setListening(false)
      rec.onerror = () => {
        setListening(false)
        setToast({ message: '语音识别失败，请重试', type: 'error' })
      }
      setRecognition(rec)
    }
    return () => { stopSpeak() }
  }, [])

  const startListening = () => {
    stopSpeak()
    setSpeaking(false)
    setReply('')
    setTranscript('')
    if (recognition) {
      setListening(true)
      recognition.start()
    } else {
      setToast({ message: '当前浏览器不支持语音识别，请使用Chrome', type: 'warn' })
      setTimeout(() => simulateCommand('今天天气怎么样？'), 1000)
    }
  }

  const stopListening = () => {
    if (recognition) recognition.stop()
    setListening(false)
  }

  const processCommand = (text) => {
    const cmd = aiCommands.find(c => text.includes(c.cmd.replace(/[？?]/g, '').slice(0, 4))) || aiCommands[0]
    setReply(cmd.reply)
    setSpeaking(true)
    speak(cmd.reply, () => setSpeaking(false))
    if (onNavigate && cmd.action) {
      setTimeout(() => {
        if (cmd.action === 'weather' || cmd.action === 'advice') onNavigate('/ai')
        else if (cmd.action === 'market') onNavigate('/market')
        else if (cmd.action === 'news') onNavigate('/data')
        else if (cmd.action === 'plant') onNavigate('/ai')
      }, 1500)
    }
  }

  const simulateCommand = (text) => {
    setTranscript(text)
    processCommand(text)
  }

  const stopSpeech = () => {
    stopSpeak()
    setSpeaking(false)
  }

  if (embedded) {
    return (
      <div className="card p-5">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        <h3 className="font-semibold text-gray-900 mb-4">🎙 语音助手</h3>
        <div className="text-center">
          <button onClick={listening ? stopListening : startListening} className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-all ${listening ? 'bg-red-500 animate-pulse' : speaking ? 'bg-blue-500' : 'bg-emerald-600 hover:bg-emerald-700'} text-white shadow-lg`}>
            {listening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
          </button>
          <p className="text-sm text-gray-500 mt-3">{listening ? '正在听...' : '点击说话'}</p>
          {transcript && <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-700">「{transcript}」</div>}
          {reply && <div className="mt-2 p-3 bg-emerald-50 rounded-lg text-sm text-emerald-800">{reply}</div>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {aiCommands.slice(0, 3).map(c => (
            <button key={c.cmd} onClick={() => simulateCommand(c.cmd)} className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600">{c.cmd}</button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">🎙 AI 语音助手</h1>
      <p className="text-gray-500 mb-8">说出您的问题，小智来帮您</p>
      <button onClick={listening ? stopListening : startListening} className={`w-32 h-32 rounded-full flex items-center justify-center transition-all shadow-2xl ${listening ? 'bg-red-500 scale-110 mic-recording' : speaking ? 'bg-blue-500' : 'bg-emerald-600 hover:bg-emerald-700'} text-white`}>
        {listening ? <MicOff className="w-16 h-16" /> : <Mic className="w-16 h-16" />}
      </button>
      <p className="text-lg text-gray-600 mt-6">{listening ? '正在听您说话...' : speaking ? '正在回答...' : '点击麦克风开始说话'}</p>
      {transcript && (
        <div className="mt-6 max-w-md w-full p-4 bg-white rounded-xl shadow-lg">
          <div className="text-sm text-gray-500 mb-1">您问：</div>
          <div className="text-gray-900 font-medium">「{transcript}」</div>
        </div>
      )}
      {reply && (
        <div className="mt-4 max-w-md w-full p-4 bg-emerald-50 rounded-xl border border-emerald-100">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-emerald-600 mb-1 flex items-center gap-1"><Volume2 className="w-4 h-4" /> 小智回答：</div>
              <div className="text-emerald-900">{reply}</div>
            </div>
            {speaking && <button onClick={stopSpeech} className="text-emerald-600 hover:text-emerald-800"><VolumeX className="w-5 h-5" /></button>}
          </div>
        </div>
      )}
      <div className="mt-8 flex flex-wrap gap-2 justify-center max-w-lg">
        {aiCommands.map(c => (
          <button key={c.cmd} onClick={() => simulateCommand(c.cmd)} className="text-sm px-4 py-2 bg-white border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50 rounded-full text-gray-700">{c.cmd}</button>
        ))}
      </div>
    </div>
  )
}
