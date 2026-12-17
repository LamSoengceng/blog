// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-17 收盘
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
  "updatedAt": "2026-12-17 收盘",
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
    "value": "3,616.04",
    "change": "-6.10",
    "changePct": "-0.17%",
    "trend": [
      3618.69,
      3600.62,
      3639.59,
      3635.07,
      3652.71,
      3629.1,
      3632.59,
      3627.56,
      3622.14,
      3616.04
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,992.54",
    "change": "-2.66",
    "changePct": "-0.07%",
    "trend": [
      4005.79,
      3994.11,
      4013.84,
      3995.85,
      4016.95,
      3989.75,
      3998.25,
      3991.33,
      3995.2,
      3992.54
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,536.21",
    "change": "-25.91",
    "changePct": "-0.39%",
    "trend": [
      6415.04,
      6354.94,
      6523.39,
      6494.16,
      6561.45,
      6486.88,
      6522.5,
      6556.75,
      6562.12,
      6536.21
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,203.24",
    "change": "+10.70",
    "changePct": "+0.17%",
    "trend": [
      6070,
      5980.25,
      6175.06,
      6115.92,
      6188.1,
      6135.91,
      6173.74,
      6195.61,
      6192.54,
      6203.24
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,366.47",
    "change": "+7.26",
    "changePct": "+0.31%",
    "trend": [
      2354.088,
      2301.073,
      2335.843,
      2304.291,
      2339.309,
      2316.958,
      2322.641,
      2329.159,
      2359.213,
      2366.471
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,340.12",
    "change": "-3.67",
    "changePct": "-0.27%",
    "trend": [
      1361.08,
      1328.37,
      1366.16,
      1381,
      1387.14,
      1347.97,
      1333.12,
      1343.8,
      1343.79,
      1340.12
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,813.23",
    "change": "+7.04",
    "changePct": "+0.07%",
    "trend": [
      10701.059,
      10599.238,
      10768.175,
      10667.451,
      10795.099,
      10684.357,
      10748.878,
      10771.869,
      10806.192,
      10813.228
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.069",
    "changePct": "-0.05%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.585",
    "changePct": "-0.44%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.531",
    "changePct": "+0.12%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.416",
    "changePct": "-0.21%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.383",
    "changePct": "+0.21%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.807",
    "changePct": "-0.25%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.428",
    "changePct": "+1.66%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.889",
    "changePct": "-0.34%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.446",
    "changePct": "+0.45%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.567",
    "changePct": "+2.15%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+0.48%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+0.60%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.55%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-0.07%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+0.09%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.31%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.35万亿",
    "state": "1.35万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "6243亿",
    "state": "占两市 46.2%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7271亿",
    "state": "占两市 53.8%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3433亿",
    "state": "占深市 47.2%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-17",
  "limitUpCount": 50,
  "limitBreakCount": 27,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "603009",
    "name": "北特科技",
    "price": "79.86",
    "pct": "+10.00%",
    "limitUpTime": "09:31",
    "boards": "首板",
    "reason": "人形机器人丝杠+昆山基地投产+汽车零部件",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "603728",
    "name": "鸣志电器",
    "price": "66.50",
    "pct": "+10.01%",
    "limitUpTime": "09:32",
    "boards": "2连板",
    "reason": "人形机器人+空心杯电机+运动控制",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "002881",
    "name": "美格智能",
    "price": "43.05",
    "pct": "+9.99%",
    "limitUpTime": "09:34",
    "boards": "首板",
    "reason": "端侧AI+人形机器人+高算力模组",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "001317",
    "name": "三羊马",
    "price": "40.87",
    "pct": "+10.01%",
    "limitUpTime": "13:37",
    "boards": "首板",
    "reason": "汽车物流+“羊”字辈+三季报扭亏",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "603400",
    "name": "华之杰",
    "price": "39.26",
    "pct": "+10.00%",
    "limitUpTime": "14:51",
    "boards": "首板",
    "reason": "人形机器人+机器人关节模组+拟并购+液冷服务器",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "301210",
    "name": "金杨精密",
    "price": "34.76",
    "pct": "+19.99%",
    "limitUpTime": "13:01",
    "boards": "首板",
    "reason": "人形机器人+六维力传感器+回购",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "603051",
    "name": "鹿山新材",
    "price": "32.34",
    "pct": "+10.00%",
    "limitUpTime": "10:15",
    "boards": "首板",
    "reason": "电子皮肤+人形机器人+回购",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "001229",
    "name": "魅视科技",
    "price": "31.36",
    "pct": "+10.00%",
    "limitUpTime": "13:29",
    "boards": "首板",
    "reason": "算力服务+商业航天+AI视觉",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "003030",
    "name": "祖名股份",
    "price": "26.47",
    "pct": "+10.02%",
    "limitUpTime": "14:47",
    "boards": "首板",
    "reason": "协议转让+人造肉+豆制品",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "002268",
    "name": "电科网安",
    "price": "26.02",
    "pct": "+10.02%",
    "limitUpTime": "10:08",
    "boards": "首板",
    "reason": "量子科技+抗量子密码+网络安全+央企背景",
    "sealMoney": "2.2亿"
  },
  {
    "ticker": "300638",
    "name": "广和通",
    "price": "21.25",
    "pct": "+19.99%",
    "limitUpTime": "09:35",
    "boards": "首板",
    "reason": "端侧AI+机器人+AI基金备案",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "920876",
    "name": "慧为智能",
    "price": "19.24",
    "pct": "+30.00%",
    "limitUpTime": "09:36",
    "boards": "首板",
    "reason": "端侧AI+AI NAS+智能终端",
    "sealMoney": "0.1亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688651",
    "name": "盛邦安全",
    "price": "30.84",
    "pct": "+16.03%",
    "openTimes": 2,
    "turnover": "6亿"
  },
  {
    "ticker": "688210",
    "name": "统联精密",
    "price": "26.09",
    "pct": "+15.54%",
    "openTimes": 2,
    "turnover": "4亿"
  },
  {
    "ticker": "300369",
    "name": "绿盟科技",
    "price": "15.08",
    "pct": "+12.04%",
    "openTimes": 1,
    "turnover": "26亿"
  },
  {
    "ticker": "301383",
    "name": "天键股份",
    "price": "25.29",
    "pct": "+10.92%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "603080",
    "name": "新疆火炬",
    "price": "29.47",
    "pct": "+8.51%",
    "openTimes": 2,
    "turnover": "7亿"
  },
  {
    "ticker": "600706",
    "name": "曲江文旅",
    "price": "6.67",
    "pct": "+8.28%",
    "openTimes": 3,
    "turnover": "3亿"
  },
  {
    "ticker": "000710",
    "name": "贝瑞基因",
    "price": "8.55",
    "pct": "+7.41%",
    "openTimes": 2,
    "turnover": "4亿"
  },
  {
    "ticker": "603893",
    "name": "瑞芯微",
    "price": "239.00",
    "pct": "+6.96%",
    "openTimes": 2,
    "turnover": "77亿"
  }
]

export const ladderDate: string | null = "2026-12-17"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 6,
    "names": [
      "二六三",
      "千里科技",
      "国光电器"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "电科芯片"
    ]
  },
  {
    "label": "4板",
    "count": 1,
    "names": [
      "首开股份"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "8262236",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002467",
    "name": "二六三",
    "heat": "6476934",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "5401750",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "4440408",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "4196719",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "3889425",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002384",
    "name": "东山精密",
    "heat": "3488108",
    "rankChange": 1
  },
  {
    "rank": 8,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "3481367",
    "rankChange": -1
  },
  {
    "rank": 9,
    "ticker": "002685",
    "name": "华东重机",
    "heat": "3395649",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "3209984",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "50100.4",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "000678",
    "name": "襄阳轴承",
    "heat": "32126.8",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002583",
    "name": "海能达",
    "heat": "30481.3",
    "rankChange": 9
  },
  {
    "rank": 4,
    "ticker": "300638",
    "name": "广和通",
    "heat": "29824.9",
    "rankChange": 3
  },
  {
    "rank": 5,
    "ticker": "600850",
    "name": "电科数字",
    "heat": "28699.6",
    "rankChange": 13
  },
  {
    "rank": 6,
    "ticker": "002724",
    "name": "海洋王",
    "heat": "27016.5",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002197",
    "name": "证通电子",
    "heat": "24981.0",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "603169",
    "name": "兰石重装",
    "heat": "23069.5",
    "rankChange": 3
  },
  {
    "rank": 9,
    "ticker": "603009",
    "name": "北特科技",
    "heat": "20383.8",
    "rankChange": 3
  },
  {
    "rank": 10,
    "ticker": "600776",
    "name": "东方通信",
    "heat": "19063.8",
    "rankChange": 4
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+4.49%",
    "netValue": "-0.09亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.01亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "-10.02%",
    "netValue": "-3.64亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.42亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 3,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+10.08%",
    "netValue": "-0.35亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.14亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 4,
    "ticker": "600797",
    "name": "浙大网新",
    "pct": "+1.31%",
    "netValue": "1.57亿",
    "orgNet": "—",
    "hotMoneyNet": "2.42亿",
    "concepts": [
      "云计算",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 6,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "+0.55%",
    "netValue": "-2.54亿",
    "orgNet": "—",
    "hotMoneyNet": "-3.12亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 10,
    "ticker": "002017",
    "name": "东信和平",
    "pct": "+3.13%",
    "netValue": "-0.32亿",
    "orgNet": "0.29亿",
    "hotMoneyNet": "-0.71亿",
    "concepts": [
      "数字货币",
      "移动支付",
      "电子身份证"
    ]
  },
  {
    "rank": 11,
    "ticker": "600376",
    "name": "首开股份",
    "pct": "+10.07%",
    "netValue": "-0.22亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.05亿",
    "concepts": [
      "新型城镇化",
      "物业管理",
      "租售同权"
    ]
  },
  {
    "rank": 12,
    "ticker": "600877",
    "name": "电科芯片",
    "pct": "+9.98%",
    "netValue": "0.26亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.18亿",
    "concepts": [
      "卫星导航",
      "商业航天",
      "无人机"
    ]
  },
  {
    "rank": 19,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "+9.10%",
    "netValue": "0.12亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.03亿",
    "concepts": [
      "华为鲲鹏",
      "电子身份证",
      "数据安全"
    ]
  },
  {
    "rank": 20,
    "ticker": "003021",
    "name": "兆威机电",
    "pct": "+10.00%",
    "netValue": "2.69亿",
    "orgNet": "1.02亿",
    "hotMoneyNet": "—",
    "concepts": [
      "人形机器人",
      "减速器",
      "新型工业化"
    ]
  }
]
