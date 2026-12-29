// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-29 收盘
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
  "updatedAt": "2026-12-29 收盘",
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
    "value": "3,562.50",
    "change": "+8.83",
    "changePct": "+0.25%",
    "trend": [
      3622.14,
      3616.04,
      3619.74,
      3624.26,
      3603.06,
      3578.63,
      3583.72,
      3557.74,
      3553.67,
      3562.5
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,912.01",
    "change": "+12.05",
    "changePct": "+0.31%",
    "trend": [
      3995.2,
      3992.54,
      3990.7,
      3987.46,
      3956.55,
      3929.45,
      3929.5,
      3902.84,
      3899.96,
      3912.01
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,316.01",
    "change": "+4.05",
    "changePct": "+0.06%",
    "trend": [
      6562.12,
      6536.21,
      6477.87,
      6571.8,
      6485.18,
      6376.7,
      6411.65,
      6317.77,
      6311.96,
      6316.01
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "5,933.72",
    "change": "+36.01",
    "changePct": "+0.61%",
    "trend": [
      6192.54,
      6203.24,
      6130.16,
      6259,
      6132.67,
      5994.34,
      6064.37,
      5930.48,
      5897.71,
      5933.72
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,199.48",
    "change": "+5.08",
    "changePct": "+0.23%",
    "trend": [
      2359.213,
      2366.471,
      2338.389,
      2365.32,
      2284.842,
      2227.326,
      2238.043,
      2189.334,
      2194.403,
      2199.484
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,216.62",
    "change": "+4.55",
    "changePct": "+0.38%",
    "trend": [
      1343.79,
      1340.12,
      1343.9,
      1329.98,
      1280.35,
      1246.21,
      1263.06,
      1234.62,
      1212.07,
      1216.62
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,317.81",
    "change": "+42.93",
    "changePct": "+0.42%",
    "trend": [
      10806.192,
      10813.228,
      10722.548,
      10833.034,
      10621.372,
      10437.285,
      10478.057,
      10310.053,
      10274.878,
      10317.806
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "3.988",
    "changePct": "+0.43%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.360",
    "changePct": "+0.08%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.421",
    "changePct": "+0.75%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.289",
    "changePct": "+0.55%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.215",
    "changePct": "+0.05%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.725",
    "changePct": "+0.97%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.374",
    "changePct": "+1.63%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.924",
    "changePct": "+0.76%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.439",
    "changePct": "+0.46%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.652",
    "changePct": "+0.67%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+1.03%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+1.86%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.03%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+0.68%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+0.45%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.14%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.16万亿",
    "state": "1.16万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5282亿",
    "state": "占两市 45.4%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "6364亿",
    "state": "占两市 54.6%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "2849亿",
    "state": "占深市 44.8%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-29",
  "limitUpCount": 69,
  "limitBreakCount": 14,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "003033",
    "name": "征和工业",
    "price": "87.45",
    "pct": "+10.00%",
    "limitUpTime": "14:47",
    "boards": "首板",
    "reason": "人形机器人+灵巧手+收购酷尔芯",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "605288",
    "name": "凯迪股份",
    "price": "63.35",
    "pct": "+10.00%",
    "limitUpTime": "11:27",
    "boards": "首板",
    "reason": "具身机器人+线性驱动+汽车零部件",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "003004",
    "name": "声迅股份",
    "price": "41.05",
    "pct": "+9.99%",
    "limitUpTime": "10:38",
    "boards": "首板",
    "reason": "网络安全+AI视频监控+金融安防",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "688561",
    "name": "奇安信",
    "price": "37.62",
    "pct": "+20.00%",
    "limitUpTime": "09:41",
    "boards": "首板",
    "reason": "AI安全+网络安全+AI攻击风险雷达",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "688060",
    "name": "云涌科技",
    "price": "37.13",
    "pct": "+20.01%",
    "limitUpTime": "10:42",
    "boards": "首板",
    "reason": "网络安全+信创+能碳管理",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "688651",
    "name": "盛邦安全",
    "price": "36.84",
    "pct": "+20.00%",
    "limitUpTime": "14:22",
    "boards": "首板",
    "reason": "抗量子密码+卫星互联网安全+AI安全网关",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "603270",
    "name": "金帝股份",
    "price": "36.15",
    "pct": "+10.01%",
    "limitUpTime": "13:35",
    "boards": "首板",
    "reason": "人形机器人+柔轮初坯+轴承保持架",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603926",
    "name": "铁流股份",
    "price": "31.71",
    "pct": "+9.99%",
    "limitUpTime": "10:13",
    "boards": "首板",
    "reason": "机器人零部件+电机轴+三季报净利增长",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603370",
    "name": "华新精科",
    "price": "30.92",
    "pct": "+10.00%",
    "limitUpTime": "09:48",
    "boards": "首板",
    "reason": "股份回购+精密冲压铁芯+机器人用铁芯",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "002708",
    "name": "光洋股份",
    "price": "30.38",
    "pct": "+9.99%",
    "limitUpTime": "09:46",
    "boards": "首板",
    "reason": "机器人轴承+关节模组+智能眼镜",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "603052",
    "name": "可川科技",
    "price": "30.27",
    "pct": "+9.99%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "硅光芯片+CPO+功能性器件",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "605255",
    "name": "天普股份",
    "price": "27.10",
    "pct": "+9.98%",
    "limitUpTime": "14:49",
    "boards": "首板",
    "reason": "地天板+严重异常波动+澄清无人工智能业务",
    "sealMoney": "0.0亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "301191",
    "name": "菲菱科思",
    "price": "65.17",
    "pct": "+15.86%",
    "openTimes": 5,
    "turnover": "6亿"
  },
  {
    "ticker": "300386",
    "name": "飞天诚信",
    "price": "16.08",
    "pct": "+14.78%",
    "openTimes": 1,
    "turnover": "14亿"
  },
  {
    "ticker": "603112",
    "name": "华翔股份",
    "price": "28.43",
    "pct": "+9.98%",
    "openTimes": 1,
    "turnover": "10亿"
  },
  {
    "ticker": "002850",
    "name": "科达利",
    "price": "169.20",
    "pct": "+9.73%",
    "openTimes": 6,
    "turnover": "18亿"
  },
  {
    "ticker": "603809",
    "name": "豪能股份",
    "price": "11.23",
    "pct": "+9.56%",
    "openTimes": 4,
    "turnover": "10亿"
  },
  {
    "ticker": "000710",
    "name": "贝瑞基因",
    "price": "8.33",
    "pct": "+7.76%",
    "openTimes": 5,
    "turnover": "4亿"
  },
  {
    "ticker": "000938",
    "name": "紫光股份",
    "price": "24.26",
    "pct": "+7.16%",
    "openTimes": 1,
    "turnover": "45亿"
  },
  {
    "ticker": "002674",
    "name": "兴业科技",
    "price": "16.21",
    "pct": "+6.57%",
    "openTimes": 1,
    "turnover": "2亿"
  }
]

export const ladderDate: string | null = "2026-12-29"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 6,
    "names": [
      "兰石重装",
      "天地源",
      "日发精机"
    ]
  },
  {
    "label": "4板",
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
    "heat": "6223586",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "4865022",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002212",
    "name": "天融信",
    "heat": "4802506",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "4761987",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "4519485",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3356615",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000837",
    "name": "秦川机床",
    "heat": "3353670",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "3274805",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "3007639",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002104",
    "name": "恒宝股份",
    "heat": "2963565",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "43578.2",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "32746.2",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002912",
    "name": "中新赛克",
    "heat": "32292.3",
    "rankChange": 5
  },
  {
    "rank": 4,
    "ticker": "688561",
    "name": "奇安信",
    "heat": "29378.7",
    "rankChange": 3
  },
  {
    "rank": 5,
    "ticker": "000795",
    "name": "英洛华",
    "heat": "27102.5",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002212",
    "name": "天融信",
    "heat": "27059.8",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002396",
    "name": "星网锐捷",
    "heat": "23957.8",
    "rankChange": 3
  },
  {
    "rank": 8,
    "ticker": "601360",
    "name": "三六零",
    "heat": "23139.5",
    "rankChange": 1
  },
  {
    "rank": 9,
    "ticker": "688244",
    "name": "永信至诚",
    "heat": "22989.7",
    "rankChange": 19
  },
  {
    "rank": 10,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "22089.0",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+6.93%",
    "netValue": "1.40亿",
    "orgNet": "0.12亿",
    "hotMoneyNet": "0.10亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 2,
    "ticker": "000888",
    "name": "峨眉山A",
    "pct": "+10.02%",
    "netValue": "1.35亿",
    "orgNet": "-0.30亿",
    "hotMoneyNet": "—",
    "concepts": [
      "旅游概念",
      "冰雪产业",
      "啤酒概念"
    ]
  },
  {
    "rank": 3,
    "ticker": "002212",
    "name": "天融信",
    "pct": "+9.98%",
    "netValue": "3.03亿",
    "orgNet": "0.87亿",
    "hotMoneyNet": "—",
    "concepts": [
      "华为鲲鹏",
      "EDR概念",
      "财税数字化"
    ]
  },
  {
    "rank": 6,
    "ticker": "002467",
    "name": "二六三",
    "pct": "-1.13%",
    "netValue": "0.88亿",
    "orgNet": "0.59亿",
    "hotMoneyNet": "0.03亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 7,
    "ticker": "000837",
    "name": "秦川机床",
    "pct": "+9.99%",
    "netValue": "2.16亿",
    "orgNet": "1.21亿",
    "hotMoneyNet": "—",
    "concepts": [
      "工业母机",
      "减速器",
      "人形机器人"
    ]
  },
  {
    "rank": 10,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "+4.08%",
    "netValue": "-0.21亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.21亿",
    "concepts": [
      "电子身份证",
      "数据安全",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 11,
    "ticker": "002439",
    "name": "启明星辰",
    "pct": "+10.00%",
    "netValue": "1.29亿",
    "orgNet": "0.07亿",
    "hotMoneyNet": "-0.01亿",
    "concepts": [
      "华为欧拉",
      "数据安全",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 12,
    "ticker": "002491",
    "name": "通鼎互联",
    "pct": "+9.99%",
    "netValue": "3.49亿",
    "orgNet": "1.11亿",
    "hotMoneyNet": "0.39亿",
    "concepts": [
      "5G",
      "数据中心(AIDC)",
      "光纤概念"
    ]
  },
  {
    "rank": 17,
    "ticker": "002104",
    "name": "恒宝股份",
    "pct": "+2.65%",
    "netValue": "-0.59亿",
    "orgNet": "-0.57亿",
    "hotMoneyNet": "0.02亿",
    "concepts": [
      "电子身份证",
      "移动支付",
      "数字货币"
    ]
  },
  {
    "rank": 18,
    "ticker": "002045",
    "name": "国光电器",
    "pct": "-1.32%",
    "netValue": "-0.55亿",
    "orgNet": "0.66亿",
    "hotMoneyNet": "-0.14亿",
    "concepts": [
      "智能音箱",
      "NFT概念",
      "ChatGPT概念"
    ]
  }
]
