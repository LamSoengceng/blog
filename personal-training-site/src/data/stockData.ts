// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-24 收盘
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
  "updatedAt": "2026-12-24 收盘",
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
    "value": "3,583.72",
    "change": "+5.09",
    "changePct": "+0.14%",
    "trend": [
      3629.1,
      3632.59,
      3627.56,
      3622.14,
      3616.04,
      3619.74,
      3624.26,
      3603.06,
      3578.63,
      3583.72
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,929.50",
    "change": "+0.05",
    "changePct": "+0.00%",
    "trend": [
      3989.75,
      3998.25,
      3991.33,
      3995.2,
      3992.54,
      3990.7,
      3987.46,
      3956.55,
      3929.45,
      3929.5
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,411.65",
    "change": "+34.95",
    "changePct": "+0.55%",
    "trend": [
      6486.88,
      6522.5,
      6556.75,
      6562.12,
      6536.21,
      6477.87,
      6571.8,
      6485.18,
      6376.7,
      6411.65
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,064.37",
    "change": "+70.03",
    "changePct": "+1.17%",
    "trend": [
      6135.91,
      6173.74,
      6195.61,
      6192.54,
      6203.24,
      6130.16,
      6259,
      6132.67,
      5994.34,
      6064.37
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,238.04",
    "change": "+10.72",
    "changePct": "+0.48%",
    "trend": [
      2316.958,
      2322.641,
      2329.159,
      2359.213,
      2366.471,
      2338.389,
      2365.32,
      2284.842,
      2227.326,
      2238.043
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,263.06",
    "change": "+16.85",
    "changePct": "+1.35%",
    "trend": [
      1347.97,
      1333.12,
      1343.8,
      1343.79,
      1340.12,
      1343.9,
      1329.98,
      1280.35,
      1246.21,
      1263.06
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,478.06",
    "change": "+40.77",
    "changePct": "+0.39%",
    "trend": [
      10684.357,
      10748.878,
      10771.869,
      10806.192,
      10813.228,
      10722.548,
      10833.034,
      10621.372,
      10437.285,
      10478.057
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.006",
    "changePct": "+0.07%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.447",
    "changePct": "+0.55%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.473",
    "changePct": "+1.31%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.336",
    "changePct": "+1.44%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.255",
    "changePct": "+0.53%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.752",
    "changePct": "+0.80%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.378",
    "changePct": "+0.53%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.908",
    "changePct": "-0.33%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.450",
    "changePct": "+0.22%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.662",
    "changePct": "+2.21%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+1.15%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+0.72%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.32%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-1.74%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+0.49%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+0.11%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.20万亿",
    "state": "1.20万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "5404亿",
    "state": "占两市 45.1%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "6579亿",
    "state": "占两市 54.9%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3001亿",
    "state": "占深市 45.6%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-24",
  "limitUpCount": 65,
  "limitBreakCount": 22,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "301550",
    "name": "斯菱智驱",
    "price": "138.92",
    "pct": "+20.00%",
    "limitUpTime": "10:12",
    "boards": "首板",
    "reason": "机器人零部件+拟收购银球科技+汽车轴承",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "003033",
    "name": "征和工业",
    "price": "90.07",
    "pct": "+10.00%",
    "limitUpTime": "10:52",
    "boards": "首板",
    "reason": "收购酷尔芯+人形机器人+灵巧手",
    "sealMoney": "1.2亿"
  },
  {
    "ticker": "301261",
    "name": "恒工精密",
    "price": "88.20",
    "pct": "+20.00%",
    "limitUpTime": "10:07",
    "boards": "首板",
    "reason": "人形机器人+整机产线投产+减速器",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "603009",
    "name": "北特科技",
    "price": "79.21",
    "pct": "+10.00%",
    "limitUpTime": "10:23",
    "boards": "首板",
    "reason": "人形机器人丝杠+昆山基地投产+汽车零部件",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "603662",
    "name": "柯力传感",
    "price": "67.98",
    "pct": "+10.00%",
    "limitUpTime": "13:30",
    "boards": "首板",
    "reason": "机器人传感器+人形机器人+拟投资普渡科技",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "605288",
    "name": "凯迪股份",
    "price": "66.45",
    "pct": "+10.00%",
    "limitUpTime": "10:46",
    "boards": "首板",
    "reason": "具身机器人+线性驱动+汽车零部件",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "001326",
    "name": "联域股份",
    "price": "63.88",
    "pct": "+10.01%",
    "limitUpTime": "09:31",
    "boards": "首板",
    "reason": "机器人零部件+薄膜铌酸锂+硅光+植物照明",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "002979",
    "name": "雷赛智能",
    "price": "62.47",
    "pct": "+10.00%",
    "limitUpTime": "10:12",
    "boards": "首板",
    "reason": "人形机器人+伺服系统+定增",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "001339",
    "name": "智微智能",
    "price": "60.83",
    "pct": "+10.00%",
    "limitUpTime": "09:44",
    "boards": "首板",
    "reason": "定增过会+算力租赁+具身智能控制器",
    "sealMoney": "1.2亿"
  },
  {
    "ticker": "002472",
    "name": "双环传动",
    "price": "56.90",
    "pct": "+9.99%",
    "limitUpTime": "09:48",
    "boards": "首板",
    "reason": "机器人减速器+RV减速机+新能源齿轮",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "688265",
    "name": "南模生物",
    "price": "47.56",
    "pct": "+20.01%",
    "limitUpTime": "13:43",
    "boards": "首板",
    "reason": "基因修饰模型+CRO服务+AI制药",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603337",
    "name": "杰克科技",
    "price": "46.22",
    "pct": "+10.00%",
    "limitUpTime": "09:56",
    "boards": "首板",
    "reason": "人形机器人+机器人产线+缝制机械",
    "sealMoney": "0.6亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "300488",
    "name": "恒锋工具",
    "price": "48.21",
    "pct": "+19.15%",
    "openTimes": 1,
    "turnover": "11亿"
  },
  {
    "ticker": "688343",
    "name": "云天励飞",
    "price": "56.49",
    "pct": "+17.79%",
    "openTimes": 3,
    "turnover": "17亿"
  },
  {
    "ticker": "688433",
    "name": "华曙高科",
    "price": "65.82",
    "pct": "+17.68%",
    "openTimes": 2,
    "turnover": "9亿"
  },
  {
    "ticker": "300608",
    "name": "思特奇",
    "price": "11.98",
    "pct": "+11.86%",
    "openTimes": 1,
    "turnover": "10亿"
  },
  {
    "ticker": "601005",
    "name": "重庆钢铁",
    "price": "1.07",
    "pct": "+10.31%",
    "openTimes": 1,
    "turnover": "6亿"
  },
  {
    "ticker": "000573",
    "name": "粤宏远A",
    "price": "7.36",
    "pct": "+9.04%",
    "openTimes": 34,
    "turnover": "18亿"
  },
  {
    "ticker": "002850",
    "name": "科达利",
    "price": "165.33",
    "pct": "+8.20%",
    "openTimes": 2,
    "turnover": "16亿"
  },
  {
    "ticker": "003043",
    "name": "华亚智能",
    "price": "49.46",
    "pct": "+7.76%",
    "openTimes": 2,
    "turnover": "12亿"
  }
]

export const ladderDate: string | null = "2026-12-24"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 7,
    "names": [
      "东信和平",
      "东方海洋",
      "合富中国"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "广东鸿图"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "7552143",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "5794965",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "5513950",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002467",
    "name": "二六三",
    "heat": "5347916",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002368",
    "name": "太极股份",
    "heat": "4241659",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002017",
    "name": "东信和平",
    "heat": "3673199",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3393835",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "3351068",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002583",
    "name": "海能达",
    "heat": "3021406",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "2817475",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002472",
    "name": "双环传动",
    "heat": "32427.5",
    "rankChange": 1
  },
  {
    "rank": 2,
    "ticker": "000837",
    "name": "秦川机床",
    "heat": "27179.1",
    "rankChange": 3
  },
  {
    "rank": 3,
    "ticker": "002212",
    "name": "天融信",
    "heat": "24664.1",
    "rankChange": 3
  },
  {
    "rank": 4,
    "ticker": "688017",
    "name": "绿的谐波",
    "heat": "24424.5",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "002724",
    "name": "海洋王",
    "heat": "22597.5",
    "rankChange": 1
  },
  {
    "rank": 6,
    "ticker": "000700",
    "name": "模塑科技",
    "heat": "22188.3",
    "rankChange": 3
  },
  {
    "rank": 7,
    "ticker": "002172",
    "name": "澳洋健康",
    "heat": "20479.2",
    "rankChange": 3
  },
  {
    "rank": 8,
    "ticker": "002101",
    "name": "广东鸿图",
    "heat": "20274.0",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "600721",
    "name": "百花医药",
    "heat": "19967.1",
    "rankChange": 3
  },
  {
    "rank": 10,
    "ticker": "002292",
    "name": "奥飞娱乐",
    "heat": "19720.3",
    "rankChange": 4
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+9.97%",
    "netValue": "0.08亿",
    "orgNet": "1.46亿",
    "hotMoneyNet": "—",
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
    "pct": "+5.92%",
    "netValue": "0.41亿",
    "orgNet": "0.55亿",
    "hotMoneyNet": "-0.77亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "-9.99%",
    "netValue": "-7.70亿",
    "orgNet": "—",
    "hotMoneyNet": "0.31亿",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 6,
    "ticker": "002017",
    "name": "东信和平",
    "pct": "+10.01%",
    "netValue": "1.89亿",
    "orgNet": "0.48亿",
    "hotMoneyNet": "—",
    "concepts": [
      "移动支付",
      "数字货币",
      "电子身份证"
    ]
  },
  {
    "rank": 8,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+3.96%",
    "netValue": "-1.14亿",
    "orgNet": "-0.26亿",
    "hotMoneyNet": "—",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 12,
    "ticker": "000573",
    "name": "粤宏远A",
    "pct": "+9.04%",
    "netValue": "0.93亿",
    "orgNet": "1.64亿",
    "hotMoneyNet": "0.44亿",
    "concepts": [
      "广东自贸区",
      "创投",
      "物业管理"
    ]
  },
  {
    "rank": 17,
    "ticker": "002969",
    "name": "嘉美包装",
    "pct": "+9.96%",
    "netValue": "0.37亿",
    "orgNet": "—",
    "hotMoneyNet": "—",
    "concepts": [
      "一季报预增",
      "啤酒概念",
      "海峡两岸"
    ]
  },
  {
    "rank": 18,
    "ticker": "603696",
    "name": "安记食品",
    "pct": "-1.85%",
    "netValue": "-0.34亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.47亿",
    "concepts": [
      "海峡两岸"
    ]
  },
  {
    "rank": 19,
    "ticker": "002104",
    "name": "恒宝股份",
    "pct": "+10.00%",
    "netValue": "1.51亿",
    "orgNet": "0.13亿",
    "hotMoneyNet": "0.98亿",
    "concepts": [
      "电子身份证",
      "移动支付",
      "数字货币"
    ]
  },
  {
    "rank": 25,
    "ticker": "000700",
    "name": "模塑科技",
    "pct": "+10.00%",
    "netValue": "1.62亿",
    "orgNet": "-0.14亿",
    "hotMoneyNet": "1.49亿",
    "concepts": [
      "特斯拉概念",
      "华为汽车",
      "人形机器人"
    ]
  }
]
