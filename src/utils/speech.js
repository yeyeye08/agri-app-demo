// 田小智 · 浏览器语音合成封装
// 基于 window.speechSynthesis，演示用，无需 API Key。

let cachedVoices = null

function pickChineseVoice() {
  if (!('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices() || []
  // 优先中文普通话语音
  const cn =
    voices.find((v) => /zh[-_]CN/i.test(v.lang)) ||
    voices.find((v) => /zh/i.test(v.lang)) ||
    voices.find((v) => /cmn|mandarin|chinese/i.test(v.name))
  return cn || voices[0] || null
}

export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speak(text, { onEnd } = {}) {
  if (!speechSupported() || !text) {
    if (onEnd) onEnd()
    return false
  }
  try {
    window.speechSynthesis.cancel()
    const utter = new window.SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    utter.rate = 1
    utter.pitch = 1
    const v = pickChineseVoice()
  if (v) utter.voice = v
    utter.onend = () => { if (onEnd) onEnd() }
    utter.onerror = () => { if (onEnd) onEnd() }
    window.speechSynthesis.speak(utter)
    return true
  } catch (e) {
    if (onEnd) onEnd()
    return false
  }
}

export function stopSpeak() {
  if (speechSupported()) {
    try { window.speechSynthesis.cancel() } catch (e) { /* noop */ }
  }
}

// 部分浏览器需要异步加载语音列表
export function warmUpVoices() {
  if (speechSupported() && !cachedVoices) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices()
    }
    cachedVoices = window.speechSynthesis.getVoices()
  }
}
