// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-25 收盘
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
  "updatedAt": "2026-12-25 收盘",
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
    "value": "3,557.74",
    "change": "-25.98",
    "changePct": "-0.72%",
    "trend": [
      3632.59,
      3627.56,
      3622.14,
      3616.04,
      3619.74,
      3624.26,
      3603.06,
      3578.63,
      3583.72,
      3557.74
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,902.84",
    "change": "-26.66",
    "changePct": "-0.68%",
    "trend": [
      3998.25,
      3991.33,
      3995.2,
      3992.54,
      3990.7,
      3987.46,
      3956.55,
      3929.45,
      3929.5,
      3902.84
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,317.77",
    "change": "-93.88",
    "changePct": "-1.46%",
    "trend": [
      6522.5,
      6556.75,
      6562.12,
      6536.21,
      6477.87,
      6571.8,
      6485.18,
      6376.7,
      6411.65,
      6317.77
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "5,930.48",
    "change": "-133.89",
    "changePct": "-2.21%",
    "trend": [
      6173.74,
      6195.61,
      6192.54,
      6203.24,
      6130.16,
      6259,
      6132.67,
      5994.34,
      6064.37,
      5930.48
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,189.33",
    "change": "-48.71",
    "changePct": "-2.18%",
    "trend": [
      2322.641,
      2329.159,
      2359.213,
      2366.471,
      2338.389,
      2365.32,
      2284.842,
      2227.326,
      2238.043,
      2189.334
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,234.62",
    "change": "-28.44",
    "changePct": "-2.25%",
    "trend": [
      1333.12,
      1343.8,
      1343.79,
      1340.12,
      1343.9,
      1329.98,
      1280.35,
      1246.21,
      1263.06,
      1234.62
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,310.05",
    "change": "-168.00",
    "changePct": "-1.60%",
    "trend": [
      10748.878,
      10771.869,
      10806.192,
      10813.228,
      10722.548,
      10833.034,
      10621.372,
      10437.285,
      10478.057,
      10310.053
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "3.978",
    "changePct": "-0.70%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.365",
    "changePct": "-1.27%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.422",
    "changePct": "-2.06%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.309",
    "changePct": "-2.02%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.206",
    "changePct": "-2.17%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.728",
    "changePct": "-3.19%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.362",
    "changePct": "-4.23%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.915",
    "changePct": "+0.77%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.450",
    "changePct": "0.00%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.676",
    "changePct": "+0.84%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-4.63%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-3.59%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.09%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-0.87%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-3.61%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+0.24%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.23万亿",
    "state": "1.23万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5564亿",
    "state": "占两市 45.4%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "6701亿",
    "state": "占两市 54.6%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3074亿",
    "state": "占深市 45.9%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-25",
  "limitUpCount": 29,
  "limitBreakCount": 15,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "603232",
    "name": "格尔软件",
    "price": "24.62",
    "pct": "+10.01%",
    "limitUpTime": "14:30",
    "boards": "首板",
    "reason": "抗量子密码+AI安全+网络安全",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "002882",
    "name": "金龙羽",
    "price": "21.02",
    "pct": "+9.99%",
    "limitUpTime": "10:46",
    "boards": "首板",
    "reason": "固态电池+电解质+机器人电池+电线电缆",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "603221",
    "name": "爱丽家居",
    "price": "18.77",
    "pct": "+10.02%",
    "limitUpTime": "09:35",
    "boards": "3连板",
    "reason": "拟收购欧康诺+存储测试+PVC地板",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "000985",
    "name": "大庆华科",
    "price": "18.55",
    "pct": "+10.02%",
    "limitUpTime": "09:30",
    "boards": "2连板",
    "reason": "石油树脂+聚丙烯+央企背景",
    "sealMoney": "3.4亿"
  },
  {
    "ticker": "002889",
    "name": "东方嘉盛",
    "price": "18.33",
    "pct": "+10.02%",
    "limitUpTime": "09:25",
    "boards": "首板",
    "reason": "光刻机保税维修+半导体供应链+智慧仓",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "002439",
    "name": "启明星辰",
    "price": "17.41",
    "pct": "+9.98%",
    "limitUpTime": "09:51",
    "boards": "首板",
    "reason": "AI安全+数据安全+前三季度扭亏",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "600392",
    "name": "盛和资源",
    "price": "15.65",
    "pct": "+9.98%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "稀土+股权转让+财政部实控",
    "sealMoney": "1.7亿"
  },
  {
    "ticker": "600265",
    "name": "*ST景谷",
    "price": "15.14",
    "pct": "+10.03%",
    "limitUpTime": "09:25",
    "boards": "首板",
    "reason": "算力租赁+林业+人造板",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "603906",
    "name": "龙蟠科技",
    "price": "14.91",
    "pct": "+10.04%",
    "limitUpTime": "10:13",
    "boards": "首板",
    "reason": "磷酸铁锂+宁德时代产业链+固态电池材料",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "603138",
    "name": "海量数据",
    "price": "14.33",
    "pct": "+9.98%",
    "limitUpTime": "09:31",
    "boards": "首板",
    "reason": "数据安全+定增募投+数据库",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "002645",
    "name": "华宏科技",
    "price": "13.54",
    "pct": "+9.99%",
    "limitUpTime": "10:46",
    "boards": "首板",
    "reason": "稀土永磁+稀土氧化物+机器人",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "002104",
    "name": "恒宝股份",
    "price": "13.43",
    "pct": "+9.99%",
    "limitUpTime": "09:25",
    "boards": "3连板",
    "reason": "抗量子密码+量子安全+数字人民币+eSIM",
    "sealMoney": "1.6亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "300066",
    "name": "三川智慧",
    "price": "4.67",
    "pct": "+15.02%",
    "openTimes": 3,
    "turnover": "5亿"
  },
  {
    "ticker": "300341",
    "name": "麦克奥迪",
    "price": "12.43",
    "pct": "+12.39%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "001326",
    "name": "联域股份",
    "price": "70.10",
    "pct": "+9.74%",
    "openTimes": 9,
    "turnover": "7亿"
  },
  {
    "ticker": "600714",
    "name": "金瑞矿业",
    "price": "12.81",
    "pct": "+8.10%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "000795",
    "name": "英洛华",
    "price": "11.47",
    "pct": "+8.00%",
    "openTimes": 2,
    "turnover": "27亿"
  },
  {
    "ticker": "603159",
    "name": "上海亚虹",
    "price": "20.75",
    "pct": "+7.57%",
    "openTimes": 6,
    "turnover": "2亿"
  },
  {
    "ticker": "000888",
    "name": "峨眉山A",
    "price": "19.83",
    "pct": "+7.42%",
    "openTimes": 5,
    "turnover": "26亿"
  },
  {
    "ticker": "000837",
    "name": "秦川机床",
    "price": "13.29",
    "pct": "+6.92%",
    "openTimes": 7,
    "turnover": "26亿"
  }
]

export const ladderDate: string | null = "2026-12-25"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 4,
    "names": [
      "三峡新材",
      "中化装备",
      "大庆华科"
    ]
  },
  {
    "label": "3板",
    "count": 2,
    "names": [
      "恒宝股份",
      "爱丽家居"
    ]
  },
  {
    "label": "4板",
    "count": 1,
    "names": [
      "广东鸿图"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "6204875",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "4812551",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "4788776",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002467",
    "name": "二六三",
    "heat": "4082770",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002017",
    "name": "东信和平",
    "heat": "4077255",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "4010089",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "3877439",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002104",
    "name": "恒宝股份",
    "heat": "3740835",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3542516",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000795",
    "name": "英洛华",
    "heat": "2953652",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002045",
    "name": "国光电器",
    "heat": "34413.9",
    "rankChange": 1
  },
  {
    "rank": 2,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "25524.7",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "600392",
    "name": "盛和资源",
    "heat": "25499.2",
    "rankChange": 1
  },
  {
    "rank": 4,
    "ticker": "603232",
    "name": "格尔软件",
    "heat": "21834.1",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002889",
    "name": "东方嘉盛",
    "heat": "20842.4",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "603906",
    "name": "龙蟠科技",
    "heat": "20494.3",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "20246.6",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "18792.3",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "688815",
    "name": "羲禾科技",
    "heat": "17754.0",
    "rankChange": 2
  },
  {
    "rank": 10,
    "ticker": "600868",
    "name": "梅雁吉祥",
    "heat": "17256.7",
    "rankChange": 6
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-7.23%",
    "netValue": "-2.49亿",
    "orgNet": "-1.41亿",
    "hotMoneyNet": "0.03亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 4,
    "ticker": "002467",
    "name": "二六三",
    "pct": "-3.91%",
    "netValue": "-0.72亿",
    "orgNet": "-0.56亿",
    "hotMoneyNet": "-0.03亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 5,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "-9.98%",
    "netValue": "0.81亿",
    "orgNet": "0.92亿",
    "hotMoneyNet": "-0.00亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 6,
    "ticker": "002104",
    "name": "恒宝股份",
    "pct": "+9.99%",
    "netValue": "0.20亿",
    "orgNet": "-0.37亿",
    "hotMoneyNet": "-0.16亿",
    "concepts": [
      "电子身份证",
      "移动支付",
      "数字货币"
    ]
  },
  {
    "rank": 10,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-0.91%",
    "netValue": "-2.42亿",
    "orgNet": "—",
    "hotMoneyNet": "-2.27亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 11,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "-9.13%",
    "netValue": "-0.25亿",
    "orgNet": "—",
    "hotMoneyNet": "0.03亿",
    "concepts": [
      "预制菜",
      "职业教育",
      "国企改革"
    ]
  },
  {
    "rank": 13,
    "ticker": "002583",
    "name": "海能达",
    "pct": "-9.96%",
    "netValue": "-1.83亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.02亿",
    "concepts": [
      "卫星导航",
      "中俄贸易概念",
      "华为汽车"
    ]
  },
  {
    "rank": 14,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "-9.98%",
    "netValue": "-0.92亿",
    "orgNet": "-0.98亿",
    "hotMoneyNet": "-0.13亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 17,
    "ticker": "003040",
    "name": "楚天龙",
    "pct": "+6.47%",
    "netValue": "0.52亿",
    "orgNet": "-0.09亿",
    "hotMoneyNet": "—",
    "concepts": [
      "电子身份证",
      "数字货币",
      "移动支付"
    ]
  },
  {
    "rank": 23,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "+10.01%",
    "netValue": "0.32亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.49亿",
    "concepts": [
      "电子身份证",
      "数据安全",
      "华为鲲鹏"
    ]
  }
]
