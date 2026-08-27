// 田小智 · C 端农户 APP Mock 数据（适老化）
// 原则：直接告诉农民"今天该做什么"，不展示复杂参数。

// ==================== 用户 / 位置 ====================
export const userInfo = {
  name: '张德明',
  greeting: '早上好',
  location: '湖南省·长沙市·长沙县',
  locationShort: '湖南长沙',
  crops: ['辣椒'],
  altitude: 128, // 当前海拔（米）
  altitudeZone: 'low', // low: <300m, mid: 300-800m, high: >800m
}

// ==================== 海拔区间与农事建议 ====================
export const altitudeZones = {
  low: {
    name: '低海拔丘陵',
    range: '<300米',
    desc: '洞庭湖平原及低丘地区',
    suitableCrops: ['水稻', '蔬菜', '柑橘', '油菜'],
    advice: [
      '注意夏季高温热害',
      '平原低洼田块注意排涝',
      '适合双季稻种植',
    ]
  },
  mid: {
    name: '中海拔山区',
    range: '300-800米',
    desc: '湘中、湘西丘陵山地',
    suitableCrops: ['茶叶', '辣椒', '烤烟', '猕猴桃'],
    advice: [
      '昼夜温差大，作物品质好',
      '注意春季倒春寒',
      '适合名优茶、高山蔬菜种植',
    ]
  },
  high: {
    name: '高海拔山区',
    range: '>800米',
    desc: '湘西、湘南高海拔山区',
    suitableCrops: ['中药材', '高山蔬菜', '烤烟', '反季节蔬菜'],
    advice: [
      '❄️ 注意秋季早霜和春季晚霜',
      '作物生育期更长，选择早熟品种',
      '冬季注意果树、幼苗防冻',
    ]
  }
}

export function getAltitudeZone(alt) {
  if (alt < 300) return 'low'
  if (alt < 800) return 'mid'
  return 'high'
}

export function getAltitudeAdvice(alt) {
  const zone = getAltitudeZone(alt)
  return altitudeZones[zone]
}

// ==================== 天气 ====================
export const weatherData = {
  today: {
    date: '8月27日 周四',
    icon: 'rain',
    condition: '阵雨',
    tempHigh: 31,
    tempLow: 24,
    humidity: 72,
    rainProb: 76,
    wind: '东南风2级',
    dewPoint: 22,
    // 核心：直接给农事建议
    farmingAdvice: {
      icon: '🌧',
      title: '今天不用浇水',
      reason: '今晚预计有阵雨，降雨概率76%，自然降雨足够。',
      action: '暂停灌溉',
      tone: 'ok',
    },
  },
  // 未来7天（含今日）
  forecast: [
    { day: '今天', date: '8/27', icon: 'rain', cond: '阵雨', high: 31, low: 24, humidity: 72, rainProb: 76, advice: '不用浇水', adviceTone: 'ok' },
    { day: '周五', date: '8/28', icon: 'cloud', cond: '多云', high: 30, low: 23, humidity: 68, rainProb: 35, advice: '正常巡田', adviceTone: 'ok' },
    { day: '周六', date: '8/29', icon: 'sun', cond: '晴', high: 33, low: 25, humidity: 60, rainProb: 10, advice: '傍晚补水', adviceTone: 'warn' },
    { day: '周日', date: '8/30', icon: 'sun', cond: '晴', high: 34, low: 26, humidity: 55, rainProb: 5, advice: '注意高温', adviceTone: 'risk' },
    { day: '周一', date: '8/31', icon: 'cloud', cond: '多云', high: 32, low: 25, humidity: 62, rainProb: 20, advice: '正常巡田', adviceTone: 'ok' },
    { day: '周二', date: '9/1', icon: 'rain', cond: '小雨', high: 28, low: 22, humidity: 80, rainProb: 65, advice: '暂缓施肥', adviceTone: 'warn' },
    { day: '周三', date: '9/2', icon: 'cloud', cond: '阴', high: 27, low: 21, humidity: 75, rainProb: 40, advice: '注意排涝', adviceTone: 'warn' },
  ],
  // 极端天气预警
  alerts: [
    { type: 'highTemp', icon: '⚠️', title: '周日高温提醒', desc: '最高34℃，建议17点后再下田，注意防暑。', days: ['周日'] },
  ],
  // 语音播报文本
  speechText: '今天最高31度，晚上有阵雨，建议今天不要浇水，暂停灌溉。',
}

// ==================== 市场 ====================
export const marketData = [
  {
    id: 'pepper',
    name: '辣椒',
    emoji: '🌶',
    price: 3.80,
    yesterdayPrice: 3.50,
    unit: '元/斤',
    change: 0.30,
    changePercent: 8.6,
    trend: 'up',
    advice: '价格连续3天上涨，达到采收标准可以考虑分批出售。',
    adviceTone: 'ok',
    history7d: [
      { date: '8/21', price: 3.20 },
      { date: '8/22', price: 3.30 },
      { date: '8/23', price: 3.35 },
      { date: '8/24', price: 3.50 },
      { date: '8/25', price: 3.55 },
      { date: '8/26', price: 3.50 },
      { date: '8/27', price: 3.80 },
    ],
    historyYears: {
      2023: { avg: 3.2, range: '2.5-4.5', trend: '先低后高' },
      2024: { avg: 3.5, range: '2.8-4.8', trend: '整体平稳' },
      2025: { avg: 3.4, range: '2.6-4.6', trend: '小幅波动' },
      2026: { avg: 3.6, range: '3.0-5.0', trend: '稳中有涨' },
    },
    forecast2027: { range: '3.5-4.2', trend: '中性偏强', note: '预计种植面积稳定，优质辣椒价格有支撑。' },
  },
  {
    id: 'rice',
    name: '水稻',
    emoji: '🌾',
    price: 1.42,
    yesterdayPrice: 1.44,
    unit: '元/斤',
    change: -0.02,
    changePercent: -1.4,
    trend: 'down',
    advice: '价格小幅回落，不急出售可以等一等。',
    adviceTone: 'warn',
    history7d: [
      { date: '8/21', price: 1.46 },
      { date: '8/22', price: 1.45 },
      { date: '8/23', price: 1.44 },
      { date: '8/24', price: 1.45 },
      { date: '8/25', price: 1.44 },
      { date: '8/26', price: 1.44 },
      { date: '8/27', price: 1.42 },
    ],
    historyYears: {
      2023: { avg: 1.35, range: '1.28-1.42', trend: '托市稳定' },
      2024: { avg: 1.38, range: '1.32-1.45', trend: '小幅上行' },
      2025: { avg: 1.40, range: '1.34-1.48', trend: '稳中有升' },
      2026: { avg: 1.43, range: '1.38-1.50', trend: '政策支撑' },
    },
    forecast2027: { range: '1.42-1.52', trend: '稳中略升', note: '最低收购价政策托底，大幅下跌概率低。' },
  },
  {
    id: 'citrus',
    name: '柑橘',
    emoji: '🍊',
    price: 2.60,
    yesterdayPrice: 2.52,
    unit: '元/斤',
    change: 0.08,
    changePercent: 3.2,
    trend: 'up',
    advice: '早柑开始上市，价格稳中有升。',
    adviceTone: 'ok',
    history7d: [
      { date: '8/21', price: 2.40 },
      { date: '8/22', price: 2.45 },
      { date: '8/23', price: 2.48 },
      { date: '8/24', price: 2.50 },
      { date: '8/25', price: 2.52 },
      { date: '8/26', price: 2.52 },
      { date: '8/27', price: 2.60 },
    ],
    historyYears: {
      2023: { avg: 2.3, range: '1.5-3.8', trend: '丰产年价低' },
      2024: { avg: 2.8, range: '2.0-4.2', trend: '减产价高' },
      2025: { avg: 2.5, range: '1.8-3.6', trend: '大小年交替' },
      2026: { avg: 2.6, range: '2.0-4.0', trend: '平稳' },
    },
    forecast2027: { range: '2.4-3.8', trend: '中性', note: '关注黄龙病防控，优质果价格更好。' },
  },
  {
    id: 'tea',
    name: '茶叶',
    emoji: '🍵',
    price: 85,
    yesterdayPrice: 85,
    unit: '元/斤(鲜叶)',
    change: 0,
    changePercent: 0,
    trend: 'flat',
    advice: '夏茶价格平稳，秋茶前可适当追肥。',
    adviceTone: 'ok',
    history7d: [
      { date: '8/21', price: 84 },
      { date: '8/22', price: 85 },
      { date: '8/23', price: 85 },
      { date: '8/24', price: 86 },
      { date: '8/25', price: 85 },
      { date: '8/26', price: 85 },
      { date: '8/27', price: 85 },
    ],
    historyYears: {
      2023: { avg: 72, range: '45-180', trend: '春高夏低' },
      2024: { avg: 78, range: '50-200', trend: '品质溢价明显' },
      2025: { avg: 80, range: '55-220', trend: '有机茶涨幅大' },
      2026: { avg: 83, range: '58-240', trend: '稳步提升' },
    },
    forecast2027: { range: '60-260', trend: '偏强', note: '名优茶、有机茶继续溢价。' },
  },
  {
    id: 'vegetable',
    name: '蔬菜',
    emoji: '🥬',
    price: 2.20,
    yesterdayPrice: 2.10,
    unit: '元/斤',
    change: 0.10,
    changePercent: 4.8,
    trend: 'up',
    advice: '叶菜类价格小幅上涨，雨后注意抢收。',
    adviceTone: 'ok',
    history7d: [
      { date: '8/21', price: 1.90 },
      { date: '8/22', price: 1.95 },
      { date: '8/23', price: 2.00 },
      { date: '8/24', price: 2.05 },
      { date: '8/25', price: 2.10 },
      { date: '8/26', price: 2.10 },
      { date: '8/27', price: 2.20 },
    ],
    historyYears: {
      2023: { avg: 1.8, range: '0.8-5.0', trend: '季节性波动大' },
      2024: { avg: 2.0, range: '1.0-5.5', trend: '极端天气推高价格' },
      2025: { avg: 1.9, range: '0.9-5.2', trend: '正常年份' },
      2026: { avg: 2.1, range: '1.0-6.0', trend: '小幅上涨' },
    },
    forecast2027: { range: '1.0-5.5', trend: '中性', note: '关注极端天气对短期价格的冲击。' },
  },
]

// ==================== 收购商 ====================
export const buyers = [
  {
    id: 'B01',
    name: '高桥惠民农产品收购点',
    buys: ['辣椒', '茄子', '黄瓜'],
    priceRange: '3.7-3.9 元/斤',
    priceNote: '今日辣椒报价',
    distance: '3.2km',
    updated: '今天 08:30',
    phone: '138****8866',
    verified: true,
  },
  {
    id: 'B02',
    name: '红旗水稻专业合作社',
    buys: ['水稻'],
    priceRange: '1.43 元/斤',
    priceNote: '今日稻谷收购价',
    distance: '5.8km',
    updated: '今天 07:50',
    phone: '139****2345',
    verified: true,
  },
  {
    id: 'B03',
    name: '石门柑橘购销中心',
    buys: ['柑橘', '脐橙'],
    priceRange: '2.5-2.8 元/斤',
    priceNote: '早柑统货价',
    distance: '7.1km',
    updated: '昨天 18:20',
    phone: '137****6789',
    verified: true,
  },
  {
    id: 'B04',
    name: '县城东郊蔬菜批发市场',
    buys: ['辣椒', '蔬菜', '叶菜'],
    priceRange: '3.5-4.0 元/斤',
    priceNote: '批发价，量大从优',
    distance: '12km',
    updated: '今天 06:00',
    phone: '0731-****1234',
    verified: true,
  },
]

// ==================== 新闻 ====================
export const newsCategories = [
  { id: 'all', name: '全部' },
  { id: 'policy', name: '政策' },
  { id: 'subsidy', name: '补贴' },
  { id: 'disaster', name: '灾害' },
  { id: 'market', name: '行情' },
  { id: 'tech', name: '技术' },
]

export const newsData = [
  {
    id: 'N01',
    category: 'policy',
    source: '农业农村部',
    time: '今天 09:15',
    title: '最新粮食生产支持政策发布',
    summary: '重点支持粮食稳产和农业社会化服务，种粮补贴继续发放。',
    important: true,
  },
  {
    id: 'N02',
    category: 'subsidy',
    source: '湖南省农业农村厅',
    time: '今天 08:30',
    title: '湖南2026年种粮补贴开始申报',
    summary: '每亩补贴标准提高，8月底前可通过村里申报。',
    important: true,
  },
  {
    id: 'N03',
    category: 'disaster',
    source: '中央气象台',
    time: '今天 07:00',
    title: '未来三天南方多阵雨，注意田间排涝',
    summary: '今晚到明天湖南有阵雨，局部大雨，请注意水稻田排水。',
  },
  {
    id: 'N04',
    category: 'market',
    source: '央视新闻',
    time: '昨天 20:00',
    title: '8月辣椒价格连续上涨',
    summary: '受天气影响，多地辣椒批发价上涨约8%。',
  },
  {
    id: 'N05',
    category: 'tech',
    source: '中国农业技术推广网',
    time: '昨天 15:00',
    title: '辣椒坐果期管理要点',
    summary: '注意保持土壤湿润，避免大水漫灌，及时追肥。',
  },
  {
    id: 'N06',
    category: 'policy',
    source: '中国政府网',
    time: '昨天 10:00',
    title: '农机购置补贴范围扩大',
    summary: '新增小型烘干机、无人机等设备纳入补贴目录。',
  },
  {
    id: 'N07',
    category: 'subsidy',
    source: '县农业农村局',
    time: '2天前',
    title: '柑橘黄龙病防控补助申请开始',
    summary: '符合条件的柑橘种植户可申请防控物资补助。',
  },
  {
    id: 'N08',
    category: 'tech',
    source: '湖南农业大学',
    time: '3天前',
    title: '高温季节蔬菜浇水技巧',
    summary: '避开中午高温，建议早晚浇水，少量多次。',
  },
]

// ==================== 种植推荐 ====================
export const cropRecommendations = [
  {
    id: 'pepper',
    name: '辣椒',
    emoji: '🌶',
    score: 92,
    reason: '当前温度适宜，湖南地区种植基础好，市场价格上行。',
    season: '春夏季种植',
    steps: [
      { step: 1, title: '整地', desc: '深翻土地，施足基肥，起垄覆膜。' },
      { step: 2, title: '育苗', desc: '选择抗病品种，保温育苗30-40天。' },
      { step: 3, title: '移栽', desc: '5-6片叶时移栽，行距50厘米，株距35厘米。' },
      { step: 4, title: '施肥', desc: '定植后10天追肥一次，坐果期重施追肥。' },
      { step: 5, title: '病虫害防治', desc: '重点防治疫病、蚜虫，注意轮作。' },
      { step: 6, title: '采收', desc: '果实充分膨大、色泽鲜艳时及时采收。' },
    ],
  },
  {
    id: 'rice',
    name: '水稻',
    emoji: '🌾',
    score: 88,
    reason: '湖南主粮作物，政策托底收购，水利条件成熟。',
    season: '早稻/晚稻两季',
    steps: [
      { step: 1, title: '育秧', desc: '选择优质高产品种，软盘育秧或旱育秧。' },
      { step: 2, title: '整地', desc: '犁耙整平，施足基肥，保持浅水层。' },
      { step: 3, title: '插秧', desc: '秧龄25-30天移栽，合理密植。' },
      { step: 4, title: '水肥管理', desc: '分蘖期浅灌，拔节期晒田，孕穗期复水。' },
      { step: 5, title: '病虫害防治', desc: '重点防治稻飞虱、稻纵卷叶螟、稻瘟病。' },
      { step: 6, title: '收割', desc: '稻谷九成熟时收割，及时晾晒。' },
    ],
  },
  {
    id: 'citrus',
    name: '柑橘',
    emoji: '🍊',
    score: 83,
    reason: '湖南是柑橘主产区，丘陵地形适合种柑橘，市场稳定。',
    season: '多年生果树',
    steps: [
      { step: 1, title: '选地建园', desc: '选择排水良好的丘陵坡地，坡度小于25度。' },
      { step: 2, title: '定植', desc: '春季2-3月栽植，株距3-4米。' },
      { step: 3, title: '修剪', desc: '幼树整形，成年树疏除病弱枝。' },
      { step: 4, title: '施肥', desc: '春肥、壮果肥、采果肥三次施肥。' },
      { step: 5, title: '病虫害防治', desc: '重点防治黄龙病、红蜘蛛、疮痂病。' },
      { step: 6, title: '采收', desc: '果实转色成熟后分批采收，轻拿轻放。' },
    ],
  },
  {
    id: 'tea',
    name: '茶叶',
    emoji: '🍵',
    score: 78,
    reason: '山区适合种茶，名优茶溢价高，但管理精细。',
    season: '多年生经济作物',
    steps: [
      { step: 1, title: '建园', desc: '选择酸性土壤，海拔300-800米最佳。' },
      { step: 2, title: '种植', desc: '双行单株或双行双株种植，秋季定植。' },
      { step: 3, title: '修剪', desc: '定型修剪培养树冠，成年茶园轻修剪。' },
      { step: 4, title: '施肥', desc: '基肥秋施，追肥春追为主。' },
      { step: 5, title: '病虫害防治', desc: '绿色防控为主，注意小绿叶蝉、茶尺蠖。' },
      { step: 6, title: '采摘', desc: '春茶品质最好，一芽一叶或一芽二叶采摘。' },
    ],
  },
]

// ==================== AI 图片识别 Mock 结果 ====================
export const aiRecognitionResult = {
  crop: '辣椒',
  emoji: '🌶',
  stage: '开花坐果期',
  confidence: 87,
  issues: [
    { level: 'warn', title: '叶片轻度缺素', desc: '部分新叶颜色偏浅，可能缺氮或缺铁。' },
    { level: 'ok', title: '整体长势良好', desc: '开花正常，坐果情况较好。' },
  ],
  advice: '建议检查近期施肥情况，可以追施一次复合肥，观察新叶颜色变化。如果叶片持续发黄，建议咨询当地农技人员。',
  disclaimer: 'AI识别结果仅作为辅助判断。如出现严重病害，请咨询当地农技人员。',
}

// ==================== AI 建议（首页卡片） ====================
export const todayTopCards = [
  {
    id: 'water',
    icon: '🌧',
    title: '今天不用浇水',
    subtitle: '今晚预计有阵雨',
    detail: '降雨概率76%，自然降雨足够灌溉。',
    action: '暂停灌溉',
    actionTarget: '/weather',
    tone: 'ok',
  },
  {
    id: 'price',
    icon: '🌶',
    title: '辣椒价格涨了',
    subtitle: '3.80 元/斤',
    detail: '比昨天高0.30元，涨了8.6%。',
    action: '查看收购商',
    actionTarget: '/market',
    tone: 'brand',
  },
  {
    id: 'heat',
    icon: '⚠️',
    title: '周日注意高温',
    subtitle: '最高34℃',
    detail: '建议17点后下田，注意防暑。',
    action: '查看天气',
    actionTarget: '/weather',
    tone: 'warn',
  },
]

// ==================== 语音指令映射 ====================
export const voiceCommands = [
  // 天气相关
  { keywords: ['天气', '下雨', '浇水', '温度', '冷', '热', '雨'], target: '/weather', reply: '今天最高31度，晚上有阵雨，建议今天不要浇水。' },
  // 市场相关
  { keywords: ['价格', '多少钱', '收购', '卖', '辣椒价', '水稻价'], target: '/market', reply: '今天本地辣椒平均收购价大约3块8一斤，比昨天涨了3毛。', highlightCrop: 'pepper' },
  // 新闻/政策
  { keywords: ['新闻', '政策', '补贴', '有什么消息', '新消息'], target: '/news', reply: '最新消息：种粮补贴开始申报了，8月底前可以通过村里申报。' },
  // 种植
  { keywords: ['种什么', '怎么种', '种植', '病虫害', '病害', '发黄'], target: '/plant', reply: '根据你那里的气候，现在推荐种辣椒、水稻和柑橘。想了解哪种作物的种植方法？' },
  // 首页
  { keywords: ['首页', '主页', '今天', '今天干什么', '该做什么'], target: '/home', reply: '好的，回到首页。' },
]

export function matchVoiceCommand(text) {
  if (!text) return null
  const lower = text.toLowerCase()
  for (const cmd of voiceCommands) {
    if (cmd.keywords.some((k) => lower.includes(k))) {
      return cmd
    }
  }
  return null
}
