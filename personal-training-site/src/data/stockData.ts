// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-30 收盘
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
  "updatedAt": "2026-12-30 收盘",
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
    "value": "3,583.57",
    "change": "+21.07",
    "changePct": "+0.59%",
    "trend": [
      3616.04,
      3619.74,
      3624.26,
      3603.06,
      3578.63,
      3583.72,
      3557.74,
      3553.67,
      3562.5,
      3583.57
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,950.52",
    "change": "+38.51",
    "changePct": "+0.98%",
    "trend": [
      3992.54,
      3990.7,
      3987.46,
      3956.55,
      3929.45,
      3929.5,
      3902.84,
      3899.96,
      3912.01,
      3950.52
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,311.39",
    "change": "-4.62",
    "changePct": "-0.07%",
    "trend": [
      6536.21,
      6477.87,
      6571.8,
      6485.18,
      6376.7,
      6411.65,
      6317.77,
      6311.96,
      6316.01,
      6311.39
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "5,879.39",
    "change": "-54.33",
    "changePct": "-0.92%",
    "trend": [
      6203.24,
      6130.16,
      6259,
      6132.67,
      5994.34,
      6064.37,
      5930.48,
      5897.71,
      5933.72,
      5879.39
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,195.34",
    "change": "-4.15",
    "changePct": "-0.19%",
    "trend": [
      2366.471,
      2338.389,
      2365.32,
      2284.842,
      2227.326,
      2238.043,
      2189.334,
      2194.403,
      2199.484,
      2195.336
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,217.91",
    "change": "+1.29",
    "changePct": "+0.11%",
    "trend": [
      1340.12,
      1343.9,
      1329.98,
      1280.35,
      1246.21,
      1263.06,
      1234.62,
      1212.07,
      1216.62,
      1217.91
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,324.18",
    "change": "+6.38",
    "changePct": "+0.06%",
    "trend": [
      10813.228,
      10722.548,
      10833.034,
      10621.372,
      10437.285,
      10478.057,
      10310.053,
      10274.878,
      10317.806,
      10324.182
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.032",
    "changePct": "+1.10%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.360",
    "changePct": "0.00%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.401",
    "changePct": "-0.83%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.290",
    "changePct": "+0.08%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.212",
    "changePct": "-0.14%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.725",
    "changePct": "0.00%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.368",
    "changePct": "-1.60%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.940",
    "changePct": "+1.73%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.439",
    "changePct": "0.00%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.641",
    "changePct": "-0.67%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-2.22%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-2.08%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.77%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+0.84%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-1.91%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.13%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.25万亿",
    "state": "1.25万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5710亿",
    "state": "占两市 45.7%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "6792亿",
    "state": "占两市 54.3%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "2909亿",
    "state": "占深市 42.8%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-30",
  "limitUpCount": 49,
  "limitBreakCount": 18,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "605318",
    "name": "法狮龙",
    "price": "94.20",
    "pct": "+10.00%",
    "limitUpTime": "13:00",
    "boards": "首板",
    "reason": "AI算力+词元服务+集成吊顶",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "001306",
    "name": "夏厦精密",
    "price": "71.28",
    "pct": "+10.00%",
    "limitUpTime": "11:08",
    "boards": "首板",
    "reason": "人形机器人+丝杠模组+小模数齿轮",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "603026",
    "name": "石大胜华",
    "price": "48.35",
    "pct": "+10.01%",
    "limitUpTime": "11:24",
    "boards": "首板",
    "reason": "电解液+碳酸酯溶剂+锂电供需修复",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "301292",
    "name": "海科新源",
    "price": "45.32",
    "pct": "+19.99%",
    "limitUpTime": "10:26",
    "boards": "首板",
    "reason": "固态电池+电解液溶剂+锂电材料",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "002812",
    "name": "恩捷股份",
    "price": "43.29",
    "pct": "+10.01%",
    "limitUpTime": "13:19",
    "boards": "首板",
    "reason": "锂电池隔膜+固态电池材料+隔膜盈利修复",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "300779",
    "name": "惠城环保",
    "price": "32.39",
    "pct": "+20.01%",
    "limitUpTime": "09:30",
    "boards": "2连板",
    "reason": "废塑料化学循环+电除尘试验+股份回购",
    "sealMoney": "2.5亿"
  },
  {
    "ticker": "605255",
    "name": "天普股份",
    "price": "29.81",
    "pct": "+10.00%",
    "limitUpTime": "14:51",
    "boards": "2连板",
    "reason": "超跌修复+澄清无人工智能业务+汽车胶管",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "003029",
    "name": "吉大正元",
    "price": "28.56",
    "pct": "+10.02%",
    "limitUpTime": "09:30",
    "boards": "2连板",
    "reason": "抗量子密码+商用密码+数据安全+产业基金分配",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "002912",
    "name": "中新赛克",
    "price": "28.44",
    "pct": "+10.02%",
    "limitUpTime": "09:25",
    "boards": "2连板",
    "reason": "AI安全+网络安全+深圳国资",
    "sealMoney": "3.0亿"
  },
  {
    "ticker": "002439",
    "name": "启明星辰",
    "price": "21.30",
    "pct": "+10.02%",
    "limitUpTime": "09:48",
    "boards": "2连板",
    "reason": "AI安全+网络安全+中国移动协同",
    "sealMoney": "1.2亿"
  },
  {
    "ticker": "000688",
    "name": "国城矿业",
    "price": "19.70",
    "pct": "+9.99%",
    "limitUpTime": "13:26",
    "boards": "首板",
    "reason": "收购国城锂业股权+钼矿扩能+碳酸锂",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "603103",
    "name": "横店影视",
    "price": "19.50",
    "pct": "+9.98%",
    "limitUpTime": "13:35",
    "boards": "首板",
    "reason": "AI短剧+IP全链路+影视院线",
    "sealMoney": "0.4亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "301053",
    "name": "远信工业",
    "price": "28.42",
    "pct": "+19.51%",
    "openTimes": 3,
    "turnover": "6亿"
  },
  {
    "ticker": "603162",
    "name": "海通发展",
    "price": "10.85",
    "pct": "+8.50%",
    "openTimes": 9,
    "turnover": "5亿"
  },
  {
    "ticker": "002842",
    "name": "翔鹭钨业",
    "price": "21.83",
    "pct": "+8.23%",
    "openTimes": 2,
    "turnover": "11亿"
  },
  {
    "ticker": "002734",
    "name": "利民股份",
    "price": "10.98",
    "pct": "+7.96%",
    "openTimes": 3,
    "turnover": "5亿"
  },
  {
    "ticker": "603577",
    "name": "汇金通",
    "price": "7.65",
    "pct": "+6.10%",
    "openTimes": 6,
    "turnover": "2亿"
  },
  {
    "ticker": "600512",
    "name": "腾达建设",
    "price": "1.41",
    "pct": "+6.01%",
    "openTimes": 1,
    "turnover": "1亿"
  },
  {
    "ticker": "600579",
    "name": "中化装备",
    "price": "7.60",
    "pct": "+5.26%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "002040",
    "name": "南京港",
    "price": "7.75",
    "pct": "+5.01%",
    "openTimes": 1,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-30"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 7,
    "names": [
      "中新赛克",
      "古汉医药",
      "吉大正元"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "天地源"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002212",
    "name": "天融信",
    "heat": "6635076",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "5584587",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4562637",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "4322044",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "3823220",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "3595875",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "3549455",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002467",
    "name": "二六三",
    "heat": "3245061",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "601360",
    "name": "三六零",
    "heat": "3118402",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000795",
    "name": "英洛华",
    "heat": "3038505",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "600519",
    "name": "贵州茅台",
    "heat": "55822.0",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "603906",
    "name": "龙蟠科技",
    "heat": "35365.6",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "600850",
    "name": "电科数字",
    "heat": "26768.0",
    "rankChange": 2
  },
  {
    "rank": 4,
    "ticker": "002474",
    "name": "榕基软件",
    "heat": "25931.7",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "600654",
    "name": "中安科",
    "heat": "25812.5",
    "rankChange": 1
  },
  {
    "rank": 6,
    "ticker": "600241",
    "name": "时代万恒",
    "heat": "20912.9",
    "rankChange": 6
  },
  {
    "rank": 7,
    "ticker": "603026",
    "name": "石大胜华",
    "heat": "20446.5",
    "rankChange": 3
  },
  {
    "rank": 8,
    "ticker": "002812",
    "name": "恩捷股份",
    "heat": "20168.1",
    "rankChange": 3
  },
  {
    "rank": 9,
    "ticker": "301292",
    "name": "海科新源",
    "heat": "18787.0",
    "rankChange": 2
  },
  {
    "rank": 10,
    "ticker": "002378",
    "name": "章源钨业",
    "heat": "18723.1",
    "rankChange": 5
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002212",
    "name": "天融信",
    "pct": "+1.76%",
    "netValue": "-2.36亿",
    "orgNet": "0.67亿",
    "hotMoneyNet": "-0.63亿",
    "concepts": [
      "华为鲲鹏",
      "EDR概念",
      "财税数字化"
    ]
  },
  {
    "rank": 2,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-10.01%",
    "netValue": "-2.75亿",
    "orgNet": "-1.22亿",
    "hotMoneyNet": "0.10亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 3,
    "ticker": "002439",
    "name": "启明星辰",
    "pct": "+10.02%",
    "netValue": "4.34亿",
    "orgNet": "-0.77亿",
    "hotMoneyNet": "1.85亿",
    "concepts": [
      "华为欧拉",
      "数据安全",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 5,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "+0.12%",
    "netValue": "-0.38亿",
    "orgNet": "0.53亿",
    "hotMoneyNet": "-0.76亿",
    "concepts": [
      "预制菜",
      "职业教育",
      "国企改革"
    ]
  },
  {
    "rank": 6,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "-10.00%",
    "netValue": "0.83亿",
    "orgNet": "0.60亿",
    "hotMoneyNet": "—",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 12,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "-3.47%",
    "netValue": "0.21亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.18亿",
    "concepts": [
      "电子身份证",
      "数据安全",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 13,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+1.14%",
    "netValue": "0.21亿",
    "orgNet": "-0.07亿",
    "hotMoneyNet": "0.32亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 19,
    "ticker": "002104",
    "name": "恒宝股份",
    "pct": "-8.53%",
    "netValue": "0.03亿",
    "orgNet": "0.64亿",
    "hotMoneyNet": "-0.03亿",
    "concepts": [
      "电子身份证",
      "移动支付",
      "数字货币"
    ]
  },
  {
    "rank": 25,
    "ticker": "002474",
    "name": "榕基软件",
    "pct": "+9.99%",
    "netValue": "1.66亿",
    "orgNet": "-0.15亿",
    "hotMoneyNet": "0.69亿",
    "concepts": [
      "华为鲲鹏",
      "云办公",
      "Web3.0"
    ]
  },
  {
    "rank": 26,
    "ticker": "003029",
    "name": "吉大正元",
    "pct": "+10.02%",
    "netValue": "2.61亿",
    "orgNet": "1.69亿",
    "hotMoneyNet": "0.38亿",
    "concepts": [
      "电子身份证",
      "数字水印",
      "华为鲲鹏"
    ]
  }
]
