// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-15 收盘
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
  "updatedAt": "2026-12-15 收盘",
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
    "value": "3,635.15",
    "change": "+2.56",
    "changePct": "+0.07%",
    "trend": [
      3667.76,
      3664.02,
      3618.69,
      3600.62,
      3639.59,
      3635.07,
      3652.71,
      3629.1,
      3632.59,
      3635.84
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,994.12",
    "change": "-4.13",
    "changePct": "-0.10%",
    "trend": [
      4076.09,
      4059.93,
      4005.79,
      3994.11,
      4013.84,
      3995.85,
      4016.95,
      3989.75,
      3998.25,
      3993.93
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,576.88",
    "change": "+54.38",
    "changePct": "+0.83%",
    "trend": [
      6572.84,
      6594.31,
      6415.04,
      6354.94,
      6523.39,
      6494.16,
      6561.45,
      6486.88,
      6522.5,
      6580.36
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,213.01",
    "change": "+39.27",
    "changePct": "+0.64%",
    "trend": [
      6281.69,
      6315.79,
      6070,
      5980.25,
      6175.06,
      6115.92,
      6188.1,
      6135.91,
      6173.74,
      6212.58
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,328.21",
    "change": "+5.56",
    "changePct": "+0.24%",
    "trend": [
      2484.3,
      2464.506,
      2354.088,
      2301.073,
      2335.843,
      2304.291,
      2339.309,
      2316.958,
      2322.641,
      2327.865
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,346.01",
    "change": "+12.89",
    "changePct": "+0.97%",
    "trend": [
      1397.74,
      1383.2,
      1361.08,
      1328.37,
      1366.16,
      1381,
      1387.14,
      1347.97,
      1333.12,
      1345.06
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,779.55",
    "change": "+30.67",
    "changePct": "+0.29%",
    "trend": [
      11062.434,
      11035.204,
      10701.059,
      10599.238,
      10768.175,
      10667.451,
      10795.099,
      10684.357,
      10748.878,
      10781.754
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.072",
    "changePct": "+0.05%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.626",
    "changePct": "+0.93%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.535",
    "changePct": "+0.76%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.422",
    "changePct": "+0.78%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.344",
    "changePct": "+0.17%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.808",
    "changePct": "+1.76%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.407",
    "changePct": "+0.25%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.894",
    "changePct": "-0.22%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.449",
    "changePct": "-0.88%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.542",
    "changePct": "0.00%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+1.92%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-0.81%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.35%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-2.37%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+0.11%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.01%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.10万亿",
    "state": "1.10万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5301亿",
    "state": "占两市 48.0%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "5747亿",
    "state": "占两市 52.0%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "2553亿",
    "state": "占深市 44.4%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-15",
  "limitUpCount": 40,
  "limitBreakCount": 27,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "003021",
    "name": "兆威机电",
    "price": "99.88",
    "pct": "+10.00%",
    "limitUpTime": "09:44",
    "boards": "首板",
    "reason": "灵巧手+人形机器人+微型传动",
    "sealMoney": "2.6亿"
  },
  {
    "ticker": "301502",
    "name": "华阳智能",
    "price": "62.92",
    "pct": "+20.01%",
    "limitUpTime": "13:06",
    "boards": "首板",
    "reason": "机器人关节模组+无框电机+微特电机",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "603119",
    "name": "浙江荣泰",
    "price": "61.86",
    "pct": "+9.99%",
    "limitUpTime": "09:42",
    "boards": "首板",
    "reason": "股份转让+人形机器人+精密结构件",
    "sealMoney": "2.0亿"
  },
  {
    "ticker": "301513",
    "name": "尚水智能",
    "price": "58.68",
    "pct": "+20.00%",
    "limitUpTime": "10:00",
    "boards": "首板",
    "reason": "固态电池设备+锂电智能装备+制浆龙头",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "605488",
    "name": "福莱新材",
    "price": "55.35",
    "pct": "+10.00%",
    "limitUpTime": "10:39",
    "boards": "首板",
    "reason": "人形机器人+柔性传感+数据采集手套+股权转让",
    "sealMoney": "2.8亿"
  },
  {
    "ticker": "603200",
    "name": "上海洗霸",
    "price": "46.16",
    "pct": "+10.01%",
    "limitUpTime": "10:05",
    "boards": "首板",
    "reason": "固态电池+数据中心液冷+水处理",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "601127",
    "name": "赛力斯",
    "price": "45.38",
    "pct": "+10.01%",
    "limitUpTime": "13:09",
    "boards": "首板",
    "reason": "物理AI品牌+问界+华为合作",
    "sealMoney": "8.8亿"
  },
  {
    "ticker": "603203",
    "name": "快克智能",
    "price": "41.42",
    "pct": "+10.01%",
    "limitUpTime": "10:08",
    "boards": "首板",
    "reason": "机器人+先进封装+光模块检测",
    "sealMoney": "1.4亿"
  },
  {
    "ticker": "001259",
    "name": "利仁科技",
    "price": "40.67",
    "pct": "+10.01%",
    "limitUpTime": "09:30",
    "boards": "2连板",
    "reason": "控股股东股份转让+厨房小家电+三季报增长",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "603370",
    "name": "华新精科",
    "price": "36.58",
    "pct": "+10.02%",
    "limitUpTime": "10:48",
    "boards": "5连板",
    "reason": "股份回购+人形机器人+关节电机铁芯",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "603400",
    "name": "华之杰",
    "price": "34.10",
    "pct": "+10.00%",
    "limitUpTime": "09:42",
    "boards": "首板",
    "reason": "机器人+芯片+液冷+并购重组",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "001212",
    "name": "中旗新材",
    "price": "29.71",
    "pct": "+10.00%",
    "limitUpTime": "10:12",
    "boards": "2连板",
    "reason": "半导体材料+高纯石英砂+先进封装",
    "sealMoney": "0.4亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "301667",
    "name": "纳百川",
    "price": "42.36",
    "pct": "+13.57%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "600641",
    "name": "先导基电",
    "price": "33.16",
    "pct": "+9.84%",
    "openTimes": 2,
    "turnover": "27亿"
  },
  {
    "ticker": "000407",
    "name": "胜利股份",
    "price": "4.09",
    "pct": "+8.18%",
    "openTimes": 3,
    "turnover": "3亿"
  },
  {
    "ticker": "605208",
    "name": "永茂泰",
    "price": "12.36",
    "pct": "+7.95%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "600658",
    "name": "电子城",
    "price": "4.09",
    "pct": "+7.92%",
    "openTimes": 2,
    "turnover": "4亿"
  },
  {
    "ticker": "002281",
    "name": "光迅科技",
    "price": "109.21",
    "pct": "+7.29%",
    "openTimes": 1,
    "turnover": "57亿"
  },
  {
    "ticker": "603809",
    "name": "豪能股份",
    "price": "9.74",
    "pct": "+7.15%",
    "openTimes": 1,
    "turnover": "8亿"
  },
  {
    "ticker": "600712",
    "name": "南宁百货",
    "price": "5.34",
    "pct": "+6.37%",
    "openTimes": 1,
    "turnover": "5亿"
  }
]

export const ladderDate: string | null = "2026-12-15"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 5,
    "names": [
      "中恒电气",
      "中旗新材",
      "利仁科技"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "大连热电"
    ]
  },
  {
    "label": "5板",
    "count": 1,
    "names": [
      "华新精科"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "8163796",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "6330594",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "5895561",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "4954532",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4905692",
    "rankChange": -1
  },
  {
    "rank": 6,
    "ticker": "002467",
    "name": "二六三",
    "heat": "3886111",
    "rankChange": 1
  },
  {
    "rank": 7,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "3828005",
    "rankChange": -1
  },
  {
    "rank": 8,
    "ticker": "000530",
    "name": "冰山冷热",
    "heat": "3474972",
    "rankChange": 2
  },
  {
    "rank": 9,
    "ticker": "002685",
    "name": "华东重机",
    "heat": "3405151",
    "rankChange": -1
  },
  {
    "rank": 10,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "3290730",
    "rankChange": -1
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002467",
    "name": "二六三",
    "heat": "126338.5",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "000559",
    "name": "万向钱潮",
    "heat": "61613.1",
    "rankChange": 2
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "61537.2",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600171",
    "name": "上海贝岭",
    "heat": "59641.4",
    "rankChange": 7
  },
  {
    "rank": 5,
    "ticker": "605488",
    "name": "福莱新材",
    "heat": "49153.4",
    "rankChange": 1
  },
  {
    "rank": 6,
    "ticker": "002031",
    "name": "巨轮智能",
    "heat": "47050.8",
    "rankChange": 11
  },
  {
    "rank": 7,
    "ticker": "002077",
    "name": "大港股份",
    "heat": "40988.5",
    "rankChange": 12
  },
  {
    "rank": 8,
    "ticker": "300278",
    "name": "华昌达",
    "heat": "40448.0",
    "rankChange": 30
  },
  {
    "rank": 9,
    "ticker": "603370",
    "name": "华新精科",
    "heat": "37051.0",
    "rankChange": 2
  },
  {
    "rank": 10,
    "ticker": "002364",
    "name": "中恒电气",
    "heat": "36954.1",
    "rankChange": 3
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 2,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+10.03%",
    "netValue": "1.28亿",
    "orgNet": "0.94亿",
    "hotMoneyNet": "-0.18亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 4,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-7.34%",
    "netValue": "-0.19亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.15亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 5,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "+9.96%",
    "netValue": "1.06亿",
    "orgNet": "0.24亿",
    "hotMoneyNet": "0.21亿",
    "concepts": [
      "职业教育",
      "预制菜",
      "国企改革"
    ]
  },
  {
    "rank": 6,
    "ticker": "002685",
    "name": "华东重机",
    "pct": "+5.54%",
    "netValue": "0.49亿",
    "orgNet": "—",
    "hotMoneyNet": "0.12亿",
    "concepts": [
      "航运概念",
      "信创",
      "DeepSeek概念"
    ]
  },
  {
    "rank": 7,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+10.08%",
    "netValue": "1.25亿",
    "orgNet": "0.17亿",
    "hotMoneyNet": "-0.55亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 8,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "+6.59%",
    "netValue": "-0.65亿",
    "orgNet": "1.59亿",
    "hotMoneyNet": "0.06亿",
    "concepts": [
      "无人零售",
      "空气能热泵",
      "冰雪产业"
    ]
  },
  {
    "rank": 10,
    "ticker": "600396",
    "name": "华电辽能",
    "pct": "+9.99%",
    "netValue": "-0.44亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.32亿",
    "concepts": [
      "振兴东北",
      "风电",
      "碳交易"
    ]
  },
  {
    "rank": 11,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "-2.81%",
    "netValue": "0.50亿",
    "orgNet": "-0.50亿",
    "hotMoneyNet": "0.00亿",
    "concepts": [
      "区块链",
      "智慧政务",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 12,
    "ticker": "000555",
    "name": "神州信息",
    "pct": "+3.31%",
    "netValue": "2.99亿",
    "orgNet": "-0.45亿",
    "hotMoneyNet": "0.41亿",
    "concepts": [
      "数字货币",
      "财税数字化",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 17,
    "ticker": "002432",
    "name": "九安医疗",
    "pct": "+10.00%",
    "netValue": "2.08亿",
    "orgNet": "-1.49亿",
    "hotMoneyNet": "-0.02亿",
    "concepts": [
      "智能穿戴",
      "小米概念",
      "血氧仪"
    ]
  }
]
