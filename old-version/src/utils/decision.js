export function generateDecision(farmer, weather, market) {
  const { crop, area } = farmer
  const { tempHigh, rainProb, humidity } = weather.today
  const currentPrice = market.prices[crop]?.current || 0
  const priceChange = market.prices[crop]?.change || 0

  const decisions = []
  let risk = 'low'

  if (rainProb > 60) {
    decisions.push({ type: 'warning', icon: '🌧', text: '今日降雨概率较高，建议暂停灌溉，做好排水准备' })
  } else if (humidity < 50) {
    decisions.push({ type: 'action', icon: '💧', text: '土壤湿度偏低，建议傍晚进行适量灌溉' })
  } else {
    decisions.push({ type: 'ok', icon: '✅', text: '水分条件适宜，无需额外灌溉' })
  }

  if (tempHigh > 33) {
    decisions.push({ type: 'warning', icon: '🌡', text: '高温预警，避免午间田间作业，注意遮阳降温' })
    risk = 'high'
  }

  if (priceChange > 5) {
    decisions.push({ type: 'market', icon: '📈', text: `${crop}价格上涨${priceChange}%，可考虑择机采收销售` })
  } else if (priceChange < -5) {
    decisions.push({ type: 'market', icon: '📉', text: `${crop}价格下跌${Math.abs(priceChange)}%，建议观望或储存待售` })
    risk = 'medium'
  }

  decisions.push({
    type: 'summary',
    icon: '🤖',
    text: `综合分析：${farmer.name}您的${area}亩${crop}当前风险等级${risk === 'high' ? '较高' : risk === 'medium' ? '中等' : '较低'}，请关注天气变化，合理安排农事。`
  })

  return { decisions, riskLevel: risk, speechText: decisions.map(d => d.text).join('。') }
}
