// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-23 收盘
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
  "updatedAt": "2026-12-23 收盘",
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
    "value": "3,578.63",
    "change": "-24.43",
    "changePct": "-0.68%",
    "trend": [
      3652.71,
      3629.1,
      3632.59,
      3627.56,
      3622.14,
      3616.04,
      3619.74,
      3624.26,
      3603.06,
      3578.63
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,929.45",
    "change": "-27.10",
    "changePct": "-0.68%",
    "trend": [
      4016.95,
      3989.75,
      3998.25,
      3991.33,
      3995.2,
      3992.54,
      3990.7,
      3987.46,
      3956.55,
      3929.45
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,376.70",
    "change": "-108.48",
    "changePct": "-1.67%",
    "trend": [
      6561.45,
      6486.88,
      6522.5,
      6556.75,
      6562.12,
      6536.21,
      6477.87,
      6571.8,
      6485.18,
      6376.7
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "5,994.34",
    "change": "-138.33",
    "changePct": "-2.26%",
    "trend": [
      6188.1,
      6135.91,
      6173.74,
      6195.61,
      6192.54,
      6203.24,
      6130.16,
      6259,
      6132.67,
      5994.34
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,227.33",
    "change": "-57.52",
    "changePct": "-2.52%",
    "trend": [
      2339.309,
      2316.958,
      2322.641,
      2329.159,
      2359.213,
      2366.471,
      2338.389,
      2365.32,
      2284.842,
      2227.326
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,246.21",
    "change": "-34.14",
    "changePct": "-2.67%",
    "trend": [
      1387.14,
      1347.97,
      1333.12,
      1343.8,
      1343.79,
      1340.12,
      1343.9,
      1329.98,
      1280.35,
      1246.21
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,437.29",
    "change": "-184.09",
    "changePct": "-1.73%",
    "trend": [
      10795.099,
      10684.357,
      10748.878,
      10771.869,
      10806.192,
      10813.228,
      10722.548,
      10833.034,
      10621.372,
      10437.285
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.003",
    "changePct": "-0.72%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.412",
    "changePct": "-1.72%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.441",
    "changePct": "-2.32%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.317",
    "changePct": "-2.66%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.243",
    "changePct": "-2.48%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.746",
    "changePct": "-2.74%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.376",
    "changePct": "-4.33%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.911",
    "changePct": "+1.33%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.449",
    "changePct": "+0.90%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.626",
    "changePct": "-0.37%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-3.54%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-3.08%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.09%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-1.86%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-2.80%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-1.06%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.31万亿",
    "state": "1.31万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5915亿",
    "state": "占两市 45.1%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7195亿",
    "state": "占两市 54.9%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3264亿",
    "state": "占深市 45.4%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-23",
  "limitUpCount": 35,
  "limitBreakCount": 18,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "003043",
    "name": "华亚智能",
    "price": "45.90",
    "pct": "+9.99%",
    "limitUpTime": "09:35",
    "boards": "首板",
    "reason": "半导体设备+精密金属结构件+增资扩产",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "002242",
    "name": "九阳股份",
    "price": "37.03",
    "pct": "+10.01%",
    "limitUpTime": "13:22",
    "boards": "首板",
    "reason": "小家电+机器人投资+“羊”字辈",
    "sealMoney": "2.0亿"
  },
  {
    "ticker": "603307",
    "name": "扬州金泉",
    "price": "34.43",
    "pct": "+10.00%",
    "limitUpTime": "09:48",
    "boards": "首板",
    "reason": "户外用品+体育产业+外销",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "301655",
    "name": "绿控传动",
    "price": "21.38",
    "pct": "+19.98%",
    "limitUpTime": "09:42",
    "boards": "首板",
    "reason": "新能源重卡电驱+拟投10亿扩产+次新股",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "001296",
    "name": "长江材料",
    "price": "19.01",
    "pct": "+10.01%",
    "limitUpTime": "09:43",
    "boards": "首板",
    "reason": "一致行动协议+3D打印砂+油气勘探+覆膜砂",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "002017",
    "name": "东信和平",
    "price": "18.98",
    "pct": "+10.03%",
    "limitUpTime": "09:46",
    "boards": "首板",
    "reason": "后量子密码+数字身份安全+央企",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "002856",
    "name": "*ST美芝",
    "price": "17.28",
    "pct": "+9.99%",
    "limitUpTime": "09:43",
    "boards": "首板",
    "reason": "捐赠到账+债务豁免+庭外重组",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "002889",
    "name": "东方嘉盛",
    "price": "16.41",
    "pct": "+9.99%",
    "limitUpTime": "09:57",
    "boards": "首板",
    "reason": "光刻机保税维修+半导体供应链+智慧仓",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "603221",
    "name": "爱丽家居",
    "price": "15.51",
    "pct": "+10.00%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "存储测试+拟收欧康诺+PVC地板",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603696",
    "name": "安记食品",
    "price": "15.14",
    "pct": "+10.03%",
    "limitUpTime": "10:32",
    "boards": "2连板",
    "reason": "复合调味品+沙县小吃+对台贸易",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "001278",
    "name": "一彬科技",
    "price": "14.85",
    "pct": "+10.00%",
    "limitUpTime": "13:00",
    "boards": "首板",
    "reason": "半导体掩模基板+汽车零部件+智能激光除草机",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "003039",
    "name": "顺控发展",
    "price": "13.77",
    "pct": "+9.98%",
    "limitUpTime": "14:30",
    "boards": "首板",
    "reason": "水务+固废处理+佛山国资",
    "sealMoney": "0.7亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "002338",
    "name": "奥普光电",
    "price": "49.09",
    "pct": "+9.80%",
    "openTimes": 26,
    "turnover": "14亿"
  },
  {
    "ticker": "301717",
    "name": "超纯应材",
    "price": "249.70",
    "pct": "+8.33%",
    "openTimes": 1,
    "turnover": "14亿"
  },
  {
    "ticker": "002490",
    "name": "山东墨龙",
    "price": "5.94",
    "pct": "+8.00%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "001317",
    "name": "三羊马",
    "price": "47.64",
    "pct": "+7.86%",
    "openTimes": 1,
    "turnover": "8亿"
  },
  {
    "ticker": "603650",
    "name": "彤程新材",
    "price": "49.51",
    "pct": "+7.30%",
    "openTimes": 9,
    "turnover": "18亿"
  },
  {
    "ticker": "603291",
    "name": "联合水务",
    "price": "7.50",
    "pct": "+6.99%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "603719",
    "name": "良品铺子",
    "price": "10.73",
    "pct": "+5.92%",
    "openTimes": 2,
    "turnover": "6亿"
  },
  {
    "ticker": "600843",
    "name": "上工申贝",
    "price": "6.77",
    "pct": "+4.96%",
    "openTimes": 4,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-23"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 4,
    "names": [
      "安记食品",
      "广东鸿图",
      "英洛华"
    ]
  },
  {
    "label": "5板",
    "count": 1,
    "names": [
      "粤宏远Ａ"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "7401061",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "6636211",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "6047374",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002467",
    "name": "二六三",
    "heat": "5837407",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "4548997",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002583",
    "name": "海能达",
    "heat": "4472559",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3946084",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "3500585",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "3220213",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002368",
    "name": "太极股份",
    "heat": "3090480",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002017",
    "name": "东信和平",
    "heat": "44965.6",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "41250.4",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002368",
    "name": "太极股份",
    "heat": "37198.3",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002104",
    "name": "恒宝股份",
    "heat": "34812.3",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "000795",
    "name": "英洛华",
    "heat": "28420.5",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "27605.0",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002584",
    "name": "西陇科学",
    "heat": "26099.7",
    "rankChange": 4
  },
  {
    "rank": 8,
    "ticker": "002197",
    "name": "证通电子",
    "heat": "25967.2",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "600467",
    "name": "好当家",
    "heat": "24231.8",
    "rankChange": 1
  },
  {
    "rank": 10,
    "ticker": "603221",
    "name": "爱丽家居",
    "heat": "23540.1",
    "rankChange": 9
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+10.02%",
    "netValue": "4.86亿",
    "orgNet": "0.72亿",
    "hotMoneyNet": "-0.12亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 2,
    "ticker": "002467",
    "name": "二六三",
    "pct": "-8.77%",
    "netValue": "0.37亿",
    "orgNet": "—",
    "hotMoneyNet": "0.41亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 4,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "-2.32%",
    "netValue": "-0.63亿",
    "orgNet": "0.40亿",
    "hotMoneyNet": "—",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 5,
    "ticker": "002583",
    "name": "海能达",
    "pct": "+5.81%",
    "netValue": "-0.10亿",
    "orgNet": "0.51亿",
    "hotMoneyNet": "0.12亿",
    "concepts": [
      "卫星导航",
      "中俄贸易概念",
      "华为汽车"
    ]
  },
  {
    "rank": 6,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "+10.01%",
    "netValue": "2.59亿",
    "orgNet": "—",
    "hotMoneyNet": "1.11亿",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 9,
    "ticker": "002017",
    "name": "东信和平",
    "pct": "+10.03%",
    "netValue": "1.89亿",
    "orgNet": "0.41亿",
    "hotMoneyNet": "-0.25亿",
    "concepts": [
      "移动支付",
      "数字货币",
      "电子身份证"
    ]
  },
  {
    "rank": 12,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "+9.95%",
    "netValue": "1.74亿",
    "orgNet": "0.10亿",
    "hotMoneyNet": "0.89亿",
    "concepts": [
      "云计算",
      "信创",
      "算力租赁"
    ]
  },
  {
    "rank": 14,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-3.78%",
    "netValue": "0.94亿",
    "orgNet": "—",
    "hotMoneyNet": "1.30亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 19,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "+2.08%",
    "netValue": "-0.03亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.43亿",
    "concepts": [
      "电子身份证",
      "数据安全",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 20,
    "ticker": "000795",
    "name": "英洛华",
    "pct": "+10.03%",
    "netValue": "-0.71亿",
    "orgNet": "0.04亿",
    "hotMoneyNet": "-0.56亿",
    "concepts": [
      "减速器",
      "养老概念",
      "医疗器械概念"
    ]
  }
]
