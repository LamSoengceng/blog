// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-11-30 收盘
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
  "updatedAt": "2026-11-30 收盘",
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
    "value": "3,674.49",
    "change": "+68.00",
    "changePct": "+1.89%",
    "trend": [
      3584.58,
      3587.83,
      3577.62,
      3533.79,
      3538.95,
      3548.37,
      3476.47,
      3476.88,
      3606.49,
      3674.49
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "4,114.32",
    "change": "+51.26",
    "changePct": "+1.26%",
    "trend": [
      3976.46,
      3983.77,
      3984.84,
      3954.57,
      3958.29,
      3963.82,
      3898.24,
      3900.55,
      4063.06,
      4114.32
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,572.73",
    "change": "+259.10",
    "changePct": "+4.10%",
    "trend": [
      6283.01,
      6282.22,
      6251.96,
      6006.08,
      6128.99,
      6112.43,
      5890.41,
      5863.34,
      6313.63,
      6572.73
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,265.01",
    "change": "+282.10",
    "changePct": "+4.72%",
    "trend": [
      6092.39,
      6052.82,
      5938.9,
      5648.63,
      5812.32,
      5799.01,
      5541.55,
      5531.84,
      5982.91,
      6265.01
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,542.18",
    "change": "+98.22",
    "changePct": "+4.02%",
    "trend": [
      2292.204,
      2311.621,
      2293.342,
      2212.127,
      2280.204,
      2278.994,
      2183.584,
      2189.823,
      2443.964,
      2542.182
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,422.00",
    "change": "+75.75",
    "changePct": "+5.63%",
    "trend": [
      1221.19,
      1247.99,
      1270.78,
      1231.09,
      1227.89,
      1250.09,
      1186.14,
      1169.99,
      1346.25,
      1422
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "11,153.74",
    "change": "+339.72",
    "changePct": "+3.14%",
    "trend": [
      10638.524,
      10659.412,
      10583.204,
      10256.389,
      10454.37,
      10423.603,
      10086.355,
      10084.044,
      10814.019,
      11153.736
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.183",
    "changePct": "+0.50%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.595",
    "changePct": "+2.98%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.548",
    "changePct": "+3.41%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.499",
    "changePct": "+3.59%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.557",
    "changePct": "+3.48%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.843",
    "changePct": "+10.05%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.457",
    "changePct": "+8.55%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.902",
    "changePct": "-1.20%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.458",
    "changePct": "+0.88%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.600",
    "changePct": "+1.85%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+7.56%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+5.65%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.72%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+0.91%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+4.59%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+0.08%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "2.32万亿",
    "state": "2.32万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "1.09万亿",
    "state": "占两市 47.1%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "1.23万亿",
    "state": "占两市 52.9%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "6556亿",
    "state": "占深市 53.3%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-11-30",
  "limitUpCount": 228,
  "limitBreakCount": 30,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "002371",
    "name": "北方华创",
    "price": "580.12",
    "pct": "+10.00%",
    "limitUpTime": "13:00",
    "boards": "2连板",
    "reason": "半导体设备+存储芯片+HBM设备+薄膜沉积",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "688627",
    "name": "精智达",
    "price": "249.79",
    "pct": "+20.00%",
    "limitUpTime": "14:03",
    "boards": "2连板",
    "reason": "存储测试设备+HBM测试+股份回购",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "002916",
    "name": "深南电路",
    "price": "247.41",
    "pct": "+10.00%",
    "limitUpTime": "13:00",
    "boards": "2连板",
    "reason": "AI算力PCB+封装基板+算力订单饱满",
    "sealMoney": "2.2亿"
  },
  {
    "ticker": "601869",
    "name": "长飞光纤",
    "price": "243.58",
    "pct": "+10.00%",
    "limitUpTime": "11:12",
    "boards": "2连板",
    "reason": "光通信+CPO+上证50调入",
    "sealMoney": "2.2亿"
  },
  {
    "ticker": "603986",
    "name": "兆易创新",
    "price": "239.07",
    "pct": "+10.00%",
    "limitUpTime": "13:01",
    "boards": "2连板",
    "reason": "存储芯片+人形机器人MCU+回购注销",
    "sealMoney": "4.4亿"
  },
  {
    "ticker": "603893",
    "name": "瑞芯微",
    "price": "232.89",
    "pct": "+10.00%",
    "limitUpTime": "11:05",
    "boards": "2连板",
    "reason": "端侧AI+机器人芯片+协处理器",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603061",
    "name": "金海通",
    "price": "209.74",
    "pct": "+10.00%",
    "limitUpTime": "09:25",
    "boards": "2连板",
    "reason": "半导体设备+测试分选机+回购完成",
    "sealMoney": "1.6亿"
  },
  {
    "ticker": "001309",
    "name": "德明利",
    "price": "190.77",
    "pct": "+10.00%",
    "limitUpTime": "11:29",
    "boards": "2连板",
    "reason": "企业级存储+存储芯片涨价+存储模组",
    "sealMoney": "1.7亿"
  },
  {
    "ticker": "688820",
    "name": "盛合晶微",
    "price": "145.58",
    "pct": "+20.00%",
    "limitUpTime": "14:47",
    "boards": "2连板",
    "reason": "先进封装+3DIC研发+半导体",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "603186",
    "name": "华正新材",
    "price": "137.78",
    "pct": "+10.00%",
    "limitUpTime": "09:31",
    "boards": "2连板",
    "reason": "高速覆铜板+AI服务器+CBF积层绝缘膜",
    "sealMoney": "2.2亿"
  },
  {
    "ticker": "688629",
    "name": "华丰科技",
    "price": "133.20",
    "pct": "+20.00%",
    "limitUpTime": "13:40",
    "boards": "2连板",
    "reason": "华为算力+算力连接+高速线模组",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "301550",
    "name": "斯菱智驱",
    "price": "130.20",
    "pct": "+20.00%",
    "limitUpTime": "14:42",
    "boards": "首板",
    "reason": "人形机器人+拟收购银球科技+汽车轴承",
    "sealMoney": "0.1亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688048",
    "name": "长光华芯",
    "price": "150.76",
    "pct": "+19.99%",
    "openTimes": 16,
    "turnover": "32亿"
  },
  {
    "ticker": "688630",
    "name": "芯碁微装",
    "price": "299.50",
    "pct": "+19.25%",
    "openTimes": 5,
    "turnover": "43亿"
  },
  {
    "ticker": "688165",
    "name": "埃夫特",
    "price": "17.05",
    "pct": "+18.49%",
    "openTimes": 3,
    "turnover": "7亿"
  },
  {
    "ticker": "300814",
    "name": "中富电路",
    "price": "103.50",
    "pct": "+15.76%",
    "openTimes": 1,
    "turnover": "9亿"
  },
  {
    "ticker": "300703",
    "name": "创源股份",
    "price": "19.53",
    "pct": "+13.22%",
    "openTimes": 1,
    "turnover": "10亿"
  },
  {
    "ticker": "301516",
    "name": "中远通",
    "price": "15.39",
    "pct": "+12.50%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "002144",
    "name": "宏达高科",
    "price": "12.09",
    "pct": "+10.01%",
    "openTimes": 3,
    "turnover": "6亿"
  },
  {
    "ticker": "002472",
    "name": "双环传动",
    "price": "42.14",
    "pct": "+10.00%",
    "openTimes": 7,
    "turnover": "21亿"
  }
]

export const ladderDate: string | null = "2026-11-30"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 132,
    "names": [
      "万通发展",
      "万里石",
      "三人行"
    ]
  },
  {
    "label": "3板",
    "count": 10,
    "names": [
      "三佳科技",
      "中嘉博创",
      "中电鑫龙"
    ]
  },
  {
    "label": "4板",
    "count": 1,
    "names": [
      "证通电子"
    ]
  },
  {
    "label": "5板",
    "count": 2,
    "names": [
      "全筑股份",
      "天圣制药"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "9616462",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "4207142",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "3979692",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3847100",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "300502",
    "name": "新易盛",
    "heat": "3650057",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002384",
    "name": "东山精密",
    "heat": "3299624",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000530",
    "name": "冰山冷热",
    "heat": "3257980",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "688836",
    "name": "宇树科技",
    "heat": "3181961",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "2748457",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002579",
    "name": "中京电子",
    "heat": "2584143",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "300663",
    "name": "科蓝软件",
    "heat": "15852.7",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "603030",
    "name": "全筑股份",
    "heat": "4626.2",
    "rankChange": 1
  },
  {
    "rank": 3,
    "ticker": "002771",
    "name": "真视通",
    "heat": "3063.9",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002081",
    "name": "金螳螂",
    "heat": "2491.0",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "1924.1",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "300115",
    "name": "长盈精密",
    "heat": "1593.2",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002872",
    "name": "天圣制药",
    "heat": "1496.0",
    "rankChange": 1
  },
  {
    "rank": 8,
    "ticker": "300607",
    "name": "拓斯达",
    "heat": "1230.4",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "000410",
    "name": "沈阳机床",
    "heat": "1219.5",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "600715",
    "name": "文投控股",
    "heat": "1044.7",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 2,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "+3.43%",
    "netValue": "-0.62亿",
    "orgNet": "—",
    "hotMoneyNet": "0.02亿",
    "concepts": [
      "空气能热泵",
      "冰雪产业",
      "无人零售"
    ]
  },
  {
    "rank": 4,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "+10.02%",
    "netValue": "3.19亿",
    "orgNet": "0.92亿",
    "hotMoneyNet": "0.86亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 5,
    "ticker": "600839",
    "name": "四川长虹",
    "pct": "+9.95%",
    "netValue": "0.43亿",
    "orgNet": "—",
    "hotMoneyNet": "0.94亿",
    "concepts": [
      "信创",
      "华为欧拉",
      "财税数字化"
    ]
  },
  {
    "rank": 6,
    "ticker": "002685",
    "name": "华东重机",
    "pct": "+7.13%",
    "netValue": "0.09亿",
    "orgNet": "—",
    "hotMoneyNet": "0.06亿",
    "concepts": [
      "航运概念",
      "信创",
      "DeepSeek概念"
    ]
  },
  {
    "rank": 9,
    "ticker": "002081",
    "name": "金螳螂",
    "pct": "+9.96%",
    "netValue": "2.78亿",
    "orgNet": "-0.07亿",
    "hotMoneyNet": "0.68亿",
    "concepts": [
      "装配式建筑",
      "新型城镇化",
      "芯片概念"
    ]
  },
  {
    "rank": 11,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+4.61%",
    "netValue": "1.41亿",
    "orgNet": "0.31亿",
    "hotMoneyNet": "-0.10亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 12,
    "ticker": "002148",
    "name": "北纬科技",
    "pct": "+3.38%",
    "netValue": "0.39亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.06亿",
    "concepts": [
      "手机游戏",
      "抖音概念(字节概念)",
      "网络游戏"
    ]
  },
  {
    "rank": 17,
    "ticker": "600715",
    "name": "文投控股",
    "pct": "+10.18%",
    "netValue": "1.47亿",
    "orgNet": "—",
    "hotMoneyNet": "0.25亿",
    "concepts": [
      "手机游戏",
      "网络游戏",
      "短剧游戏"
    ]
  },
  {
    "rank": 18,
    "ticker": "002261",
    "name": "拓维信息",
    "pct": "+10.02%",
    "netValue": "6.12亿",
    "orgNet": "1.97亿",
    "hotMoneyNet": "0.71亿",
    "concepts": [
      "华为昇腾",
      "华为欧拉",
      "华为海思概念股"
    ]
  },
  {
    "rank": 22,
    "ticker": "603960",
    "name": "克来机电",
    "pct": "+4.98%",
    "netValue": "0.04亿",
    "orgNet": "—",
    "hotMoneyNet": "0.05亿",
    "concepts": [
      "汽车热管理",
      "华为汽车",
      "新型工业化"
    ]
  }
]
