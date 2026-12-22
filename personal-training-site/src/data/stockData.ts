// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-22 收盘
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
  "updatedAt": "2026-12-22 收盘",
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
    "value": "3,603.06",
    "change": "-21.20",
    "changePct": "-0.58%",
    "trend": [
      3635.07,
      3652.71,
      3629.1,
      3632.59,
      3627.56,
      3622.14,
      3616.04,
      3619.74,
      3624.26,
      3603.06
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,956.55",
    "change": "-30.91",
    "changePct": "-0.78%",
    "trend": [
      3995.85,
      4016.95,
      3989.75,
      3998.25,
      3991.33,
      3995.2,
      3992.54,
      3990.7,
      3987.46,
      3956.55
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,485.18",
    "change": "-86.62",
    "changePct": "-1.32%",
    "trend": [
      6494.16,
      6561.45,
      6486.88,
      6522.5,
      6556.75,
      6562.12,
      6536.21,
      6477.87,
      6571.8,
      6485.18
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,132.67",
    "change": "-126.33",
    "changePct": "-2.02%",
    "trend": [
      6115.92,
      6188.1,
      6135.91,
      6173.74,
      6195.61,
      6192.54,
      6203.24,
      6130.16,
      6259,
      6132.67
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,284.84",
    "change": "-80.48",
    "changePct": "-3.40%",
    "trend": [
      2304.291,
      2339.309,
      2316.958,
      2322.641,
      2329.159,
      2359.213,
      2366.471,
      2338.389,
      2365.32,
      2284.842
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,280.35",
    "change": "-49.63",
    "changePct": "-3.73%",
    "trend": [
      1381,
      1387.14,
      1347.97,
      1333.12,
      1343.8,
      1343.79,
      1340.12,
      1343.9,
      1329.98,
      1280.35
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,621.37",
    "change": "-211.66",
    "changePct": "-1.95%",
    "trend": [
      10667.451,
      10795.099,
      10684.357,
      10748.878,
      10771.869,
      10806.192,
      10813.228,
      10722.548,
      10833.034,
      10621.372
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.032",
    "changePct": "-0.81%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.524",
    "changePct": "-1.27%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.499",
    "changePct": "-2.04%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.353",
    "changePct": "-3.91%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.300",
    "changePct": "-3.40%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.767",
    "changePct": "-4.36%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.393",
    "changePct": "-7.09%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.899",
    "changePct": "+1.47%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.445",
    "changePct": "-2.20%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.632",
    "changePct": "-0.18%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-4.04%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-3.17%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.20%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+1.73%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-2.11%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.76%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.43万亿",
    "state": "1.43万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "6442亿",
    "state": "占两市 44.9%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7898亿",
    "state": "占两市 55.1%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3671亿",
    "state": "占深市 46.5%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-22",
  "limitUpCount": 36,
  "limitBreakCount": 28,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "001325",
    "name": "元创股份",
    "price": "39.45",
    "pct": "+10.01%",
    "limitUpTime": "13:06",
    "boards": "2连板",
    "reason": "橡胶履带+农业机械+工程机械",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "603080",
    "name": "新疆火炬",
    "price": "36.42",
    "pct": "+10.00%",
    "limitUpTime": "11:18",
    "boards": "2连板",
    "reason": "人形机器人+滚珠丝杠+燃气主业聚焦",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "603293",
    "name": "埃泰克",
    "price": "33.96",
    "pct": "+10.01%",
    "limitUpTime": "14:34",
    "boards": "2连板",
    "reason": "汽车电子+车身域控制器+智能驾驶",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "605118",
    "name": "力鼎光电",
    "price": "29.29",
    "pct": "+9.99%",
    "limitUpTime": "09:25",
    "boards": "2连板",
    "reason": "机器人视觉+无人机光学+AR/VR镜头+股份回购",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "003026",
    "name": "中晶科技",
    "price": "29.02",
    "pct": "+10.01%",
    "limitUpTime": "09:36",
    "boards": "首板",
    "reason": "半导体硅片+8英寸硅片+三季报增长",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "603755",
    "name": "日辰股份",
    "price": "28.40",
    "pct": "+9.99%",
    "limitUpTime": "13:52",
    "boards": "首板",
    "reason": "大消费+复合调味品+烘焙食品",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "603352",
    "name": "至信股份",
    "price": "22.87",
    "pct": "+10.00%",
    "limitUpTime": "09:53",
    "boards": "首板",
    "reason": "新能源车型配套+汽车冲焊件+机器人工作站",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603395",
    "name": "红四方",
    "price": "20.78",
    "pct": "+10.01%",
    "limitUpTime": "13:00",
    "boards": "首板",
    "reason": "复合肥+新疆项目+国企改革",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "603178",
    "name": "圣龙股份",
    "price": "16.62",
    "pct": "+9.99%",
    "limitUpTime": "09:32",
    "boards": "首板",
    "reason": "机器人关节驱动+液冷油泵+人形机器人",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "000985",
    "name": "大庆华科",
    "price": "16.47",
    "pct": "+10.02%",
    "limitUpTime": "09:41",
    "boards": "首板",
    "reason": "石油树脂+聚丙烯+央企背景",
    "sealMoney": "0.9亿"
  },
  {
    "ticker": "603196",
    "name": "璞源材料",
    "price": "16.39",
    "pct": "+10.00%",
    "limitUpTime": "14:14",
    "boards": "首板",
    "reason": "锂电池粘结剂+PAA粘结剂+产能扩张+服装",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "603677",
    "name": "奇精机械",
    "price": "15.40",
    "pct": "+10.00%",
    "limitUpTime": "09:33",
    "boards": "首板",
    "reason": "机器人零部件+光模块+洗衣机离合器",
    "sealMoney": "0.5亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688215",
    "name": "瑞晟智能",
    "price": "47.82",
    "pct": "+14.51%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "301277",
    "name": "新天地",
    "price": "9.20",
    "pct": "+13.58%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "301368",
    "name": "丰立智能",
    "price": "48.80",
    "pct": "+11.34%",
    "openTimes": 1,
    "turnover": "10亿"
  },
  {
    "ticker": "002338",
    "name": "奥普光电",
    "price": "44.71",
    "pct": "+9.99%",
    "openTimes": 4,
    "turnover": "9亿"
  },
  {
    "ticker": "300796",
    "name": "贝斯美",
    "price": "5.91",
    "pct": "+9.65%",
    "openTimes": 2,
    "turnover": "2亿"
  },
  {
    "ticker": "000560",
    "name": "我爱我家",
    "price": "2.91",
    "pct": "+9.40%",
    "openTimes": 3,
    "turnover": "14亿"
  },
  {
    "ticker": "603955",
    "name": "灵动股份",
    "price": "35.40",
    "pct": "+8.86%",
    "openTimes": 12,
    "turnover": "6亿"
  },
  {
    "ticker": "002368",
    "name": "太极股份",
    "price": "17.07",
    "pct": "+8.38%",
    "openTimes": 5,
    "turnover": "22亿"
  }
]

export const ladderDate: string | null = "2026-12-22"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 9,
    "names": [
      "七一二",
      "中交发展",
      "元创股份"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "凯撒旅业"
    ]
  },
  {
    "label": "4板",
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
    "heat": "7711239",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4783010",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "4659441",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002467",
    "name": "二六三",
    "heat": "4645931",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002583",
    "name": "海能达",
    "heat": "4611444",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "4011729",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "3928432",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "3719762",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "601360",
    "name": "三六零",
    "heat": "3475486",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002368",
    "name": "太极股份",
    "heat": "3281306",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "57259.0",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "45127.7",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002969",
    "name": "嘉美包装",
    "heat": "37109.8",
    "rankChange": 12
  },
  {
    "rank": 4,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "35230.4",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "31374.4",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "000678",
    "name": "襄阳轴承",
    "heat": "29102.9",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "300502",
    "name": "新易盛",
    "heat": "26886.5",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002406",
    "name": "远东传动",
    "heat": "26723.0",
    "rankChange": 15
  },
  {
    "rank": 9,
    "ticker": "000525",
    "name": "红太阳",
    "heat": "26320.1",
    "rankChange": 1
  },
  {
    "rank": 10,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "25499.3",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002583",
    "name": "海能达",
    "pct": "-3.81%",
    "netValue": "-0.04亿",
    "orgNet": "0.18亿",
    "hotMoneyNet": "-0.19亿",
    "concepts": [
      "卫星导航",
      "中俄贸易概念",
      "华为汽车"
    ]
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "+2.82%",
    "netValue": "1.38亿",
    "orgNet": "1.64亿",
    "hotMoneyNet": "0.07亿",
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
    "pct": "+9.01%",
    "netValue": "1.28亿",
    "orgNet": "0.63亿",
    "hotMoneyNet": "-0.02亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 6,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "-9.97%",
    "netValue": "-0.25亿",
    "orgNet": "—",
    "hotMoneyNet": "0.10亿",
    "concepts": [
      "预制菜",
      "职业教育",
      "国企改革"
    ]
  },
  {
    "rank": 8,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-9.29%",
    "netValue": "-2.22亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.83亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 10,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+10.04%",
    "netValue": "1.43亿",
    "orgNet": "0.29亿",
    "hotMoneyNet": "-0.22亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 11,
    "ticker": "000678",
    "name": "襄阳轴承",
    "pct": "+6.65%",
    "netValue": "2.50亿",
    "orgNet": "-0.26亿",
    "hotMoneyNet": "0.73亿",
    "concepts": [
      "股权转让(并购重组)",
      "减速器",
      "农机"
    ]
  },
  {
    "rank": 17,
    "ticker": "002685",
    "name": "华东重机",
    "pct": "-9.48%",
    "netValue": "-0.31亿",
    "orgNet": "-0.17亿",
    "hotMoneyNet": "-0.06亿",
    "concepts": [
      "航运概念",
      "信创",
      "DeepSeek概念"
    ]
  },
  {
    "rank": 18,
    "ticker": "600797",
    "name": "浙大网新",
    "pct": "-9.95%",
    "netValue": "-2.90亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.35亿",
    "concepts": [
      "云计算",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 20,
    "ticker": "002045",
    "name": "国光电器",
    "pct": "-9.99%",
    "netValue": "-0.80亿",
    "orgNet": "0.14亿",
    "hotMoneyNet": "—",
    "concepts": [
      "智能音箱",
      "NFT概念",
      "ChatGPT概念"
    ]
  }
]
