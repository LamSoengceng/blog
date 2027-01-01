// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-31 收盘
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
  "updatedAt": "2026-12-31 收盘",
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
    "value": "3,610.97",
    "change": "+27.40",
    "changePct": "+0.76%",
    "trend": [
      3619.74,
      3624.26,
      3603.06,
      3578.63,
      3583.72,
      3557.74,
      3553.67,
      3562.5,
      3583.57,
      3610.97
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,985.80",
    "change": "+35.28",
    "changePct": "+0.89%",
    "trend": [
      3990.7,
      3987.46,
      3956.55,
      3929.45,
      3929.5,
      3902.84,
      3899.96,
      3912.01,
      3950.52,
      3985.8
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,444.33",
    "change": "+132.94",
    "changePct": "+2.11%",
    "trend": [
      6477.87,
      6571.8,
      6485.18,
      6376.7,
      6411.65,
      6317.77,
      6311.96,
      6316.01,
      6311.39,
      6444.33
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,007.67",
    "change": "+128.28",
    "changePct": "+2.18%",
    "trend": [
      6130.16,
      6259,
      6132.67,
      5994.34,
      6064.37,
      5930.48,
      5897.71,
      5933.72,
      5879.39,
      6007.67
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,227.20",
    "change": "+31.86",
    "changePct": "+1.45%",
    "trend": [
      2338.389,
      2365.32,
      2284.842,
      2227.326,
      2238.043,
      2189.334,
      2194.403,
      2199.484,
      2195.336,
      2227.2
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,238.45",
    "change": "+20.54",
    "changePct": "+1.69%",
    "trend": [
      1343.9,
      1329.98,
      1280.35,
      1246.21,
      1263.06,
      1234.62,
      1212.07,
      1216.62,
      1217.91,
      1238.45
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,497.77",
    "change": "+173.59",
    "changePct": "+1.68%",
    "trend": [
      10722.548,
      10833.034,
      10621.372,
      10437.285,
      10478.057,
      10310.053,
      10274.878,
      10317.806,
      10324.182,
      10497.768
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.067",
    "changePct": "+0.87%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.491",
    "changePct": "+2.06%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.452",
    "changePct": "+2.12%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.311",
    "changePct": "+1.63%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.243",
    "changePct": "+1.40%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.735",
    "changePct": "+1.38%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.372",
    "changePct": "+1.09%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.924",
    "changePct": "-1.70%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.438",
    "changePct": "-0.23%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.620",
    "changePct": "-1.28%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+2.33%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+3.75%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.37%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+0.20%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+1.68%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+0.83%",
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
    "value": "6041亿",
    "state": "占两市 46.1%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7053亿",
    "state": "占两市 53.9%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3128亿",
    "state": "占深市 44.4%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-31",
  "limitUpCount": 80,
  "limitBreakCount": 18,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "003033",
    "name": "征和工业",
    "price": "93.40",
    "pct": "+10.00%",
    "limitUpTime": "13:24",
    "boards": "首板",
    "reason": "链式灵巧手+收购酷尔芯+液冷散热",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "688229",
    "name": "博睿数据",
    "price": "79.88",
    "pct": "+19.99%",
    "limitUpTime": "13:24",
    "boards": "首板",
    "reason": "大模型可观测+昇腾生态",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "000408",
    "name": "藏格矿业",
    "price": "70.20",
    "pct": "+10.00%",
    "limitUpTime": "11:27",
    "boards": "首板",
    "reason": "铜价上涨+巨龙铜业+盐湖提锂",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "001326",
    "name": "联域股份",
    "price": "68.11",
    "pct": "+10.00%",
    "limitUpTime": "14:02",
    "boards": "首板",
    "reason": "机器人零部件+首次回购+薄膜铌酸锂",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "688031",
    "name": "星环科技",
    "price": "66.72",
    "pct": "+20.00%",
    "limitUpTime": "09:40",
    "boards": "首板",
    "reason": "支付安全+GPU认知数据库+信创数据库",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "301557",
    "name": "常友科技",
    "price": "64.63",
    "pct": "+20.00%",
    "limitUpTime": "13:29",
    "boards": "首板",
    "reason": "无人机壳体+复合材料+风电",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "002827",
    "name": "高争民爆",
    "price": "51.01",
    "pct": "+10.01%",
    "limitUpTime": "10:58",
    "boards": "首板",
    "reason": "资产重组+铜矿+民爆概念+西藏国资",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "603979",
    "name": "金诚信",
    "price": "49.91",
    "pct": "+10.01%",
    "limitUpTime": "10:51",
    "boards": "首板",
    "reason": "铜矿资源+矿山服务+铜价上涨",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "603040",
    "name": "新坐标",
    "price": "49.54",
    "pct": "+9.99%",
    "limitUpTime": "14:13",
    "boards": "首板",
    "reason": "机器人丝杠+冷精密成形+滚柱丝杠",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "002338",
    "name": "奥普光电",
    "price": "48.85",
    "pct": "+10.00%",
    "limitUpTime": "10:08",
    "boards": "首板",
    "reason": "高端装备智能制造+光栅传感器+长春光机所",
    "sealMoney": "1.3亿"
  },
  {
    "ticker": "688561",
    "name": "奇安信",
    "price": "47.45",
    "pct": "+20.01%",
    "limitUpTime": "10:42",
    "boards": "首板",
    "reason": "AI攻击风险雷达+AI安全+网络安全",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "688435",
    "name": "英方软件",
    "price": "45.60",
    "pct": "+20.00%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "数据安全+防勒索+华为供应商",
    "sealMoney": "1.2亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688607",
    "name": "康众科技",
    "price": "42.23",
    "pct": "+20.01%",
    "openTimes": 2,
    "turnover": "2亿"
  },
  {
    "ticker": "688023",
    "name": "安恒信息",
    "price": "72.60",
    "pct": "+19.04%",
    "openTimes": 1,
    "turnover": "12亿"
  },
  {
    "ticker": "300354",
    "name": "东华测试",
    "price": "29.55",
    "pct": "+14.76%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "301208",
    "name": "中亦科技",
    "price": "31.00",
    "pct": "+12.73%",
    "openTimes": 2,
    "turnover": "4亿"
  },
  {
    "ticker": "002870",
    "name": "香山股份",
    "price": "34.80",
    "pct": "+9.64%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "600362",
    "name": "江西铜业",
    "price": "31.28",
    "pct": "+9.56%",
    "openTimes": 3,
    "turnover": "26亿"
  },
  {
    "ticker": "605318",
    "name": "法狮龙",
    "price": "103.20",
    "pct": "+9.55%",
    "openTimes": 2,
    "turnover": "6亿"
  },
  {
    "ticker": "000020",
    "name": "深华发A",
    "price": "10.54",
    "pct": "+9.22%",
    "openTimes": 2,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-31"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 4,
    "names": [
      "中铝国际",
      "勘设股份",
      "电科数字"
    ]
  },
  {
    "label": "3板",
    "count": 3,
    "names": [
      "中新赛克",
      "吉大正元",
      "天普股份"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002212",
    "name": "天融信",
    "heat": "5848320",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "601360",
    "name": "三六零",
    "heat": "4609261",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "4253489",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002439",
    "name": "启明星辰",
    "heat": "3759773",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "3394387",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "000938",
    "name": "紫光股份",
    "heat": "3197406",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000573",
    "name": "粤宏远A",
    "heat": "2852197",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "2811756",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "2770393",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "2674296",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002472",
    "name": "双环传动",
    "heat": "60948.6",
    "rankChange": 6
  },
  {
    "rank": 2,
    "ticker": "002594",
    "name": "比亚迪",
    "heat": "59022.3",
    "rankChange": 6
  },
  {
    "rank": 3,
    "ticker": "002050",
    "name": "三花智控",
    "heat": "51289.6",
    "rankChange": 4
  },
  {
    "rank": 4,
    "ticker": "600198",
    "name": "大唐电信",
    "heat": "42894.3",
    "rankChange": 3
  },
  {
    "rank": 5,
    "ticker": "601689",
    "name": "拓普集团",
    "heat": "40384.9",
    "rankChange": 6
  },
  {
    "rank": 6,
    "ticker": "688017",
    "name": "绿的谐波",
    "heat": "37599.6",
    "rankChange": 6
  },
  {
    "rank": 7,
    "ticker": "603009",
    "name": "北特科技",
    "heat": "32543.9",
    "rankChange": 5
  },
  {
    "rank": 8,
    "ticker": "603257",
    "name": "中国瑞林",
    "heat": "32479.4",
    "rankChange": 110
  },
  {
    "rank": 9,
    "ticker": "002979",
    "name": "雷赛智能",
    "heat": "30921.3",
    "rankChange": 23
  },
  {
    "rank": 10,
    "ticker": "603667",
    "name": "五洲新春",
    "heat": "29956.7",
    "rankChange": 4
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002212",
    "name": "天融信",
    "pct": "+9.97%",
    "netValue": "2.22亿",
    "orgNet": "-0.81亿",
    "hotMoneyNet": "-0.38亿",
    "concepts": [
      "财税数字化",
      "EDR概念",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "+9.97%",
    "netValue": "3.56亿",
    "orgNet": "0.93亿",
    "hotMoneyNet": "1.14亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 3,
    "ticker": "002439",
    "name": "启明星辰",
    "pct": "+7.14%",
    "netValue": "-4.01亿",
    "orgNet": "0.37亿",
    "hotMoneyNet": "-1.50亿",
    "concepts": [
      "数据安全",
      "华为欧拉",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 5,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "-9.98%",
    "netValue": "-1.60亿",
    "orgNet": "—",
    "hotMoneyNet": "0.07亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 9,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "-7.00%",
    "netValue": "-0.32亿",
    "orgNet": "1.02亿",
    "hotMoneyNet": "—",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 10,
    "ticker": "002467",
    "name": "二六三",
    "pct": "-1.29%",
    "netValue": "-0.20亿",
    "orgNet": "-0.08亿",
    "hotMoneyNet": "-0.46亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 11,
    "ticker": "000938",
    "name": "紫光股份",
    "pct": "+10.02%",
    "netValue": "10.29亿",
    "orgNet": "3.13亿",
    "hotMoneyNet": "1.93亿",
    "concepts": [
      "WiFi 6",
      "中国AI 50",
      "液冷服务器"
    ]
  },
  {
    "rank": 12,
    "ticker": "603906",
    "name": "龙蟠科技",
    "pct": "+1.23%",
    "netValue": "-0.50亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.06亿",
    "concepts": [
      "动力电池回收",
      "固态电池",
      "钠离子电池"
    ]
  },
  {
    "rank": 13,
    "ticker": "603232",
    "name": "格尔软件",
    "pct": "+9.99%",
    "netValue": "1.75亿",
    "orgNet": "—",
    "hotMoneyNet": "1.02亿",
    "concepts": [
      "华为鲲鹏",
      "电子身份证",
      "数据安全"
    ]
  },
  {
    "rank": 15,
    "ticker": "002474",
    "name": "榕基软件",
    "pct": "+3.16%",
    "netValue": "-2.03亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.66亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "华为鲲鹏"
    ]
  }
]
