export const weatherData = {
  village: '湖南省长沙市长沙县黄花镇',
  today: {
    date: '8月27日 周四',
    icon: '⛅',
    condition: '多云转阵雨',
    tempHigh: 31,
    tempLow: 24,
    humidity: 72,
    windSpeed: '3级',
    rainProb: 76,
    uvIndex: 6
  },
  forecast: [
    { date: '28日', day: '周五', icon: '🌧', condition: '阵雨', high: 29, low: 23, rainProb: 85 },
    { date: '29日', day: '周六', icon: '🌦', condition: '小雨', high: 28, low: 22, rainProb: 70 },
    { date: '30日', day: '周日', icon: '⛅', condition: '多云', high: 30, low: 23, rainProb: 30 },
    { date: '31日', day: '周一', icon: '☀️', condition: '晴', high: 33, low: 25, rainProb: 10 },
    { date: '1日', day: '周二', icon: '☀️', condition: '晴', high: 34, low: 26, rainProb: 5 },
    { date: '2日', day: '周三', icon: '⛅', condition: '多云', high: 32, low: 25, rainProb: 20 },
    { date: '3日', day: '周四', icon: '🌦', condition: '小雨', high: 29, low: 23, rainProb: 65 }
  ]
}

export const villageStats = {
  totalFarmers: 156,
  totalArea: 892,
  monitoredNodes: 24,
  onlineNodes: 22,
  serviceCount: 48,
  todayServices: 6,
  mainCrops: ['水稻', '辣椒', '柑橘', '茶叶'],
  avgYield: 1120
}

export const sensorNodes = [
  { id: 'N001', name: '东山组1号点', type: 'soil', lat: 28.25, lng: 113.12, altitude: 98, status: 'online', battery: 85, temp: 26.8, humidity: 72, ph: 6.2, crop: '水稻', lastUpdate: '10分钟前' },
  { id: 'N002', name: '东山组2号点', type: 'soil', lat: 28.26, lng: 113.13, altitude: 112, status: 'online', battery: 72, temp: 27.1, humidity: 68, ph: 6.4, crop: '水稻', lastUpdate: '5分钟前' },
  { id: 'N003', name: '西山组辣椒地', type: 'soil', lat: 28.24, lng: 113.10, altitude: 156, status: 'online', battery: 90, temp: 28.5, humidity: 58, ph: 6.1, crop: '辣椒', lastUpdate: '2分钟前' },
  { id: 'N004', name: '西山组柑橘园', type: 'soil', lat: 28.23, lng: 113.09, altitude: 189, status: 'online', battery: 65, temp: 27.8, humidity: 62, ph: 5.8, crop: '柑橘', lastUpdate: '8分钟前' },
  { id: 'N005', name: '茶园监测点', type: 'weather', lat: 28.27, lng: 113.14, altitude: 425, status: 'online', battery: 95, temp: 26.2, humidity: 75, windSpeed: 3.5, rainfall: 0, lastUpdate: '1分钟前' },
  { id: 'N006', name: '水库边监测点', type: 'soil', lat: 28.22, lng: 113.11, altitude: 72, status: 'warning', battery: 23, temp: 26.5, humidity: 88, ph: 6.5, crop: '水稻', lastUpdate: '1小时前' },
  { id: 'N007', name: '村中心气象站', type: 'weather', lat: 28.25, lng: 113.12, altitude: 128, status: 'online', battery: 100, temp: 28.6, humidity: 70, windSpeed: 3.2, rainfall: 0, lastUpdate: '刚刚' },
  { id: 'N008', name: '北山林地', type: 'soil', lat: 28.28, lng: 113.11, altitude: 568, status: 'offline', battery: 0, temp: null, humidity: null, ph: null, crop: '茶叶', lastUpdate: '2天前' }
]

export const farmers = [
  { id: 'F001', name: '王建国', phone: '138****5678', group: '东山组', area: 8.5, crops: ['水稻', '油菜'], joinDate: '2024-03-15', services: 12, avatar: '👨‍🌾', serviceHistory: [
    { date: '2025-08-25', type: '技术指导', content: '水稻病虫害防治指导', staff: '李农技' },
    { date: '2025-08-18', type: '土壤检测', content: '土壤pH值检测6.2，正常范围', staff: '张技术员' },
    { date: '2025-08-10', type: '农资配送', content: '复合肥50kg配送', staff: '王配送' }
  ]},
  { id: 'F002', name: '李秀兰', phone: '139****1234', group: '西山组', area: 5.2, crops: ['辣椒', '茄子'], joinDate: '2024-04-02', services: 18, avatar: '👩‍🌾', serviceHistory: [
    { date: '2025-08-26', type: 'AI诊断', content: '辣椒叶片病害识别，建议用药', staff: 'AI助手' },
    { date: '2025-08-20', type: '销售对接', content: '对接长沙批发市场收购商', staff: '陈经理' }
  ]},
  { id: 'F003', name: '陈德明', phone: '137****9012', group: '南山组', area: 12.0, crops: ['柑橘', '水稻'], joinDate: '2024-02-20', services: 8, avatar: '👨‍🌾', serviceHistory: [] },
  { id: 'F004', name: '张桂芳', phone: '136****3456', group: '北山村', area: 3.8, crops: ['茶叶'], joinDate: '2024-05-10', services: 15, avatar: '👩‍🌾', serviceHistory: [] },
  { id: 'F005', name: '刘国强', phone: '135****7890', group: '东山组', area: 6.5, crops: ['水稻', '小龙虾'], joinDate: '2024-03-28', services: 22, avatar: '👨‍🌾', serviceHistory: [] },
  { id: 'F006', name: '周玉梅', phone: '134****2345', group: '西山组', area: 4.0, crops: ['蔬菜', '辣椒'], joinDate: '2024-06-01', services: 9, avatar: '👩‍🌾', serviceHistory: [] },
  { id: 'F007', name: '赵海涛', phone: '133****6789', group: '南山组', area: 15.0, crops: ['水稻', '油菜', '龙虾'], joinDate: '2024-01-15', services: 25, avatar: '👨‍🌾', serviceHistory: [] },
  { id: 'F008', name: '孙美华', phone: '132****0123', group: '北山村', area: 2.5, crops: ['蔬菜'], joinDate: '2024-07-05', services: 6, avatar: '👩‍🌾', serviceHistory: [] }
]

export const marketData = {
  lastUpdate: '2025-08-27 10:30',
  prices: {
    '水稻': { current: 1.45, unit: '元/斤', change: 0.8, trend: 'up', weekAgo: 1.43, history: [1.40, 1.41, 1.42, 1.42, 1.43, 1.44, 1.45] },
    '辣椒': { current: 3.80, unit: '元/斤', change: 8.6, trend: 'up', weekAgo: 3.50, history: [3.20, 3.30, 3.40, 3.50, 3.50, 3.65, 3.80] },
    '柑橘': { current: 2.20, unit: '元/斤', change: -2.2, trend: 'down', weekAgo: 2.25, history: [2.30, 2.28, 2.28, 2.25, 2.24, 2.22, 2.20] },
    '茶叶': { current: 85.0, unit: '元/斤', change: 0, trend: 'stable', weekAgo: 85.0, history: [85, 85, 85, 85, 85, 85, 85] },
    '油菜籽': { current: 3.20, unit: '元/斤', change: 1.6, trend: 'up', weekAgo: 3.15, history: [3.10, 3.12, 3.13, 3.15, 3.16, 3.18, 3.20] },
    '小龙虾': { current: 18.0, unit: '元/斤', change: -5.3, trend: 'down', weekAgo: 19.0, history: [22, 21, 20, 19.5, 19, 18.5, 18] }
  },
  buyers: [
    { name: '长沙马王堆批发市场', distance: '35km', price: '面议', contact: '张经理 138****1111', rating: 4.8 },
    { name: '本地收购站王老板', distance: '2.5km', price: '随行就市', contact: '王老板 139****2222', rating: 4.5 },
    { name: '县里蔬菜合作社', distance: '12km', price: '合同价', contact: '李社长 137****3333', rating: 4.9 }
  ]
}

export const aiCommands = [
  { cmd: '今天天气怎么样？', action: 'weather', reply: '今天多云转阵雨，最高温度31度，降雨概率76%，建议带好雨具。' },
  { cmd: '辣椒多少钱一斤？', action: 'market', crop: '辣椒', reply: '今日辣椒收购价3块8一斤，比昨天上涨了8.6%，价格走势不错。' },
  { cmd: '水稻什么时候施肥？', action: 'advice', reply: '根据当前水稻生长阶段，建议本周追施穗肥，每亩施用尿素5-8公斤。' },
  { cmd: '有什么补贴政策？', action: 'news', reply: '今年种粮补贴每亩补贴120元，已发放到账户，请查收。' },
  { cmd: '推荐种什么？', action: 'plant', reply: '根据当前季节和土壤条件，推荐种植晚稻、秋辣椒和秋黄瓜。' }
]

export const serviceRecords = [
  { id: 'S001', date: '2025-08-27', farmer: '李秀兰', type: 'AI诊断', content: '辣椒叶斑病识别', status: 'completed', staff: 'AI助手' },
  { id: 'S002', date: '2025-08-27', farmer: '王建国', type: '技术指导', content: '水稻穗期管理', status: 'in-progress', staff: '李农技' },
  { id: 'S003', date: '2025-08-26', farmer: '赵海涛', type: '销售对接', content: '水稻收购商联系', status: 'completed', staff: '陈经理' },
  { id: 'S004', date: '2025-08-26', farmer: '张桂芳', type: '土壤检测', content: '茶园土壤采样检测', status: 'completed', staff: '张技术员' },
  { id: 'S005', date: '2025-08-25', farmer: '刘国强', type: '农资配送', content: '农药配送上门', status: 'completed', staff: '王配送' },
  { id: 'S006', date: '2025-08-25', farmer: '周玉梅', type: '气象预警', content: '暴雨预警通知推送', status: 'completed', staff: '系统自动' }
]

export const newsData = [
  { source: '农业农村部', date: '2025-08-26', title: '2025年粮食生产支持政策发布', summary: '中央财政安排种粮补贴资金1205亿元，支持粮食生产。', category: '政策' },
  { source: '湖南省农业农村厅', date: '2025-08-25', title: '湖南晚稻田间管理技术指导意见', summary: '省农业农村厅发布晚稻中后期管理技术要点，指导农户科学种田。', category: '技术' },
  { source: '央视新闻', date: '2025-08-24', title: '全国蔬菜价格小幅上涨', summary: '受降雨天气影响，全国蔬菜价格环比上涨2.3%。', category: '市场' },
  { source: '新华社', date: '2025-08-23', title: '数字农业农村发展规划推进', summary: '农业农村部加快推进数字技术在农业生产中的应用。', category: '政策' }
]
