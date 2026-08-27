let cachedVoices = null

function loadVoices() {
  if (cachedVoices) return cachedVoices
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  cachedVoices = window.speechSynthesis.getVoices()
  if (cachedVoices.length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices()
    }
  }
  return cachedVoices
}

export function speak(text, onEnd) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    alert('当前浏览器不支持语音功能')
    return
  }
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'zh-CN'
  utter.rate = 0.9
  utter.pitch = 1
  const voices = loadVoices()
  const zh = voices.find(v => v.lang?.startsWith('zh')) || voices[0]
  if (zh) utter.voice = zh
  if (onEnd) utter.onend = onEnd
  window.speechSynthesis.speak(utter)
}

export function stopSpeak() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function isSpeaking() {
  return typeof window !== 'undefined' && window.speechSynthesis?.speaking
}
