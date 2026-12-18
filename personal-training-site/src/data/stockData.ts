// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-18 收盘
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
  "updatedAt": "2026-12-18 收盘",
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
    "value": "3,619.74",
    "change": "+3.70",
    "changePct": "+0.10%",
    "trend": [
      3600.62,
      3639.59,
      3635.07,
      3652.71,
      3629.1,
      3632.59,
      3627.56,
      3622.14,
      3616.04,
      3619.74
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,990.70",
    "change": "-1.84",
    "changePct": "-0.05%",
    "trend": [
      3994.11,
      4013.84,
      3995.85,
      4016.95,
      3989.75,
      3998.25,
      3991.33,
      3995.2,
      3992.54,
      3990.7
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,477.87",
    "change": "-58.34",
    "changePct": "-0.89%",
    "trend": [
      6354.94,
      6523.39,
      6494.16,
      6561.45,
      6486.88,
      6522.5,
      6556.75,
      6562.12,
      6536.21,
      6477.87
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,130.16",
    "change": "-73.08",
    "changePct": "-1.18%",
    "trend": [
      5980.25,
      6175.06,
      6115.92,
      6188.1,
      6135.91,
      6173.74,
      6195.61,
      6192.54,
      6203.24,
      6130.16
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,338.39",
    "change": "-28.08",
    "changePct": "-1.19%",
    "trend": [
      2301.073,
      2335.843,
      2304.291,
      2339.309,
      2316.958,
      2322.641,
      2329.159,
      2359.213,
      2366.471,
      2338.389
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,343.90",
    "change": "+3.78",
    "changePct": "+0.28%",
    "trend": [
      1328.37,
      1366.16,
      1381,
      1387.14,
      1347.97,
      1333.12,
      1343.8,
      1343.79,
      1340.12,
      1343.9
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,722.55",
    "change": "-90.68",
    "changePct": "-0.84%",
    "trend": [
      10599.238,
      10768.175,
      10667.451,
      10795.099,
      10684.357,
      10748.878,
      10771.869,
      10806.192,
      10813.228,
      10722.548
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.078",
    "changePct": "+0.22%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.517",
    "changePct": "-1.03%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.500",
    "changePct": "-1.22%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.416",
    "changePct": "0.00%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.352",
    "changePct": "-1.30%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.804",
    "changePct": "-0.37%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.419",
    "changePct": "-2.10%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.894",
    "changePct": "+0.56%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.442",
    "changePct": "-0.90%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.582",
    "changePct": "+0.96%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-0.94%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-1.25%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.30%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-0.06%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-0.74%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.61%",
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
    "value": "6204亿",
    "state": "占两市 46.1%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7262亿",
    "state": "占两市 53.9%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3360亿",
    "state": "占深市 46.3%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-18",
  "limitUpCount": 57,
  "limitBreakCount": 17,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "603163",
    "name": "圣晖集成",
    "price": "64.79",
    "pct": "+10.00%",
    "limitUpTime": "09:40",
    "boards": "首板",
    "reason": "洁净室+半导体订单+可转债上市",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "001317",
    "name": "三羊马",
    "price": "44.96",
    "pct": "+10.01%",
    "limitUpTime": "10:24",
    "boards": "2连板",
    "reason": "汽车物流+“羊”字辈+三季报扭亏",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "603307",
    "name": "扬州金泉",
    "price": "28.83",
    "pct": "+10.00%",
    "limitUpTime": "09:59",
    "boards": "首板",
    "reason": "户外用品+体育产业+外销",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "002119",
    "name": "康强电子",
    "price": "21.92",
    "pct": "+9.98%",
    "limitUpTime": "10:13",
    "boards": "首板",
    "reason": "存储芯片+引线框架满产+半导体封装材料",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "603690",
    "name": "至纯科技",
    "price": "21.25",
    "pct": "+9.99%",
    "limitUpTime": "13:52",
    "boards": "首板",
    "reason": "半导体设备+湿法清洗+在手订单",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "300518",
    "name": "新迅达",
    "price": "18.79",
    "pct": "+19.99%",
    "limitUpTime": "14:05",
    "boards": "首板",
    "reason": "半导体激光器芯片+电商直销+回购",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "002017",
    "name": "东信和平",
    "price": "18.46",
    "pct": "+10.01%",
    "limitUpTime": "10:45",
    "boards": "首板",
    "reason": "后量子密码+数字身份安全+央企",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603109",
    "name": "神驰机电",
    "price": "17.92",
    "pct": "+10.01%",
    "limitUpTime": "09:47",
    "boards": "首板",
    "reason": "机器人合作+小型发电机+储能",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "000888",
    "name": "峨眉山Ａ",
    "price": "14.96",
    "pct": "+10.00%",
    "limitUpTime": "09:32",
    "boards": "首板",
    "reason": "综艺+冰雪旅游+乐山机场通航+文旅产业",
    "sealMoney": "2.4亿"
  },
  {
    "ticker": "603316",
    "name": "诚邦股份",
    "price": "14.41",
    "pct": "+10.00%",
    "limitUpTime": "13:45",
    "boards": "首板",
    "reason": "半导体存储+高端存储布局+出售环保资产",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "002368",
    "name": "太极股份",
    "price": "14.32",
    "pct": "+9.98%",
    "limitUpTime": "10:50",
    "boards": "2连板",
    "reason": "算力网+数据安全+国资云+数据要素",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "002258",
    "name": "利尔化学",
    "price": "13.52",
    "pct": "+10.01%",
    "limitUpTime": "10:24",
    "boards": "首板",
    "reason": "控股权变更+精草铵膦+草铵膦",
    "sealMoney": "0.0亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "300730",
    "name": "科创信息",
    "price": "10.54",
    "pct": "+13.21%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "300050",
    "name": "世纪鼎利",
    "price": "6.03",
    "pct": "+10.64%",
    "openTimes": 3,
    "turnover": "8亿"
  },
  {
    "ticker": "688210",
    "name": "统联精密",
    "price": "27.95",
    "pct": "+7.13%",
    "openTimes": 2,
    "turnover": "8亿"
  },
  {
    "ticker": "002256",
    "name": "兆新股份",
    "price": "2.44",
    "pct": "+7.02%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "603169",
    "name": "兰石重装",
    "price": "6.57",
    "pct": "+7.00%",
    "openTimes": 3,
    "turnover": "11亿"
  },
  {
    "ticker": "600376",
    "name": "首开股份",
    "price": "3.72",
    "pct": "+6.59%",
    "openTimes": 7,
    "turnover": "19亿"
  },
  {
    "ticker": "002369",
    "name": "卓翼科技",
    "price": "5.40",
    "pct": "+6.09%",
    "openTimes": 3,
    "turnover": "4亿"
  },
  {
    "ticker": "600785",
    "name": "新华百货",
    "price": "11.58",
    "pct": "+5.66%",
    "openTimes": 1,
    "turnover": "7亿"
  }
]

export const ladderDate: string | null = "2026-12-18"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 8,
    "names": [
      "三星新材",
      "三羊马",
      "中广核技"
    ]
  },
  {
    "label": "3板",
    "count": 2,
    "names": [
      "国光电器",
      "汇源通信"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "6528944",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002467",
    "name": "二六三",
    "heat": "5970134",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "5649450",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4739419",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "4736813",
    "rankChange": -1
  },
  {
    "rank": 6,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "4321044",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "600376",
    "name": "首开股份",
    "heat": "3421606",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "3228836",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "3018694",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "2949663",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "605255",
    "name": "天普股份",
    "heat": "38795.8",
    "rankChange": 47
  },
  {
    "rank": 2,
    "ticker": "002119",
    "name": "康强电子",
    "heat": "25765.0",
    "rankChange": 1
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "25163.0",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002031",
    "name": "巨轮智能",
    "heat": "24284.9",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "23400.0",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "23357.8",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "600396",
    "name": "华电辽能",
    "heat": "23095.8",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "000572",
    "name": "海马汽车",
    "heat": "21654.7",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "20963.5",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002617",
    "name": "露笑科技",
    "heat": "20408.4",
    "rankChange": 2
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+10.04%",
    "netValue": "0.35亿",
    "orgNet": "0.64亿",
    "hotMoneyNet": "—",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "-9.76%",
    "netValue": "-3.23亿",
    "orgNet": "—",
    "hotMoneyNet": "0.82亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-3.15%",
    "netValue": "0.17亿",
    "orgNet": "—",
    "hotMoneyNet": "0.01亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 4,
    "ticker": "002268",
    "name": "电科网安",
    "pct": "+10.02%",
    "netValue": "-0.90亿",
    "orgNet": "-1.97亿",
    "hotMoneyNet": "-0.42亿",
    "concepts": [
      "数字货币",
      "财税数字化",
      "跨境支付(CIPS)"
    ]
  },
  {
    "rank": 6,
    "ticker": "600376",
    "name": "首开股份",
    "pct": "+10.09%",
    "netValue": "0.06亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.17亿",
    "concepts": [
      "新型城镇化",
      "物业管理",
      "租售同权"
    ]
  },
  {
    "rank": 7,
    "ticker": "002685",
    "name": "华东重机",
    "pct": "-9.96%",
    "netValue": "-1.10亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.21亿",
    "concepts": [
      "航运概念",
      "信创",
      "DeepSeek概念"
    ]
  },
  {
    "rank": 10,
    "ticker": "600877",
    "name": "电科芯片",
    "pct": "+10.04%",
    "netValue": "0.90亿",
    "orgNet": "—",
    "hotMoneyNet": "0.90亿",
    "concepts": [
      "卫星导航",
      "商业航天",
      "无人机"
    ]
  },
  {
    "rank": 11,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "+5.69%",
    "netValue": "-0.34亿",
    "orgNet": "-0.12亿",
    "hotMoneyNet": "-0.18亿",
    "concepts": [
      "职业教育",
      "预制菜",
      "国企改革"
    ]
  },
  {
    "rank": 12,
    "ticker": "600797",
    "name": "浙大网新",
    "pct": "-10.04%",
    "netValue": "-2.28亿",
    "orgNet": "—",
    "hotMoneyNet": "-3.41亿",
    "concepts": [
      "云计算",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 13,
    "ticker": "000678",
    "name": "襄阳轴承",
    "pct": "+10.01%",
    "netValue": "3.09亿",
    "orgNet": "-0.10亿",
    "hotMoneyNet": "0.74亿",
    "concepts": [
      "股权转让(并购重组)",
      "减速器",
      "农机"
    ]
  }
]
