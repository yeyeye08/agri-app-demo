import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, MicOff, X } from 'lucide-react'
import { matchVoiceCommand } from '../data/mockData'
import { speak } from '../utils/speech'
import { useApp } from '../context/AppContext'

const exampleQuestions = [
  '明天会下雨吗？',
  '辣椒今天多少钱？',
  '有什么农业补贴？',
  '现在适合种什么？',
  '我的辣椒怎么了？',
]

export default function AIAssistant() {
  const navigate = useNavigate()
  const { setHighlightCrop } = useApp()
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [processing, setProcessing] = useState(false)
  const [showResponse, setShowResponse] = useState(false)
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition()
      recognition.lang = 'zh-CN'
      recognition.continuous = false
      recognition.interimResults = true

      recognition.onresult = (event) => {
        let finalTranscript = ''
        let interimTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const t = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += t
          } else {
            interimTranscript += t
          }
        }
        setTranscript(finalTranscript || interimTranscript)
      }

      recognition.onend = () => {
        setListening(false)
        if (transcript) {
          handleVoiceCommand(transcript)
        }
      }

      recognition.onerror = (e) => {
        console.log('Speech recognition:', e)
        setListening(false)
        if (transcript) {
          handleVoiceCommand(transcript)
        }
      }

      recognitionRef.current = recognition
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort() } catch (e) {}
      }
    }
  }, [])

  useEffect(() => {
    if (listening && recognitionRef.current) {
      try {
        recognitionRef.current.start()
      } catch (e) {
        // ignore
      }
    }
  }, [listening])

  const startListening = () => {
    setTranscript('')
    setResponse('')
    setShowResponse(false)
    setListening(true)
  }

  const stopListening = () => {
    setListening(false)
    if (recognitionRef.current) {
      try { recognitionRef.current.stop() } catch (e) {}
    }
  }

  const handleVoiceCommand = (text) => {
    if (!text.trim()) return
    setProcessing(true)
    
    setTimeout(() => {
      const cmd = matchVoiceCommand(text)
      setProcessing(false)
      
      if (cmd) {
        setResponse(cmd.reply)
        setShowResponse(true)
        speak(cmd.reply, {
          onEnd: () => {
            setTimeout(() => {
              if (cmd.highlightCrop) {
                setHighlightCrop(cmd.highlightCrop)
              }
              navigate(cmd.target)
            }, 800)
          }
        })
      } else {
        const fallback = '抱歉，我还不太理解这个问题。您可以问我天气、价格、政策补贴，或者种植相关的问题。'
        setResponse(fallback)
        setShowResponse(true)
        speak(fallback)
      }
    }, 600)
  }

  const handleExampleClick = (q) => {
    setTranscript(q)
    handleVoiceCommand(q)
  }

  const reset = () => {
    setShowResponse(false)
    setTranscript('')
    setResponse('')
    if (recognitionRef.current) {
      try { recognitionRef.current.abort() } catch (e) {}
    }
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

  return (
    <div className="text-white min-h-full">
      {/* 简单顶部标题 */}
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-center">🎙 晓香农</h1>
        <p className="text-center text-white/70 mt-1">您的农业智能助手</p>
      </div>

      <div className="px-4 pb-8">
        {/* 状态提示 */}
        <div className="text-center mb-8 mt-6">
          {!listening && !processing && !showResponse && (
            <p className="text-2xl text-white font-medium">有什么想问的？</p>
          )}
          {listening && (
            <div>
              <p className="text-xl text-white/90 mb-3">正在听您说...</p>
              {transcript && (
                <div className="bg-white/20 rounded-2xl p-4 inline-block">
                  <p className="text-2xl font-bold text-white">{transcript}</p>
                </div>
              )}
            </div>
          )}
          {processing && (
            <div>
              <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-xl text-white/90">晓香农正在思考...</p>
            </div>
          )}
          {showResponse && (
            <div>
              <p className="text-lg text-white/70 mb-2">您问的是：</p>
              <p className="text-xl font-bold mb-4">{transcript}</p>
              <div className="bg-white/15 rounded-2xl p-5 text-left border border-white/20">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">🤖</span>
                  <p className="text-xl leading-relaxed flex-1">{response}</p>
                </div>
              </div>
              <p className="text-sm text-white/60 mt-4">正在为您跳转到相关页面...</p>
            </div>
          )}
        </div>

        {/* 大麦克风按钮 */}
        <div className="flex justify-center mb-8">
          <button
            onClick={listening ? stopListening : startListening}
            disabled={processing}
            className={`w-40 h-40 sm:w-48 sm:h-48 rounded-full flex items-center justify-center transition-all shadow-2xl
              ${listening
                ? 'bg-red-500 mic-recording scale-110'
                : processing
                  ? 'bg-white/30'
                  : 'bg-white text-brand-700 mic-pulse hover:scale-105'
              }`}
          >
            {listening ? (
              <MicOff className="w-20 h-20 sm:w-24 sm:h-24" />
            ) : (
              <Mic className="w-20 h-20 sm:w-24 sm:h-24" />
            )}
          </button>
        </div>

        {!listening && !processing && !showResponse && (
          <>
            <p className="text-center text-xl text-white/80 mb-8">
              点击麦克风说话
            </p>

            {/* 示例问题 */}
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
              <p className="text-white/80 mb-4 text-lg">您可以这样问：</p>
              <div className="space-y-3">
                {exampleQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleExampleClick(q)}
                    className="w-full text-left p-4 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded-xl text-lg transition flex items-center gap-3"
                  >
                    <span className="text-2xl">💬</span>
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>

            {!SpeechRecognition && (
              <div className="mt-6 bg-yellow-500/20 border border-yellow-400/30 rounded-xl p-4">
                <p className="text-yellow-100 text-center text-base">
                  ⚠️ 您的浏览器暂不支持语音识别，建议使用Chrome浏览器体验完整功能。<br/>
                  您仍可点击上方示例问题体验。
                </p>
              </div>
            )}
          </>
        )}

        {showResponse && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={reset}
              className="btn bg-white/20 text-white hover:bg-white/30 border border-white/30 text-lg px-8"
            >
              再问一个问题
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
