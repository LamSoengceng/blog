// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-11 收盘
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
  "updatedAt": "2026-12-11 收盘",
  "sourceMode": "hithink-finance（同花顺）真实行情",
  "trackedMarkets": 7,
  "watchlistSize": 9,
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
    "value": "3,613.74",
    "change": "-38.97",
    "changePct": "-1.07%",
    "trend": [
      3674.49,
      3653.22,
      3667.76,
      3664.02,
      3618.69,
      3600.62,
      3639.59,
      3635.07,
      3652.71,
      3614.12
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,960.95",
    "change": "-56.00",
    "changePct": "-1.39%",
    "trend": [
      4114.32,
      4082.27,
      4076.09,
      4059.93,
      4005.79,
      3994.11,
      4013.84,
      3995.85,
      4016.95,
      3960.6
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,432.01",
    "change": "-129.44",
    "changePct": "-1.97%",
    "trend": [
      6572.73,
      6496.36,
      6572.84,
      6594.31,
      6415.04,
      6354.94,
      6523.39,
      6494.16,
      6561.45,
      6431.94
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,056.22",
    "change": "-131.88",
    "changePct": "-2.13%",
    "trend": [
      6265.01,
      6195.44,
      6281.69,
      6315.79,
      6070,
      5980.25,
      6175.06,
      6115.92,
      6188.1,
      6056.15
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,268.01",
    "change": "-71.30",
    "changePct": "-3.05%",
    "trend": [
      2542.182,
      2469.092,
      2484.3,
      2464.506,
      2354.088,
      2301.073,
      2335.843,
      2304.291,
      2339.309,
      2267.293
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,333.81",
    "change": "-53.33",
    "changePct": "-3.84%",
    "trend": [
      1422,
      1371.68,
      1397.74,
      1383.2,
      1361.08,
      1328.37,
      1366.16,
      1381,
      1387.14,
      1333.59
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,562.00",
    "change": "-233.10",
    "changePct": "-2.16%",
    "trend": [
      11153.736,
      11001.459,
      11062.434,
      11035.204,
      10701.059,
      10599.238,
      10768.175,
      10667.451,
      10795.099,
      10556.247
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.035",
    "changePct": "-1.42%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.458",
    "changePct": "-2.15%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.460",
    "changePct": "-2.30%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.417",
    "changePct": "-3.61%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.285",
    "changePct": "-2.97%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.798",
    "changePct": "-4.43%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.391",
    "changePct": "-4.40%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.905",
    "changePct": "+0.44%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.435",
    "changePct": "-2.03%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-4.13%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-1.82%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.28%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-2.01%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-1.69%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.64%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "6305亿",
    "state": "6305亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "2962亿",
    "state": "占两市 47.0%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "3344亿",
    "state": "占两市 53.0%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "1442亿",
    "state": "占深市 43.1%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-11",
  "limitUpCount": 33,
  "limitBreakCount": 9,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "002432",
    "name": "九安医疗",
    "price": "55.01",
    "pct": "+10.00%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "大模型投资+糖尿病照护+AI医疗",
    "sealMoney": "5.1亿"
  },
  {
    "ticker": "301287",
    "name": "康力源",
    "price": "44.15",
    "pct": "+20.01%",
    "limitUpTime": "10:16",
    "boards": "首板",
    "reason": "",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603370",
    "name": "华新精科",
    "price": "30.23",
    "pct": "+10.01%",
    "limitUpTime": "09:30",
    "boards": "3连板",
    "reason": "董事长提议回购+人形机器人+关节电机铁芯",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "605179",
    "name": "一鸣食品",
    "price": "23.71",
    "pct": "+10.02%",
    "limitUpTime": "09:31",
    "boards": "2连板",
    "reason": "大消费+乳业+再融资扩产",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "002623",
    "name": "亚玛顿",
    "price": "20.34",
    "pct": "+10.01%",
    "limitUpTime": "09:53",
    "boards": "首板",
    "reason": "控制权变更+光伏玻璃+钙钛矿",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "002017",
    "name": "东信和平",
    "price": "17.38",
    "pct": "+10.00%",
    "limitUpTime": "09:40",
    "boards": "3连板",
    "reason": "后量子密码+数字身份安全+央企",
    "sealMoney": "2.5亿"
  },
  {
    "ticker": "605011",
    "name": "杭州热电",
    "price": "15.96",
    "pct": "+9.99%",
    "limitUpTime": "09:44",
    "boards": "首板",
    "reason": "热电联产+集中供热+国企改革",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "000888",
    "name": "峨眉山Ａ",
    "price": "14.42",
    "pct": "+9.99%",
    "limitUpTime": "09:25",
    "boards": "3连板",
    "reason": "综艺+冰雪旅游+乐山机场通航+文旅产业",
    "sealMoney": "3.1亿"
  },
  {
    "ticker": "000530",
    "name": "冰山冷热",
    "price": "12.89",
    "pct": "+9.98%",
    "limitUpTime": "09:37",
    "boards": "2连板",
    "reason": "冰雪工程+数据中心液冷+船舶制冷",
    "sealMoney": "2.5亿"
  },
  {
    "ticker": "600356",
    "name": "恒丰纸业",
    "price": "12.22",
    "pct": "+9.99%",
    "limitUpTime": "09:32",
    "boards": "首板",
    "reason": "新型烟草用纸+HNB国标+卷烟纸出口",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "003039",
    "name": "顺控发展",
    "price": "11.99",
    "pct": "+10.00%",
    "limitUpTime": "09:32",
    "boards": "首板",
    "reason": "水务+固废处理+佛山国资",
    "sealMoney": "1.4亿"
  },
  {
    "ticker": "600571",
    "name": "信雅达",
    "price": "11.94",
    "pct": "+10.05%",
    "limitUpTime": "09:31",
    "boards": "首板",
    "reason": "后量子密码+AI金融+金融科技",
    "sealMoney": "1.7亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "002685",
    "name": "华东重机",
    "price": "10.23",
    "pct": "+9.30%",
    "openTimes": 3,
    "turnover": "26亿"
  },
  {
    "ticker": "000978",
    "name": "桂林旅游",
    "price": "7.33",
    "pct": "+7.95%",
    "openTimes": 4,
    "turnover": "6亿"
  },
  {
    "ticker": "001258",
    "name": "立新能源",
    "price": "8.54",
    "pct": "+6.88%",
    "openTimes": 1,
    "turnover": "5亿"
  },
  {
    "ticker": "600749",
    "name": "西藏旅游",
    "price": "13.71",
    "pct": "+6.20%",
    "openTimes": 2,
    "turnover": "4亿"
  },
  {
    "ticker": "003037",
    "name": "三和管桩",
    "price": "4.98",
    "pct": "+4.84%",
    "openTimes": 2,
    "turnover": "1亿"
  },
  {
    "ticker": "002930",
    "name": "宏川智慧",
    "price": "8.05",
    "pct": "+4.27%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "002786",
    "name": "银宝山新",
    "price": "8.05",
    "pct": "+3.88%",
    "openTimes": 1,
    "turnover": "7亿"
  },
  {
    "ticker": "002862",
    "name": "实丰文化",
    "price": "11.83",
    "pct": "+2.96%",
    "openTimes": 1,
    "turnover": "1亿"
  }
]

export const ladderDate: string | null = "2026-12-11"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 7,
    "names": [
      "一鸣食品",
      "冰山冷热",
      "富奥股份"
    ]
  },
  {
    "label": "3板",
    "count": 3,
    "names": [
      "东信和平",
      "华新精科",
      "峨眉山Ａ"
    ]
  },
  {
    "label": "5板",
    "count": 1,
    "names": [
      "西安饮食"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "8346279",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "6029114",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "5840271",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4629570",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "4539190",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "4290165",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "3914197",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "3883750",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002685",
    "name": "华东重机",
    "heat": "3396124",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002579",
    "name": "中京电子",
    "heat": "3263338",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "41879.2",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002685",
    "name": "华东重机",
    "heat": "26218.0",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000530",
    "name": "冰山冷热",
    "heat": "25766.9",
    "rankChange": 1
  },
  {
    "rank": 4,
    "ticker": "002354",
    "name": "天娱数科",
    "heat": "18320.8",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "601579",
    "name": "会稽山",
    "heat": "17918.7",
    "rankChange": 1
  },
  {
    "rank": 6,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "16763.8",
    "rankChange": 3
  },
  {
    "rank": 7,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "16731.3",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "605179",
    "name": "一鸣食品",
    "heat": "16650.1",
    "rankChange": 2
  },
  {
    "rank": 9,
    "ticker": "000978",
    "name": "桂林旅游",
    "heat": "15617.3",
    "rankChange": 3
  },
  {
    "rank": 10,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "14478.1",
    "rankChange": 1
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 2,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+7.27%",
    "netValue": "-0.97亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.01亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 5,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-2.39%",
    "netValue": "0.91亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.33亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 7,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+9.97%",
    "netValue": "2.25亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.73亿",
    "concepts": [
      "区块链",
      "智慧政务",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 9,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "+10.05%",
    "netValue": "3.41亿",
    "orgNet": "1.20亿",
    "hotMoneyNet": "-0.33亿",
    "concepts": [
      "无人零售",
      "空气能热泵",
      "冰雪产业"
    ]
  },
  {
    "rank": 11,
    "ticker": "601579",
    "name": "会稽山",
    "pct": "+9.98%",
    "netValue": "0.55亿",
    "orgNet": "—",
    "hotMoneyNet": "1.04亿",
    "concepts": [
      "共同富裕示范区",
      "白酒概念"
    ]
  },
  {
    "rank": 12,
    "ticker": "002579",
    "name": "中京电子",
    "pct": "+10.01%",
    "netValue": "0.14亿",
    "orgNet": "-1.39亿",
    "hotMoneyNet": "0.77亿",
    "concepts": [
      "MiniLED",
      "PCB概念",
      "共封装光学(CPO)"
    ]
  },
  {
    "rank": 13,
    "ticker": "000888",
    "name": "峨眉山A",
    "pct": "+9.98%",
    "netValue": "1.46亿",
    "orgNet": "0.05亿",
    "hotMoneyNet": "1.18亿",
    "concepts": [
      "旅游概念",
      "冰雪产业",
      "啤酒概念"
    ]
  },
  {
    "rank": 16,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+10.06%",
    "netValue": "0.77亿",
    "orgNet": "—",
    "hotMoneyNet": "0.51亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 17,
    "ticker": "002017",
    "name": "东信和平",
    "pct": "+10.03%",
    "netValue": "2.14亿",
    "orgNet": "0.23亿",
    "hotMoneyNet": "0.88亿",
    "concepts": [
      "数字货币",
      "移动支付",
      "电子身份证"
    ]
  },
  {
    "rank": 18,
    "ticker": "002354",
    "name": "天娱数科",
    "pct": "+10.02%",
    "netValue": "3.98亿",
    "orgNet": "-0.05亿",
    "hotMoneyNet": "1.67亿",
    "concepts": [
      "快手概念",
      "AI视频",
      "小红书概念"
    ]
  }
]
