// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-02 收盘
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
  "updatedAt": "2026-12-02 收盘",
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
    "value": "3,675.35",
    "change": "+22.13",
    "changePct": "+0.61%",
    "trend": [
      3577.62,
      3533.79,
      3538.95,
      3548.37,
      3476.47,
      3476.88,
      3606.49,
      3674.49,
      3653.22,
      3674.89
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "4,084.65",
    "change": "+2.38",
    "changePct": "+0.06%",
    "trend": [
      3984.84,
      3954.57,
      3958.29,
      3963.82,
      3898.24,
      3900.55,
      4063.06,
      4114.32,
      4082.27,
      4082.38
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,592.51",
    "change": "+96.15",
    "changePct": "+1.48%",
    "trend": [
      6251.96,
      6006.08,
      6128.99,
      6112.43,
      5890.41,
      5863.34,
      6313.63,
      6572.73,
      6496.36,
      6586.18
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,301.89",
    "change": "+106.45",
    "changePct": "+1.72%",
    "trend": [
      5938.9,
      5648.63,
      5812.32,
      5799.01,
      5541.55,
      5531.84,
      5982.91,
      6265.01,
      6195.44,
      6300.3
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,490.97",
    "change": "+21.88",
    "changePct": "+0.89%",
    "trend": [
      2293.342,
      2212.127,
      2280.204,
      2278.994,
      2183.584,
      2189.823,
      2443.964,
      2542.182,
      2469.092,
      2487.174
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,408.25",
    "change": "+36.57",
    "changePct": "+2.67%",
    "trend": [
      1270.78,
      1231.09,
      1227.89,
      1250.09,
      1186.14,
      1169.99,
      1346.25,
      1422,
      1371.68,
      1407.64
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "11,086.69",
    "change": "+85.23",
    "changePct": "+0.77%",
    "trend": [
      10583.204,
      10256.389,
      10454.37,
      10423.603,
      10086.355,
      10084.044,
      10814.019,
      11153.736,
      11001.459,
      11084.949
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.159",
    "changePct": "0.00%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.629",
    "changePct": "+1.39%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.566",
    "changePct": "+1.66%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.489",
    "changePct": "+2.62%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.508",
    "changePct": "+0.88%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.860",
    "changePct": "+2.75%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.454",
    "changePct": "+3.42%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.902",
    "changePct": "-0.44%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.444",
    "changePct": "-0.45%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.590",
    "changePct": "+0.19%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+3.62%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+4.18%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.22%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+2.67%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+1.94%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.15%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.62万亿",
    "state": "1.62万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "7438亿",
    "state": "占两市 46.0%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "8744亿",
    "state": "占两市 54.0%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "4357亿",
    "state": "占深市 49.8%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-02",
  "limitUpCount": 85,
  "limitBreakCount": 28,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "688801",
    "name": "燧原科技-U",
    "price": "472.69",
    "pct": "+20.00%",
    "limitUpTime": "14:25",
    "boards": "首板",
    "reason": "",
    "sealMoney": "6.1亿"
  },
  {
    "ticker": "601869",
    "name": "长飞光纤",
    "price": "282.81",
    "pct": "+10.00%",
    "limitUpTime": "13:12",
    "boards": "首板",
    "reason": "光纤+空芯光纤+供应偏紧+上证50调入",
    "sealMoney": "4.0亿"
  },
  {
    "ticker": "002916",
    "name": "深南电路",
    "price": "272.86",
    "pct": "+10.00%",
    "limitUpTime": "13:09",
    "boards": "首板",
    "reason": "AI算力PCB+封装基板+算力订单饱满",
    "sealMoney": "3.2亿"
  },
  {
    "ticker": "002281",
    "name": "光迅科技",
    "price": "115.87",
    "pct": "+10.00%",
    "limitUpTime": "09:43",
    "boards": "4连板",
    "reason": "光模块+CPO+知识产权许可",
    "sealMoney": "5.9亿"
  },
  {
    "ticker": "688020",
    "name": "方邦股份",
    "price": "85.34",
    "pct": "+19.99%",
    "limitUpTime": "13:29",
    "boards": "首板",
    "reason": "可剥铜+覆铜板上游+先进封装+电磁屏蔽膜",
    "sealMoney": "1.5亿"
  },
  {
    "ticker": "000988",
    "name": "华工科技",
    "price": "79.11",
    "pct": "+10.00%",
    "limitUpTime": "13:03",
    "boards": "首板",
    "reason": "光模块+CPO+算力装备",
    "sealMoney": "5.9亿"
  },
  {
    "ticker": "688386",
    "name": "泛亚微透",
    "price": "61.66",
    "pct": "+20.01%",
    "limitUpTime": "13:40",
    "boards": "首板",
    "reason": "人形机器人+电子皮肤+膜材料",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "002947",
    "name": "恒铭达",
    "price": "53.08",
    "pct": "+10.01%",
    "limitUpTime": "13:09",
    "boards": "首板",
    "reason": "算力+氮化镓+精密零组件+华为概念",
    "sealMoney": "1.4亿"
  },
  {
    "ticker": "003007",
    "name": "直真科技",
    "price": "37.00",
    "pct": "+9.99%",
    "limitUpTime": "09:25",
    "boards": "首板",
    "reason": "算力租赁+华为昇腾+算力调度",
    "sealMoney": "2.0亿"
  },
  {
    "ticker": "002436",
    "name": "兴森科技",
    "price": "33.58",
    "pct": "+9.99%",
    "limitUpTime": "09:43",
    "boards": "首板",
    "reason": "封装基板+mSAP基板+PCB+定增受理",
    "sealMoney": "4.2亿"
  },
  {
    "ticker": "600498",
    "name": "烽火通信",
    "price": "32.44",
    "pct": "+10.00%",
    "limitUpTime": "13:20",
    "boards": "首板",
    "reason": "算力供应链+华为昇腾+光通信",
    "sealMoney": "2.8亿"
  },
  {
    "ticker": "603595",
    "name": "东尼电子",
    "price": "31.46",
    "pct": "+10.00%",
    "limitUpTime": "10:49",
    "boards": "首板",
    "reason": "碳化硅衬底+半导体材料+消费电子",
    "sealMoney": "0.6亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "300369",
    "name": "绿盟科技",
    "price": "14.30",
    "pct": "+17.13%",
    "openTimes": 9,
    "turnover": "30亿"
  },
  {
    "ticker": "300053",
    "name": "航宇微",
    "price": "12.14",
    "pct": "+16.73%",
    "openTimes": 1,
    "turnover": "10亿"
  },
  {
    "ticker": "300102",
    "name": "乾照光电",
    "price": "15.99",
    "pct": "+14.05%",
    "openTimes": 1,
    "turnover": "16亿"
  },
  {
    "ticker": "603011",
    "name": "合锻智能",
    "price": "17.09",
    "pct": "+9.62%",
    "openTimes": 1,
    "turnover": "8亿"
  },
  {
    "ticker": "600094",
    "name": "大名城",
    "price": "5.04",
    "pct": "+9.09%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "600356",
    "name": "恒丰纸业",
    "price": "9.50",
    "pct": "+8.32%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "002212",
    "name": "天融信",
    "price": "6.24",
    "pct": "+7.96%",
    "openTimes": 2,
    "turnover": "11亿"
  },
  {
    "ticker": "603633",
    "name": "徕木股份",
    "price": "6.15",
    "pct": "+7.89%",
    "openTimes": 1,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-02"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 6,
    "names": [
      "中原环保",
      "北矿科技",
      "波导股份"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "黑芝麻"
    ]
  },
  {
    "label": "4板",
    "count": 2,
    "names": [
      "光迅科技",
      "天创股份"
    ]
  },
  {
    "label": "5板",
    "count": 2,
    "names": [
      "常山北明",
      "拓维信息"
    ]
  },
  {
    "label": "6板",
    "count": 1,
    "names": [
      "证通电子"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "8450263",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "7407593",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "5720689",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "5300920",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002579",
    "name": "中京电子",
    "heat": "3334348",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "3116886",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002197",
    "name": "证通电子",
    "heat": "3080840",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "300502",
    "name": "新易盛",
    "heat": "2779715",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "2715299",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000530",
    "name": "冰山冷热",
    "heat": "2581914",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "325702.1",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "300339",
    "name": "润和软件",
    "heat": "238065.9",
    "rankChange": 7
  },
  {
    "rank": 3,
    "ticker": "002197",
    "name": "证通电子",
    "heat": "123378.2",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "118575.6",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "688629",
    "name": "华丰科技",
    "heat": "104212.9",
    "rankChange": 4
  },
  {
    "rank": 6,
    "ticker": "300750",
    "name": "宁德时代",
    "heat": "101802.9",
    "rankChange": 6
  },
  {
    "rank": 7,
    "ticker": "000831",
    "name": "中国稀土",
    "heat": "101086.1",
    "rankChange": 1
  },
  {
    "rank": 8,
    "ticker": "600111",
    "name": "北方稀土",
    "heat": "86756.6",
    "rankChange": 1
  },
  {
    "rank": 9,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "86275.1",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "300541",
    "name": "先进数通",
    "heat": "83410.1",
    "rankChange": 85
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "-10.01%",
    "netValue": "-1.40亿",
    "orgNet": "-1.49亿",
    "hotMoneyNet": "0.12亿",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "+3.52%",
    "netValue": "4.24亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.77亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 4,
    "ticker": "000823",
    "name": "超声电子",
    "pct": "+9.98%",
    "netValue": "4.59亿",
    "orgNet": "1.71亿",
    "hotMoneyNet": "1.94亿",
    "concepts": [
      "共封装光学(CPO)",
      "PCB概念",
      "MiniLED"
    ]
  },
  {
    "rank": 5,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "-10.01%",
    "netValue": "0.49亿",
    "orgNet": "—",
    "hotMoneyNet": "0.11亿",
    "concepts": [
      "无人零售",
      "空气能热泵",
      "冰雪产业"
    ]
  },
  {
    "rank": 6,
    "ticker": "002261",
    "name": "拓维信息",
    "pct": "+10.01%",
    "netValue": "1.57亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.32亿",
    "concepts": [
      "华为昇腾",
      "华为欧拉",
      "华为海思概念股"
    ]
  },
  {
    "rank": 7,
    "ticker": "600186",
    "name": "莲花控股",
    "pct": "+6.24%",
    "netValue": "4.83亿",
    "orgNet": "1.81亿",
    "hotMoneyNet": "-1.55亿",
    "concepts": [
      "东数西算(算力)",
      "AI智能体",
      "算力租赁"
    ]
  },
  {
    "rank": 8,
    "ticker": "002579",
    "name": "中京电子",
    "pct": "-3.27%",
    "netValue": "-2.42亿",
    "orgNet": "0.01亿",
    "hotMoneyNet": "-4.33亿",
    "concepts": [
      "MiniLED",
      "PCB概念",
      "共封装光学(CPO)"
    ]
  },
  {
    "rank": 9,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-6.39%",
    "netValue": "-1.26亿",
    "orgNet": "-0.84亿",
    "hotMoneyNet": "0.14亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 12,
    "ticker": "002081",
    "name": "金螳螂",
    "pct": "+2.08%",
    "netValue": "-1.18亿",
    "orgNet": "0.15亿",
    "hotMoneyNet": "-0.67亿",
    "concepts": [
      "装配式建筑",
      "新型城镇化",
      "芯片概念"
    ]
  },
  {
    "rank": 15,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "+9.95%",
    "netValue": "0.39亿",
    "orgNet": "—",
    "hotMoneyNet": "0.09亿",
    "concepts": [
      "信创",
      "云计算",
      "算力租赁"
    ]
  }
]
