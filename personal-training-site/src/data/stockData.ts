// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-21 收盘
// 刻意不写入生成时间戳：数据无变化时保持零 diff，GitHub Actions 自动提交才不会每天空转。
export type StockIndex = {
  name: string
  symbol: string
  region: string
  value: string
  change: string
  changePct: string
  trend: number[]
}

export type WatchItem = {
  symbol: string
  name: string
  category: string
  price: string
  changePct: string
  note: string
}

export type SectorPulse = {
  name: string
  changePct: string
  breadth: string
  note: string
}

export type CapitalMetric = {
  label: string
  value: string
  note: string
}

export type DomesticFlow = {
  name: string
  value: string
  state: string
  note: string
}

export type LimitUpItem = {
  ticker: string
  name: string
  price: string
  pct: string
  limitUpTime: string
  boards: string
  reason: string
  sealMoney: string
}

export type LimitBreakItem = {
  ticker: string
  name: string
  price: string
  pct: string
  openTimes: number | string // 数据缺失时写入 '—'
  turnover: string
}

export type LadderBoard = {
  label: string
  count: number
  names: string[]
}

export type RankItem = {
  rank: number
  ticker: string
  name: string
  heat: string
  rankChange: number
}

export type DragonTigerItem = {
  rank: number | string
  ticker: string
  name: string
  pct: string
  netValue: string
  orgNet: string
  hotMoneyNet: string
  concepts: string[]
}

export const stockMeta = {
  "updatedAt": "2026-12-21 收盘",
  "sourceMode": "hithink-finance（同花顺）真实行情",
  "trackedMarkets": 7,
  "watchlistSize": 10,
  "nextRefresh": "交易日收盘后运行更新脚本刷新",
  "capitalProfile": "50w RMB reference account"
}

export const capitalMetrics: CapitalMetric[] = [
  {
    "label": "参考资金规模",
    "value": "50w",
    "note": "页面按中等资金账户设计，强调仓位、回撤和流动性。"
  },
  {
    "label": "单一方向上限",
    "value": "15%",
    "note": "主题、行业或个股暴露过高时需要提示。"
  },
  {
    "label": "现金/货基缓冲",
    "value": "20%",
    "note": "用于应对波动、补仓和错过行情后的再平衡。"
  },
  {
    "label": "回撤预警",
    "value": "-8%",
    "note": "不是强制止损线，而是触发复盘和降风险的阈值。"
  }
]

export const stockIndices: StockIndex[] = [
  {
    "name": "上证指数",
    "symbol": "000001.SH",
    "region": "A股主板",
    "value": "3,624.26",
    "change": "+4.52",
    "changePct": "+0.12%",
    "trend": [
      3639.59,
      3635.07,
      3652.71,
      3629.1,
      3632.59,
      3627.56,
      3622.14,
      3616.04,
      3619.74,
      3624.26
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,987.46",
    "change": "-3.24",
    "changePct": "-0.08%",
    "trend": [
      4013.84,
      3995.85,
      4016.95,
      3989.75,
      3998.25,
      3991.33,
      3995.2,
      3992.54,
      3990.7,
      3987.46
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,571.80",
    "change": "+93.93",
    "changePct": "+1.45%",
    "trend": [
      6523.39,
      6494.16,
      6561.45,
      6486.88,
      6522.5,
      6556.75,
      6562.12,
      6536.21,
      6477.87,
      6571.8
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,259.00",
    "change": "+128.84",
    "changePct": "+2.10%",
    "trend": [
      6175.06,
      6115.92,
      6188.1,
      6135.91,
      6173.74,
      6195.61,
      6192.54,
      6203.24,
      6130.16,
      6259
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,365.32",
    "change": "+26.93",
    "changePct": "+1.15%",
    "trend": [
      2335.843,
      2304.291,
      2339.309,
      2316.958,
      2322.641,
      2329.159,
      2359.213,
      2366.471,
      2338.389,
      2365.32
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,329.98",
    "change": "-13.92",
    "changePct": "-1.04%",
    "trend": [
      1366.16,
      1381,
      1387.14,
      1347.97,
      1333.12,
      1343.8,
      1343.79,
      1340.12,
      1343.9,
      1329.98
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,833.03",
    "change": "+110.49",
    "changePct": "+1.03%",
    "trend": [
      10768.175,
      10667.451,
      10795.099,
      10684.357,
      10748.878,
      10771.869,
      10806.192,
      10813.228,
      10722.548,
      10833.034
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.065",
    "changePct": "-0.32%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.608",
    "changePct": "+1.40%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.551",
    "changePct": "+2.04%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.408",
    "changePct": "-0.56%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.381",
    "changePct": "+1.23%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.802",
    "changePct": "-0.25%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.423",
    "changePct": "+0.95%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.886",
    "changePct": "-0.89%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.455",
    "changePct": "+2.94%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.635",
    "changePct": "+3.35%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+0.83%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+3.09%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.01%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+0.02%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+2.02%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+1.38%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.36万亿",
    "state": "1.36万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "6164亿",
    "state": "占两市 45.3%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7435亿",
    "state": "占两市 54.7%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3466亿",
    "state": "占深市 46.6%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-21",
  "limitUpCount": 92,
  "limitBreakCount": 30,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "688137",
    "name": "近岸蛋白",
    "price": "126.24",
    "pct": "+20.00%",
    "limitUpTime": "10:51",
    "boards": "首板",
    "reason": "mRNA原料酶+细胞免疫治疗+重组蛋白",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "688131",
    "name": "皓元医药",
    "price": "108.60",
    "pct": "+20.00%",
    "limitUpTime": "10:36",
    "boards": "首板",
    "reason": "Anthropic使用试剂+AI制药+ADC CDMO",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "301047",
    "name": "义翘神州",
    "price": "103.57",
    "pct": "+20.00%",
    "limitUpTime": "09:56",
    "boards": "首板",
    "reason": "AI靶点蛋白+CRO+生物试剂",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "301080",
    "name": "百普赛斯",
    "price": "88.34",
    "pct": "+19.99%",
    "limitUpTime": "11:20",
    "boards": "首板",
    "reason": "AI制药+重组蛋白+创新药",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "603119",
    "name": "浙江荣泰",
    "price": "71.82",
    "pct": "+10.00%",
    "limitUpTime": "09:59",
    "boards": "首板",
    "reason": "人形机器人+精密结构件+股份转让",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "002432",
    "name": "九安医疗",
    "price": "69.85",
    "pct": "+10.00%",
    "limitUpTime": "11:18",
    "boards": "首板",
    "reason": "大模型投资+DeepSeek拟IPO+AI医疗",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "605289",
    "name": "罗曼股份",
    "price": "67.84",
    "pct": "+10.00%",
    "limitUpTime": "10:04",
    "boards": "首板",
    "reason": "AI算力+算力服务+液冷",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "001326",
    "name": "联域股份",
    "price": "62.80",
    "pct": "+10.00%",
    "limitUpTime": "09:36",
    "boards": "首板",
    "reason": "薄膜铌酸锂+硅光+机器人零部件+植物照明",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "300473",
    "name": "德尔股份",
    "price": "59.89",
    "pct": "+20.00%",
    "limitUpTime": "10:00",
    "boards": "首板",
    "reason": "机器人零部件+具身智能+固态电池",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "688489",
    "name": "三未信安",
    "price": "55.80",
    "pct": "+20.00%",
    "limitUpTime": "09:31",
    "boards": "首板",
    "reason": "抗量子密码+网络安全+人形机器人+股权激励",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "688023",
    "name": "安恒信息",
    "price": "55.66",
    "pct": "+20.01%",
    "limitUpTime": "09:32",
    "boards": "首板",
    "reason": "AI安全+数据安全+托管安全服务",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "605488",
    "name": "福莱新材",
    "price": "54.96",
    "pct": "+10.01%",
    "limitUpTime": "10:36",
    "boards": "首板",
    "reason": "人形机器人+柔性传感+数据采集手套+电子级功能材料",
    "sealMoney": "0.3亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688577",
    "name": "浙海德曼",
    "price": "51.43",
    "pct": "+16.89%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "688030",
    "name": "山石网科",
    "price": "23.08",
    "pct": "+15.98%",
    "openTimes": 1,
    "turnover": "5亿"
  },
  {
    "ticker": "688651",
    "name": "盛邦安全",
    "price": "34.03",
    "pct": "+14.31%",
    "openTimes": 2,
    "turnover": "7亿"
  },
  {
    "ticker": "300100",
    "name": "双林股份",
    "price": "26.28",
    "pct": "+14.26%",
    "openTimes": 1,
    "turnover": "16亿"
  },
  {
    "ticker": "000768",
    "name": "中航西飞",
    "price": "21.31",
    "pct": "+9.85%",
    "openTimes": 7,
    "turnover": "15亿"
  },
  {
    "ticker": "600588",
    "name": "用友网络",
    "price": "8.98",
    "pct": "+9.25%",
    "openTimes": 1,
    "turnover": "17亿"
  },
  {
    "ticker": "603383",
    "name": "顶点软件",
    "price": "27.92",
    "pct": "+9.15%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "600620",
    "name": "天宸股份",
    "price": "3.47",
    "pct": "+9.12%",
    "openTimes": 3,
    "turnover": "1亿"
  }
]

export const ladderDate: string | null = "2026-12-21"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 3,
    "names": [
      "凯撒旅业",
      "峨眉山Ａ",
      "百傲化学"
    ]
  },
  {
    "label": "3板",
    "count": 5,
    "names": [
      "三星新材",
      "太极股份",
      "海洋王"
    ]
  },
  {
    "label": "4板",
    "count": 1,
    "names": [
      "国光电器"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002467",
    "name": "二六三",
    "heat": "5169990",
    "rankChange": 1
  },
  {
    "rank": 2,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "5140263",
    "rankChange": -1
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "4978443",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "4269247",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "3939397",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "3663030",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002583",
    "name": "海能达",
    "heat": "2940913",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "2855944",
    "rankChange": 2
  },
  {
    "rank": 9,
    "ticker": "002045",
    "name": "国光电器",
    "heat": "2847462",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002017",
    "name": "东信和平",
    "heat": "2822209",
    "rankChange": -2
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "603360",
    "name": "百傲化学",
    "heat": "57228.0",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "601360",
    "name": "三六零",
    "heat": "20835.5",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "19505.5",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "11438.6",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "000656",
    "name": "金科股份",
    "heat": "9476.7",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002131",
    "name": "利欧股份",
    "heat": "9366.8",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "003029",
    "name": "吉大正元",
    "heat": "8777.6",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "7280.1",
    "rankChange": 1
  },
  {
    "rank": 9,
    "ticker": "300674",
    "name": "宇信科技",
    "heat": "6929.0",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002212",
    "name": "天融信",
    "heat": "6920.7",
    "rankChange": 1
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+6.47%",
    "netValue": "-0.08亿",
    "orgNet": "0.00亿",
    "hotMoneyNet": "0.62亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 2,
    "ticker": "002268",
    "name": "电科网安",
    "pct": "+7.54%",
    "netValue": "0.28亿",
    "orgNet": "-2.04亿",
    "hotMoneyNet": "—",
    "concepts": [
      "数字货币",
      "财税数字化",
      "跨境支付(CIPS)"
    ]
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-6.94%",
    "netValue": "-0.25亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.09亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 4,
    "ticker": "600797",
    "name": "浙大网新",
    "pct": "+10.01%",
    "netValue": "3.65亿",
    "orgNet": "—",
    "hotMoneyNet": "1.84亿",
    "concepts": [
      "云计算",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 8,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "+3.84%",
    "netValue": "-1.54亿",
    "orgNet": "—",
    "hotMoneyNet": "0.12亿",
    "concepts": [
      "预制菜",
      "职业教育",
      "国企改革"
    ]
  },
  {
    "rank": 9,
    "ticker": "000888",
    "name": "峨眉山A",
    "pct": "+10.03%",
    "netValue": "2.02亿",
    "orgNet": "0.70亿",
    "hotMoneyNet": "—",
    "concepts": [
      "旅游概念",
      "冰雪产业",
      "啤酒概念"
    ]
  },
  {
    "rank": 12,
    "ticker": "002045",
    "name": "国光电器",
    "pct": "+10.03%",
    "netValue": "1.42亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.55亿",
    "concepts": [
      "智能音箱",
      "NFT概念",
      "ChatGPT概念"
    ]
  },
  {
    "rank": 14,
    "ticker": "000555",
    "name": "神州信息",
    "pct": "+9.98%",
    "netValue": "1.91亿",
    "orgNet": "-0.07亿",
    "hotMoneyNet": "0.41亿",
    "concepts": [
      "数字货币",
      "华为鲲鹏",
      "财税数字化"
    ]
  },
  {
    "rank": 17,
    "ticker": "002432",
    "name": "九安医疗",
    "pct": "+10.00%",
    "netValue": "5.04亿",
    "orgNet": "0.77亿",
    "hotMoneyNet": "2.42亿",
    "concepts": [
      "血氧仪",
      "智能穿戴",
      "小米概念"
    ]
  },
  {
    "rank": 20,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+5.95%",
    "netValue": "-0.67亿",
    "orgNet": "0.00亿",
    "hotMoneyNet": "0.17亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  }
]
