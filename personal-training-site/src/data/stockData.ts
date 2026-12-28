// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-28 收盘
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
  "updatedAt": "2026-12-28 收盘",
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
    "value": "3,553.67",
    "change": "-4.07",
    "changePct": "-0.11%",
    "trend": [
      3627.56,
      3622.14,
      3616.04,
      3619.74,
      3624.26,
      3603.06,
      3578.63,
      3583.72,
      3557.74,
      3553.67
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,899.96",
    "change": "-2.88",
    "changePct": "-0.07%",
    "trend": [
      3991.33,
      3995.2,
      3992.54,
      3990.7,
      3987.46,
      3956.55,
      3929.45,
      3929.5,
      3902.84,
      3899.96
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,311.96",
    "change": "-5.81",
    "changePct": "-0.09%",
    "trend": [
      6556.75,
      6562.12,
      6536.21,
      6477.87,
      6571.8,
      6485.18,
      6376.7,
      6411.65,
      6317.77,
      6311.96
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "5,897.71",
    "change": "-32.77",
    "changePct": "-0.55%",
    "trend": [
      6195.61,
      6192.54,
      6203.24,
      6130.16,
      6259,
      6132.67,
      5994.34,
      6064.37,
      5930.48,
      5897.71
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,194.40",
    "change": "+5.07",
    "changePct": "+0.23%",
    "trend": [
      2329.159,
      2359.213,
      2366.471,
      2338.389,
      2365.32,
      2284.842,
      2227.326,
      2238.043,
      2189.334,
      2194.403
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,212.07",
    "change": "-22.55",
    "changePct": "-1.83%",
    "trend": [
      1343.8,
      1343.79,
      1340.12,
      1343.9,
      1329.98,
      1280.35,
      1246.21,
      1263.06,
      1234.62,
      1212.07
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,274.88",
    "change": "-35.18",
    "changePct": "-0.34%",
    "trend": [
      10771.869,
      10806.192,
      10813.228,
      10722.548,
      10833.034,
      10621.372,
      10437.285,
      10478.057,
      10310.053,
      10274.878
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "3.971",
    "changePct": "-0.18%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.355",
    "changePct": "-0.16%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.403",
    "changePct": "-0.78%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.282",
    "changePct": "-2.06%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.214",
    "changePct": "+0.36%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.718",
    "changePct": "-1.37%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.368",
    "changePct": "+1.66%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.917",
    "changePct": "+0.22%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.437",
    "changePct": "-2.89%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.641",
    "changePct": "-2.09%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-0.96%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-0.76%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.26%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-0.76%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-0.03%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.04%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.13万亿",
    "state": "1.13万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5205亿",
    "state": "占两市 45.9%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "6141亿",
    "state": "占两市 54.1%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "2780亿",
    "state": "占深市 45.3%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-28",
  "limitUpCount": 53,
  "limitBreakCount": 16,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "688635",
    "name": "长进光子",
    "price": "157.27",
    "pct": "+20.00%",
    "limitUpTime": "10:31",
    "boards": "首板",
    "reason": "特种光纤+光纤概念+商业航天",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "603256",
    "name": "宏和科技",
    "price": "65.56",
    "pct": "+10.00%",
    "limitUpTime": "10:18",
    "boards": "首板",
    "reason": "电子布+PCB概念+股份回购",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603026",
    "name": "石大胜华",
    "price": "44.98",
    "pct": "+10.00%",
    "limitUpTime": "09:34",
    "boards": "首板",
    "reason": "电解液+碳酸酯溶剂+锂电供需修复",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603261",
    "name": "立航科技",
    "price": "43.34",
    "pct": "+10.00%",
    "limitUpTime": "10:14",
    "boards": "首板",
    "reason": "航空装备+军工+可控核聚变+股权转让",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603115",
    "name": "海星股份",
    "price": "36.52",
    "pct": "+10.00%",
    "limitUpTime": "10:21",
    "boards": "首板",
    "reason": "电极箔+AI算力+新疆基地达产",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603595",
    "name": "东尼电子",
    "price": "31.55",
    "pct": "+10.01%",
    "limitUpTime": "09:32",
    "boards": "首板",
    "reason": "碳化硅衬底+12英寸送样+消费电子",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "301190",
    "name": "善水科技",
    "price": "30.68",
    "pct": "+19.98%",
    "limitUpTime": "14:48",
    "boards": "首板",
    "reason": "染料中间体+回购注销+农药医药中间体",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "002785",
    "name": "万里石",
    "price": "30.10",
    "pct": "+10.01%",
    "limitUpTime": "13:09",
    "boards": "首板",
    "reason": "铀资源+盐湖提锂+石材",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "002487",
    "name": "大金重工",
    "price": "26.03",
    "pct": "+10.02%",
    "limitUpTime": "13:16",
    "boards": "首板",
    "reason": "海上风电+海外海工交付+一体化交付",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "003036",
    "name": "泰坦股份",
    "price": "25.21",
    "pct": "+9.99%",
    "limitUpTime": "10:09",
    "boards": "首板",
    "reason": "电子布织机+纺织机械+机器人+固态电池",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "605566",
    "name": "福莱蒽特",
    "price": "24.21",
    "pct": "+10.00%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "柔性触觉传感器+机器人皮肤+分散染料",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "001332",
    "name": "锡装股份",
    "price": "22.22",
    "pct": "+10.00%",
    "limitUpTime": "10:00",
    "boards": "首板",
    "reason": "可控核聚变+核电+拟收购上海板换+板式热交换器",
    "sealMoney": "0.3亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "301560",
    "name": "众捷股份",
    "price": "30.80",
    "pct": "+19.98%",
    "openTimes": 2,
    "turnover": "3亿"
  },
  {
    "ticker": "688257",
    "name": "新锐股份",
    "price": "31.82",
    "pct": "+15.58%",
    "openTimes": 2,
    "turnover": "16亿"
  },
  {
    "ticker": "688152",
    "name": "麒麟信安",
    "price": "37.48",
    "pct": "+13.64%",
    "openTimes": 1,
    "turnover": "5亿"
  },
  {
    "ticker": "603813",
    "name": "原尚股份",
    "price": "21.77",
    "pct": "+8.31%",
    "openTimes": 1,
    "turnover": "1亿"
  },
  {
    "ticker": "601869",
    "name": "长飞光纤",
    "price": "224.75",
    "pct": "+7.59%",
    "openTimes": 1,
    "turnover": "24亿"
  },
  {
    "ticker": "603690",
    "name": "至纯科技",
    "price": "18.90",
    "pct": "+6.96%",
    "openTimes": 2,
    "turnover": "10亿"
  },
  {
    "ticker": "603906",
    "name": "龙蟠科技",
    "price": "15.94",
    "pct": "+6.91%",
    "openTimes": 3,
    "turnover": "24亿"
  },
  {
    "ticker": "000913",
    "name": "钱江摩托",
    "price": "11.47",
    "pct": "+6.20%",
    "openTimes": 1,
    "turnover": "2亿"
  }
]

export const ladderDate: string | null = "2026-12-28"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 5,
    "names": [
      "华宏科技",
      "安妮股份",
      "梅雁吉祥"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "天融信"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "5336422",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "4806387",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "4723143",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002212",
    "name": "天融信",
    "heat": "4308500",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "4114601",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002104",
    "name": "恒宝股份",
    "heat": "3974687",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "3800079",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002467",
    "name": "二六三",
    "heat": "3643495",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002045",
    "name": "国光电器",
    "heat": "3514002",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "3502260",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000555",
    "name": "神州信息",
    "heat": "9919.5",
    "rankChange": 1
  },
  {
    "rank": 2,
    "ticker": "000837",
    "name": "秦川机床",
    "heat": "9339.3",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002235",
    "name": "安妮股份",
    "heat": "6963.2",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "603169",
    "name": "兰石重装",
    "heat": "5137.2",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "002520",
    "name": "日发精机",
    "heat": "5116.7",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002491",
    "name": "通鼎互联",
    "heat": "4899.5",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "600105",
    "name": "永鼎股份",
    "heat": "4899.2",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002255",
    "name": "海陆重工",
    "heat": "4474.3",
    "rankChange": 3
  },
  {
    "rank": 9,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "4372.7",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002607",
    "name": "中公教育",
    "heat": "4341.4",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-10.06%",
    "netValue": "-1.15亿",
    "orgNet": "-0.42亿",
    "hotMoneyNet": "-0.13亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "-10.00%",
    "netValue": "-6.61亿",
    "orgNet": "—",
    "hotMoneyNet": "0.29亿",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 4,
    "ticker": "002212",
    "name": "天融信",
    "pct": "+10.04%",
    "netValue": "2.05亿",
    "orgNet": "0.23亿",
    "hotMoneyNet": "—",
    "concepts": [
      "华为鲲鹏",
      "EDR概念",
      "财税数字化"
    ]
  },
  {
    "rank": 5,
    "ticker": "002467",
    "name": "二六三",
    "pct": "-10.03%",
    "netValue": "-0.34亿",
    "orgNet": "-0.14亿",
    "hotMoneyNet": "0.40亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 6,
    "ticker": "002045",
    "name": "国光电器",
    "pct": "+10.03%",
    "netValue": "1.22亿",
    "orgNet": "-0.43亿",
    "hotMoneyNet": "0.99亿",
    "concepts": [
      "智能音箱",
      "NFT概念",
      "ChatGPT概念"
    ]
  },
  {
    "rank": 8,
    "ticker": "000555",
    "name": "神州信息",
    "pct": "+10.04%",
    "netValue": "2.49亿",
    "orgNet": "0.42亿",
    "hotMoneyNet": "0.47亿",
    "concepts": [
      "数字货币",
      "华为鲲鹏",
      "财税数字化"
    ]
  },
  {
    "rank": 9,
    "ticker": "002104",
    "name": "恒宝股份",
    "pct": "-7.30%",
    "netValue": "-0.88亿",
    "orgNet": "0.31亿",
    "hotMoneyNet": "-1.09亿",
    "concepts": [
      "电子身份证",
      "移动支付",
      "数字货币"
    ]
  },
  {
    "rank": 10,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "-9.01%",
    "netValue": "0.06亿",
    "orgNet": "—",
    "hotMoneyNet": "0.09亿",
    "concepts": [
      "预制菜",
      "职业教育",
      "国企改革"
    ]
  },
  {
    "rank": 11,
    "ticker": "002439",
    "name": "启明星辰",
    "pct": "+1.09%",
    "netValue": "-0.86亿",
    "orgNet": "-0.21亿",
    "hotMoneyNet": "-1.35亿",
    "concepts": [
      "华为欧拉",
      "数据安全",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 13,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "+3.57%",
    "netValue": "-0.99亿",
    "orgNet": "—",
    "hotMoneyNet": "0.27亿",
    "concepts": [
      "电子身份证",
      "数据安全",
      "华为鲲鹏"
    ]
  }
]
