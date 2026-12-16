// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-16 收盘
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
  "updatedAt": "2026-12-16 收盘",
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
    "value": "3,632.17",
    "change": "+4.61",
    "changePct": "+0.13%",
    "trend": [
      3664.02,
      3618.69,
      3600.62,
      3639.59,
      3635.07,
      3652.71,
      3629.1,
      3632.59,
      3627.56,
      3632.17
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "4,003.67",
    "change": "+12.34",
    "changePct": "+0.31%",
    "trend": [
      4059.93,
      4005.79,
      3994.11,
      4013.84,
      3995.85,
      4016.95,
      3989.75,
      3998.25,
      3991.33,
      4003.67
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,612.30",
    "change": "+55.55",
    "changePct": "+0.85%",
    "trend": [
      6594.31,
      6415.04,
      6354.94,
      6523.39,
      6494.16,
      6561.45,
      6486.88,
      6522.5,
      6556.75,
      6612.3
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,234.41",
    "change": "+38.80",
    "changePct": "+0.63%",
    "trend": [
      6315.79,
      6070,
      5980.25,
      6175.06,
      6115.92,
      6188.1,
      6135.91,
      6173.74,
      6195.61,
      6234.41
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,371.70",
    "change": "+42.54",
    "changePct": "+1.83%",
    "trend": [
      2464.506,
      2354.088,
      2301.073,
      2335.843,
      2304.291,
      2339.309,
      2316.958,
      2322.641,
      2329.159,
      2371.698
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,361.67",
    "change": "+17.87",
    "changePct": "+1.33%",
    "trend": [
      1383.2,
      1361.08,
      1328.37,
      1366.16,
      1381,
      1387.14,
      1347.97,
      1333.12,
      1343.8,
      1361.67
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,856.52",
    "change": "+84.65",
    "changePct": "+0.79%",
    "trend": [
      11035.204,
      10701.059,
      10599.238,
      10768.175,
      10667.451,
      10795.099,
      10684.357,
      10748.878,
      10771.869,
      10856.515
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.078",
    "changePct": "+0.32%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.661",
    "changePct": "+0.92%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.547",
    "changePct": "+0.71%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.439",
    "changePct": "+1.34%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.389",
    "changePct": "+1.83%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.820",
    "changePct": "+1.49%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.421",
    "changePct": "+2.93%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.892",
    "changePct": "0.00%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.443",
    "changePct": "-1.12%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.534",
    "changePct": "-0.39%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+2.16%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+0.31%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.60%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-2.10%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+0.31%",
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
    "value": "9032亿",
    "state": "9032亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "4226亿",
    "state": "占两市 46.8%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "4806亿",
    "state": "占两市 53.2%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "2208亿",
    "state": "占深市 45.9%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-16",
  "limitUpCount": 29,
  "limitBreakCount": 17,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "301629",
    "name": "矽电股份",
    "price": "221.02",
    "pct": "+20.00%",
    "limitUpTime": "11:10",
    "boards": "首板",
    "reason": "半导体设备+12英寸探针台+国产替代",
    "sealMoney": "3.8亿"
  },
  {
    "ticker": "003021",
    "name": "兆威机电",
    "price": "109.87",
    "pct": "+10.00%",
    "limitUpTime": "09:31",
    "boards": "2连板",
    "reason": "灵巧手+人形机器人+微型传动",
    "sealMoney": "3.9亿"
  },
  {
    "ticker": "603728",
    "name": "鸣志电器",
    "price": "60.45",
    "pct": "+10.01%",
    "limitUpTime": "09:33",
    "boards": "首板",
    "reason": "人形机器人+空心杯电机+运动控制",
    "sealMoney": "2.7亿"
  },
  {
    "ticker": "603160",
    "name": "汇顶科技",
    "price": "59.53",
    "pct": "+10.00%",
    "limitUpTime": "11:16",
    "boards": "首板",
    "reason": "音频功放+AI终端+指纹芯片",
    "sealMoney": "2.1亿"
  },
  {
    "ticker": "605058",
    "name": "澳弘电子",
    "price": "44.20",
    "pct": "+10.01%",
    "limitUpTime": "11:13",
    "boards": "首板",
    "reason": "AI算力电源PCB+高端PCB扩产+HDI板",
    "sealMoney": "2.6亿"
  },
  {
    "ticker": "001212",
    "name": "中旗新材",
    "price": "32.68",
    "pct": "+10.00%",
    "limitUpTime": "10:19",
    "boards": "3连板",
    "reason": "半导体材料+高纯石英砂+先进封装",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "603926",
    "name": "铁流股份",
    "price": "25.30",
    "pct": "+10.00%",
    "limitUpTime": "10:44",
    "boards": "2连板",
    "reason": "机器人零部件+电机轴+三季报净利增长",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "002213",
    "name": "大为股份",
    "price": "22.12",
    "pct": "+9.99%",
    "limitUpTime": "10:46",
    "boards": "首板",
    "reason": "半导体存储+存储芯片+锂矿资源",
    "sealMoney": "2.2亿"
  },
  {
    "ticker": "000823",
    "name": "超声电子",
    "price": "21.58",
    "pct": "+9.99%",
    "limitUpTime": "11:02",
    "boards": "首板",
    "reason": "PCB+高性能HDI扩产+6G印制板",
    "sealMoney": "12.1亿"
  },
  {
    "ticker": "603690",
    "name": "至纯科技",
    "price": "20.96",
    "pct": "+10.03%",
    "limitUpTime": "10:18",
    "boards": "首板",
    "reason": "半导体设备+存储芯片+在手订单",
    "sealMoney": "3.1亿"
  },
  {
    "ticker": "603933",
    "name": "睿能科技",
    "price": "17.97",
    "pct": "+9.98%",
    "limitUpTime": "09:54",
    "boards": "首板",
    "reason": "人形机器人+并购重组+工业自动化+IC分销",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "603196",
    "name": "璞源材料",
    "price": "15.39",
    "pct": "+10.01%",
    "limitUpTime": "09:38",
    "boards": "首板",
    "reason": "锂电池粘结剂+PAA粘结剂+产能扩张+服装",
    "sealMoney": "0.7亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688360",
    "name": "德马科技",
    "price": "20.35",
    "pct": "+17.09%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "300508",
    "name": "维宏股份",
    "price": "53.50",
    "pct": "+16.81%",
    "openTimes": 1,
    "turnover": "8亿"
  },
  {
    "ticker": "002472",
    "name": "双环传动",
    "price": "49.63",
    "pct": "+9.68%",
    "openTimes": 7,
    "turnover": "34亿"
  },
  {
    "ticker": "002579",
    "name": "中京电子",
    "price": "16.15",
    "pct": "+9.34%",
    "openTimes": 4,
    "turnover": "20亿"
  },
  {
    "ticker": "600793",
    "name": "宜宾纸业",
    "price": "14.84",
    "pct": "+8.08%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "002058",
    "name": "紫竹高科",
    "price": "23.23",
    "pct": "+8.00%",
    "openTimes": 2,
    "turnover": "7亿"
  },
  {
    "ticker": "603337",
    "name": "杰克科技",
    "price": "45.48",
    "pct": "+7.95%",
    "openTimes": 3,
    "turnover": "5亿"
  },
  {
    "ticker": "603400",
    "name": "华之杰",
    "price": "36.40",
    "pct": "+6.74%",
    "openTimes": 1,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-16"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 4,
    "names": [
      "兆威机电",
      "广宇集团",
      "电科芯片"
    ]
  },
  {
    "label": "3板",
    "count": 2,
    "names": [
      "中旗新材",
      "首开股份"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "6779003",
    "rankChange": 1
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "6501407",
    "rankChange": -1
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "5244043",
    "rankChange": 1
  },
  {
    "rank": 4,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "5096310",
    "rankChange": -1
  },
  {
    "rank": 5,
    "ticker": "002467",
    "name": "二六三",
    "heat": "3980102",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "3941578",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "3613531",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "603667",
    "name": "五洲新春",
    "heat": "3105586",
    "rankChange": 1
  },
  {
    "rank": 9,
    "ticker": "000888",
    "name": "峨眉山A",
    "heat": "3001533",
    "rankChange": -1
  },
  {
    "rank": 10,
    "ticker": "300502",
    "name": "新易盛",
    "heat": "2582943",
    "rankChange": 2
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "725169.7",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600797",
    "name": "浙大网新",
    "heat": "490000.8",
    "rankChange": 1
  },
  {
    "rank": 3,
    "ticker": "600171",
    "name": "上海贝岭",
    "heat": "479610.0",
    "rankChange": 4
  },
  {
    "rank": 4,
    "ticker": "603232",
    "name": "格尔软件",
    "heat": "393584.1",
    "rankChange": 38
  },
  {
    "rank": 5,
    "ticker": "300394",
    "name": "天孚通信",
    "heat": "361770.4",
    "rankChange": 8
  },
  {
    "rank": 6,
    "ticker": "002017",
    "name": "东信和平",
    "heat": "352259.3",
    "rankChange": 28
  },
  {
    "rank": 7,
    "ticker": "600126",
    "name": "杭钢股份",
    "heat": "255609.7",
    "rankChange": 6
  },
  {
    "rank": 8,
    "ticker": "603690",
    "name": "至纯科技",
    "heat": "233489.4",
    "rankChange": 359
  },
  {
    "rank": 9,
    "ticker": "603316",
    "name": "诚邦股份",
    "heat": "232252.1",
    "rankChange": 9
  },
  {
    "rank": 10,
    "ticker": "600877",
    "name": "电科芯片",
    "heat": "231408.3",
    "rankChange": 30
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "-10.01%",
    "netValue": "-3.09亿",
    "orgNet": "—",
    "hotMoneyNet": "0.97亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 2,
    "ticker": "002242",
    "name": "九阳股份",
    "pct": "-9.83%",
    "netValue": "0.69亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.43亿",
    "concepts": [
      "智能家居",
      "净水概念",
      "绿色电力"
    ]
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+1.52%",
    "netValue": "-2.20亿",
    "orgNet": "-0.83亿",
    "hotMoneyNet": "0.26亿",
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
    "pct": "-6.30%",
    "netValue": "2.59亿",
    "orgNet": "—",
    "hotMoneyNet": "3.89亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 5,
    "ticker": "600797",
    "name": "浙大网新",
    "pct": "+2.24%",
    "netValue": "-0.86亿",
    "orgNet": "—",
    "hotMoneyNet": "0.03亿",
    "concepts": [
      "云计算",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 6,
    "ticker": "000721",
    "name": "西安饮食",
    "pct": "-0.80%",
    "netValue": "-0.07亿",
    "orgNet": "0.14亿",
    "hotMoneyNet": "0.25亿",
    "concepts": [
      "职业教育",
      "预制菜",
      "国企改革"
    ]
  },
  {
    "rank": 7,
    "ticker": "002685",
    "name": "华东重机",
    "pct": "-10.01%",
    "netValue": "-2.02亿",
    "orgNet": "0.09亿",
    "hotMoneyNet": "0.07亿",
    "concepts": [
      "航运概念",
      "信创",
      "DeepSeek概念"
    ]
  },
  {
    "rank": 8,
    "ticker": "000888",
    "name": "峨眉山A",
    "pct": "+5.85%",
    "netValue": "-1.85亿",
    "orgNet": "0.17亿",
    "hotMoneyNet": "-1.53亿",
    "concepts": [
      "旅游概念",
      "冰雪产业",
      "啤酒概念"
    ]
  },
  {
    "rank": 9,
    "ticker": "002467",
    "name": "二六三",
    "pct": "+6.22%",
    "netValue": "2.23亿",
    "orgNet": "0.03亿",
    "hotMoneyNet": "0.59亿",
    "concepts": [
      "云办公",
      "Web3.0",
      "智慧政务"
    ]
  },
  {
    "rank": 12,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "-9.97%",
    "netValue": "-2.34亿",
    "orgNet": "-1.72亿",
    "hotMoneyNet": "0.23亿",
    "concepts": [
      "无人零售",
      "空气能热泵",
      "冰雪产业"
    ]
  }
]
