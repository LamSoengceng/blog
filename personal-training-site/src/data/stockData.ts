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
    "value": "3,629.10",
    "change": "-23.61",
    "changePct": "-0.65%",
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
      3629.1
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,989.75",
    "change": "-27.20",
    "changePct": "-0.68%",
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
      3989.75
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,486.88",
    "change": "-74.57",
    "changePct": "-1.14%",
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
      6486.88
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,135.91",
    "change": "-52.19",
    "changePct": "-0.84%",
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
      6135.91
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,316.96",
    "change": "-22.35",
    "changePct": "-0.96%",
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
      2316.958
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,347.97",
    "change": "-39.17",
    "changePct": "-2.82%",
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
      1347.97
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,684.36",
    "change": "-110.74",
    "changePct": "-1.03%",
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
      10684.357
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.067",
    "changePct": "-0.64%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.533",
    "changePct": "-1.02%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.503",
    "changePct": "-0.60%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.427",
    "changePct": "-2.93%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.338",
    "changePct": "-0.72%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.807",
    "changePct": "-3.35%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.402",
    "changePct": "-1.71%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.902",
    "changePct": "+0.11%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.442",
    "changePct": "-0.45%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.511",
    "changePct": "-2.83%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-2.30%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-1.15%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.80%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-1.76%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-0.31%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.22%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.71万亿",
    "state": "1.71万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "8519亿",
    "state": "占两市 49.7%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "8623亿",
    "state": "占两市 50.3%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3919亿",
    "state": "占深市 45.5%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-11",
  "limitUpCount": 61,
  "limitBreakCount": 15,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "603991",
    "name": "领先股份",
    "price": "125.09",
    "pct": "+10.00%",
    "limitUpTime": "13:55",
    "boards": "首板",
    "reason": "半导体引线框架+限售解禁",
    "sealMoney": "1.3亿"
  },
  {
    "ticker": "688798",
    "name": "艾为电子",
    "price": "66.00",
    "pct": "+20.00%",
    "limitUpTime": "14:31",
    "boards": "首板",
    "reason": "AI眼镜+端侧AI芯片+拟收购钰泰半导体",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "002432",
    "name": "九安医疗",
    "price": "55.01",
    "pct": "+10.00%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "DeepSeek拟IPO+大模型投资+AI医疗",
    "sealMoney": "3.5亿"
  },
  {
    "ticker": "301287",
    "name": "康力源",
    "price": "44.15",
    "pct": "+20.01%",
    "limitUpTime": "10:16",
    "boards": "首板",
    "reason": "冰雪运动+健身器材+DeepSeek概念",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603091",
    "name": "众鑫股份",
    "price": "43.71",
    "pct": "+9.99%",
    "limitUpTime": "13:25",
    "boards": "首板",
    "reason": "大消费+纸浆模塑+印尼扩产",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "001221",
    "name": "悍高集团",
    "price": "42.86",
    "pct": "+10.01%",
    "limitUpTime": "14:54",
    "boards": "首板",
    "reason": "可转债上会+家居五金+存量翻新",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "605258",
    "name": "协和电子",
    "price": "39.37",
    "pct": "+10.00%",
    "limitUpTime": "13:48",
    "boards": "首板",
    "reason": "PCB+控制权拟变更+汽车电子",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "603370",
    "name": "华新精科",
    "price": "30.23",
    "pct": "+10.01%",
    "limitUpTime": "09:30",
    "boards": "3连板",
    "reason": "董事长提议回购+人形机器人+关节电机铁芯",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "603755",
    "name": "日辰股份",
    "price": "25.32",
    "pct": "+9.99%",
    "limitUpTime": "13:38",
    "boards": "首板",
    "reason": "大消费+复合调味品+烘焙食品",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "300766",
    "name": "每日互动",
    "price": "24.24",
    "pct": "+20.00%",
    "limitUpTime": "13:14",
    "boards": "首板",
    "reason": "DeepSeek拟IPO+数据要素+定增落地",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "605179",
    "name": "一鸣食品",
    "price": "23.71",
    "pct": "+10.02%",
    "limitUpTime": "09:31",
    "boards": "2连板",
    "reason": "大消费+乳业+再融资扩产",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "603112",
    "name": "华翔股份",
    "price": "21.79",
    "pct": "+9.99%",
    "limitUpTime": "11:14",
    "boards": "首板",
    "reason": "液冷+机器人零部件+压缩机零部件",
    "sealMoney": "0.9亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "603580",
    "name": "艾艾精工",
    "price": "63.00",
    "pct": "+8.15%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "600272",
    "name": "开开实业",
    "price": "12.47",
    "pct": "+6.22%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "001258",
    "name": "立新能源",
    "price": "8.43",
    "pct": "+5.51%",
    "openTimes": 1,
    "turnover": "8亿"
  },
  {
    "ticker": "600749",
    "name": "西藏旅游",
    "price": "13.62",
    "pct": "+5.50%",
    "openTimes": 2,
    "turnover": "6亿"
  },
  {
    "ticker": "001299",
    "name": "美能能源",
    "price": "8.44",
    "pct": "+5.11%",
    "openTimes": "—",
    "turnover": "1亿"
  },
  {
    "ticker": "003037",
    "name": "三和管桩",
    "price": "4.98",
    "pct": "+4.84%",
    "openTimes": 1,
    "turnover": "1亿"
  },
  {
    "ticker": "002769",
    "name": "普路通",
    "price": "5.45",
    "pct": "+4.81%",
    "openTimes": 1,
    "turnover": "1亿"
  },
  {
    "ticker": "603379",
    "name": "三美股份",
    "price": "47.30",
    "pct": "+4.79%",
    "openTimes": "—",
    "turnover": "7亿"
  }
]

export const ladderDate: string | null = "2026-12-11"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 11,
    "names": [
      "一鸣食品",
      "冰山冷热",
      "南宁百货"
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
    "heat": "9068310",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "7687185",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "5704607",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "4799814",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002685",
    "name": "华东重机",
    "heat": "4787859",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "4396325",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4349577",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3798153",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "3421303",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "3375534",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "688130",
    "name": "晶华微",
    "heat": "43359.3",
    "rankChange": 34
  },
  {
    "rank": 2,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "21877.5",
    "rankChange": 2
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "16701.6",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "15885.3",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "000521",
    "name": "长虹美菱",
    "heat": "15703.8",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "600126",
    "name": "杭钢股份",
    "heat": "12133.2",
    "rankChange": 1
  },
  {
    "rank": 7,
    "ticker": "300766",
    "name": "每日互动",
    "heat": "11553.6",
    "rankChange": 1
  },
  {
    "rank": 8,
    "ticker": "600396",
    "name": "华电辽能",
    "heat": "10769.0",
    "rankChange": 2
  },
  {
    "rank": 9,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "9324.5",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000818",
    "name": "航锦科技",
    "heat": "8980.5",
    "rankChange": 5
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-8.95%",
    "netValue": "2.49亿",
    "orgNet": "—",
    "hotMoneyNet": "5.89亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 4,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-9.94%",
    "netValue": "-2.01亿",
    "orgNet": "—",
    "hotMoneyNet": "0.29亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 5,
    "ticker": "002685",
    "name": "华东重机",
    "pct": "+4.28%",
    "netValue": "0.94亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.02亿",
    "concepts": [
      "航运概念",
      "信创",
      "DeepSeek概念"
    ]
  },
  {
    "rank": 6,
    "ticker": "600839",
    "name": "四川长虹",
    "pct": "-9.94%",
    "netValue": "-2.68亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.08亿",
    "concepts": [
      "信创",
      "财税数字化",
      "华为欧拉"
    ]
  },
  {
    "rank": 7,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "+9.98%",
    "netValue": "0.71亿",
    "orgNet": "0.13亿",
    "hotMoneyNet": "-0.35亿",
    "concepts": [
      "无人零售",
      "空气能热泵",
      "冰雪产业"
    ]
  },
  {
    "rank": 8,
    "ticker": "002261",
    "name": "拓维信息",
    "pct": "-10.00%",
    "netValue": "-2.08亿",
    "orgNet": "-1.42亿",
    "hotMoneyNet": "0.07亿",
    "concepts": [
      "华为昇腾",
      "华为欧拉",
      "华为海思概念股"
    ]
  },
  {
    "rank": 9,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "+9.99%",
    "netValue": "0.73亿",
    "orgNet": "0.23亿",
    "hotMoneyNet": "-0.14亿",
    "concepts": [
      "职业教育",
      "预制菜",
      "国企改革"
    ]
  },
  {
    "rank": 10,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+1.50%",
    "netValue": "-0.11亿",
    "orgNet": "0.72亿",
    "hotMoneyNet": "0.57亿",
    "concepts": [
      "区块链",
      "智慧政务",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 11,
    "ticker": "000521",
    "name": "长虹美菱",
    "pct": "+10.06%",
    "netValue": "1.19亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.17亿",
    "concepts": [
      "净水概念",
      "冷链物流",
      "高股息精选"
    ]
  },
  {
    "rank": 13,
    "ticker": "000525",
    "name": "红太阳",
    "pct": "+10.02%",
    "netValue": "1.98亿",
    "orgNet": "0.03亿",
    "hotMoneyNet": "-0.08亿",
    "concepts": [
      "草地贪夜蛾防治",
      "周期",
      "NMN概念"
    ]
  }
]
