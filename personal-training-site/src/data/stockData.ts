// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-04 收盘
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
  "updatedAt": "2026-12-04 收盘",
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
    "value": "3,618.69",
    "change": "-45.33",
    "changePct": "-1.24%",
    "trend": [
      3538.95,
      3548.37,
      3476.47,
      3476.88,
      3606.49,
      3674.49,
      3653.22,
      3667.76,
      3664.02,
      3618.69
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "4,005.79",
    "change": "-54.14",
    "changePct": "-1.33%",
    "trend": [
      3958.29,
      3963.82,
      3898.24,
      3900.55,
      4063.06,
      4114.32,
      4082.27,
      4076.09,
      4059.93,
      4005.79
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,415.04",
    "change": "-179.27",
    "changePct": "-2.72%",
    "trend": [
      6128.99,
      6112.43,
      5890.41,
      5863.34,
      6313.63,
      6572.73,
      6496.36,
      6572.84,
      6594.31,
      6415.04
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,070.00",
    "change": "-245.79",
    "changePct": "-3.89%",
    "trend": [
      5812.32,
      5799.01,
      5541.55,
      5531.84,
      5982.91,
      6265.01,
      6195.44,
      6281.69,
      6315.79,
      6070
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,354.09",
    "change": "-110.42",
    "changePct": "-4.48%",
    "trend": [
      2280.204,
      2278.994,
      2183.584,
      2189.823,
      2443.964,
      2542.182,
      2469.092,
      2484.3,
      2464.506,
      2354.088
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,361.08",
    "change": "-22.12",
    "changePct": "-1.60%",
    "trend": [
      1227.89,
      1250.09,
      1186.14,
      1169.99,
      1346.25,
      1422,
      1371.68,
      1397.74,
      1383.2,
      1361.08
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,701.06",
    "change": "-334.14",
    "changePct": "-3.03%",
    "trend": [
      10454.37,
      10423.603,
      10086.355,
      10084.044,
      10814.019,
      11153.736,
      11001.459,
      11062.434,
      11035.204,
      10701.059
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.080",
    "changePct": "-1.19%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.445",
    "changePct": "-2.92%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.466",
    "changePct": "-4.05%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.442",
    "changePct": "-1.17%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.370",
    "changePct": "-4.40%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.821",
    "changePct": "-2.38%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.422",
    "changePct": "-6.22%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.910",
    "changePct": "+1.11%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.431",
    "changePct": "-2.05%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.575",
    "changePct": "-1.81%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-3.71%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-3.92%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-1.08%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+2.23%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-4.73%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-1.83%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "2.02万亿",
    "state": "2.02万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "9342亿",
    "state": "占两市 46.2%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "1.09万亿",
    "state": "占两市 53.8%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "5241亿",
    "state": "占深市 48.1%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-04",
  "limitUpCount": 39,
  "limitBreakCount": 27,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "688656",
    "name": "浩欧博",
    "price": "121.48",
    "pct": "+20.00%",
    "limitUpTime": "10:20",
    "boards": "首板",
    "reason": "过敏诊断+脱敏药增长+体外诊断",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "000628",
    "name": "高新发展",
    "price": "55.47",
    "pct": "+9.99%",
    "limitUpTime": "10:01",
    "boards": "首板",
    "reason": "曾筹划收购华鲲振宇+功率半导体+虚拟电厂+成都国资",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "688489",
    "name": "三未信安",
    "price": "49.61",
    "pct": "+20.00%",
    "limitUpTime": "09:38",
    "boards": "2连板",
    "reason": "抗量子密码+网络安全+人形机器人",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "002959",
    "name": "小熊电器",
    "price": "38.45",
    "pct": "+10.01%",
    "limitUpTime": "13:51",
    "boards": "首板",
    "reason": "小家电+跨境电商+股份回购",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "600895",
    "name": "张江高科",
    "price": "31.42",
    "pct": "+10.01%",
    "limitUpTime": "13:47",
    "boards": "首板",
    "reason": "光刻机+上海微电子+集成电路+上海国资",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "600410",
    "name": "华胜天成",
    "price": "27.50",
    "pct": "+10.00%",
    "limitUpTime": "09:42",
    "boards": "首板",
    "reason": "华为算力+算力服务+AI应用",
    "sealMoney": "2.8亿"
  },
  {
    "ticker": "001255",
    "name": "博菲电气",
    "price": "25.51",
    "pct": "+10.00%",
    "limitUpTime": "09:31",
    "boards": "2连板",
    "reason": "回购+绝缘材料+风电",
    "sealMoney": "1.2亿"
  },
  {
    "ticker": "688709",
    "name": "成都华微",
    "price": "25.24",
    "pct": "+20.02%",
    "limitUpTime": "09:44",
    "boards": "首板",
    "reason": "量子科技+特种集成电路+央企",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "688081",
    "name": "兴图新科",
    "price": "25.22",
    "pct": "+19.98%",
    "limitUpTime": "09:39",
    "boards": "首板",
    "reason": "量子科技+国防视频指挥+华为昇腾",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "600171",
    "name": "上海贝岭",
    "price": "21.63",
    "pct": "+10.02%",
    "limitUpTime": "09:37",
    "boards": "首板",
    "reason": "模拟芯片+光模块AFE+汽车电子",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "603232",
    "name": "格尔软件",
    "price": "19.37",
    "pct": "+9.99%",
    "limitUpTime": "09:25",
    "boards": "3连板",
    "reason": "抗量子密码+AI安全+商用密码",
    "sealMoney": "4.1亿"
  },
  {
    "ticker": "603919",
    "name": "金徽酒",
    "price": "17.20",
    "pct": "+9.97%",
    "limitUpTime": "10:15",
    "boards": "首板",
    "reason": "白酒+高端产品+省外增长",
    "sealMoney": "0.1亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "002642",
    "name": "荣联科技",
    "price": "13.77",
    "pct": "+9.29%",
    "openTimes": 15,
    "turnover": "41亿"
  },
  {
    "ticker": "002104",
    "name": "恒宝股份",
    "price": "10.23",
    "pct": "+8.03%",
    "openTimes": 4,
    "turnover": "15亿"
  },
  {
    "ticker": "688262",
    "name": "国芯科技",
    "price": "32.05",
    "pct": "+7.95%",
    "openTimes": 1,
    "turnover": "24亿"
  },
  {
    "ticker": "301225",
    "name": "恒勃股份",
    "price": "66.80",
    "pct": "+7.90%",
    "openTimes": 2,
    "turnover": "6亿"
  },
  {
    "ticker": "003029",
    "name": "吉大正元",
    "price": "21.88",
    "pct": "+6.78%",
    "openTimes": 1,
    "turnover": "11亿"
  },
  {
    "ticker": "002017",
    "name": "东信和平",
    "price": "13.89",
    "pct": "+6.76%",
    "openTimes": 4,
    "turnover": "12亿"
  },
  {
    "ticker": "003040",
    "name": "楚天龙",
    "price": "14.35",
    "pct": "+5.05%",
    "openTimes": 1,
    "turnover": "19亿"
  },
  {
    "ticker": "002069",
    "name": "獐子岛",
    "price": "3.90",
    "pct": "+4.28%",
    "openTimes": 1,
    "turnover": "5亿"
  }
]

export const ladderDate: string | null = "2026-12-04"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 7,
    "names": [
      "三未信安",
      "兰石重装",
      "博菲电气"
    ]
  },
  {
    "label": "3板",
    "count": 3,
    "names": [
      "华映科技",
      "大唐电信",
      "格尔软件"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "10867619",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "8368170",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "7749994",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "5028578",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "4811228",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "3870440",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "3298780",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "600722",
    "name": "金牛化工",
    "heat": "2809794",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "2794905",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002131",
    "name": "利欧股份",
    "heat": "2779398",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "51507.8",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "47076.2",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "31949.7",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "29744.4",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "20965.2",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "20168.6",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "603501",
    "name": "豪威集团",
    "heat": "18926.4",
    "rankChange": 12
  },
  {
    "rank": 8,
    "ticker": "600519",
    "name": "贵州茅台",
    "heat": "17291.1",
    "rankChange": 1
  },
  {
    "rank": 9,
    "ticker": "300366",
    "name": "创意信息",
    "heat": "16561.8",
    "rankChange": 1
  },
  {
    "rank": 10,
    "ticker": "688825",
    "name": "长鑫科技",
    "heat": "14503.3",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "+10.00%",
    "netValue": "2.59亿",
    "orgNet": "—",
    "hotMoneyNet": "0.10亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "+8.18%",
    "netValue": "5.33亿",
    "orgNet": "-0.15亿",
    "hotMoneyNet": "1.69亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 4,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+10.09%",
    "netValue": "2.75亿",
    "orgNet": "0.11亿",
    "hotMoneyNet": "0.37亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 5,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+9.29%",
    "netValue": "2.64亿",
    "orgNet": "0.41亿",
    "hotMoneyNet": "-0.20亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 7,
    "ticker": "600839",
    "name": "四川长虹",
    "pct": "+9.97%",
    "netValue": "0.44亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.55亿",
    "concepts": [
      "信创",
      "华为欧拉",
      "财税数字化"
    ]
  },
  {
    "rank": 9,
    "ticker": "600722",
    "name": "金牛化工",
    "pct": "-9.44%",
    "netValue": "-2.23亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.59亿",
    "concepts": [
      "国企改革",
      "京津冀一体化",
      "周期"
    ]
  },
  {
    "rank": 11,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "+4.01%",
    "netValue": "-0.20亿",
    "orgNet": "0.03亿",
    "hotMoneyNet": "-0.05亿",
    "concepts": [
      "云计算",
      "信创",
      "算力租赁"
    ]
  },
  {
    "rank": 12,
    "ticker": "000066",
    "name": "中国长城",
    "pct": "+10.02%",
    "netValue": "1.66亿",
    "orgNet": "-0.40亿",
    "hotMoneyNet": "1.15亿",
    "concepts": [
      "东数西算(算力)",
      "AI PC",
      "中国AI 50"
    ]
  },
  {
    "rank": 13,
    "ticker": "002131",
    "name": "利欧股份",
    "pct": "+4.32%",
    "netValue": "-1.30亿",
    "orgNet": "-0.68亿",
    "hotMoneyNet": "-0.01亿",
    "concepts": [
      "快手概念",
      "小红书概念",
      "AI视频"
    ]
  },
  {
    "rank": 14,
    "ticker": "003040",
    "name": "楚天龙",
    "pct": "+5.05%",
    "netValue": "-1.93亿",
    "orgNet": "-1.40亿",
    "hotMoneyNet": "0.10亿",
    "concepts": [
      "电子身份证",
      "数字货币",
      "移动支付"
    ]
  }
]
