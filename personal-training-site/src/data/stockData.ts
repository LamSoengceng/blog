// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-03 收盘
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
  "updatedAt": "2026-12-03 收盘",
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
    "value": "3,664.02",
    "change": "-3.74",
    "changePct": "-0.10%",
    "trend": [
      3533.79,
      3538.95,
      3548.37,
      3476.47,
      3476.88,
      3606.49,
      3674.49,
      3653.22,
      3667.76,
      3664.02
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "4,059.93",
    "change": "-16.16",
    "changePct": "-0.40%",
    "trend": [
      3954.57,
      3958.29,
      3963.82,
      3898.24,
      3900.55,
      4063.06,
      4114.32,
      4082.27,
      4076.09,
      4059.93
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,594.31",
    "change": "+21.47",
    "changePct": "+0.33%",
    "trend": [
      6006.08,
      6128.99,
      6112.43,
      5890.41,
      5863.34,
      6313.63,
      6572.73,
      6496.36,
      6572.84,
      6594.31
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,315.79",
    "change": "+34.10",
    "changePct": "+0.54%",
    "trend": [
      5648.63,
      5812.32,
      5799.01,
      5541.55,
      5531.84,
      5982.91,
      6265.01,
      6195.44,
      6281.69,
      6315.79
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,464.51",
    "change": "-19.79",
    "changePct": "-0.80%",
    "trend": [
      2212.127,
      2280.204,
      2278.994,
      2183.584,
      2189.823,
      2443.964,
      2542.182,
      2469.092,
      2484.3,
      2464.506
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,383.20",
    "change": "-14.54",
    "changePct": "-1.04%",
    "trend": [
      1231.09,
      1227.89,
      1250.09,
      1186.14,
      1169.99,
      1346.25,
      1422,
      1371.68,
      1397.74,
      1383.2
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "11,035.20",
    "change": "-27.23",
    "changePct": "-0.25%",
    "trend": [
      10256.389,
      10454.37,
      10423.603,
      10086.355,
      10084.044,
      10814.019,
      11153.736,
      11001.459,
      11062.434,
      11035.204
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.129",
    "changePct": "-0.53%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.639",
    "changePct": "+0.51%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.570",
    "changePct": "+0.71%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.459",
    "changePct": "-1.22%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.479",
    "changePct": "-0.84%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.841",
    "changePct": "-1.41%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.450",
    "changePct": "-0.44%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.900",
    "changePct": "-0.33%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.440",
    "changePct": "-0.45%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.604",
    "changePct": "+1.01%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-0.39%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+0.37%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+0.18%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-0.62%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+0.73%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+0.26%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.63万亿",
    "state": "1.63万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "7287亿",
    "state": "占两市 44.8%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "8996亿",
    "state": "占两市 55.2%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "4281亿",
    "state": "占深市 47.6%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-03",
  "limitUpCount": 91,
  "limitBreakCount": 27,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "688027",
    "name": "国盾量子",
    "price": "413.06",
    "pct": "+20.00%",
    "limitUpTime": "14:17",
    "boards": "首板",
    "reason": "量子通信+量子计算+国家标准试点",
    "sealMoney": "1.4亿"
  },
  {
    "ticker": "688146",
    "name": "中船特气",
    "price": "179.76",
    "pct": "+20.00%",
    "limitUpTime": "10:19",
    "boards": "首板",
    "reason": "六氟化钨+存储芯片+半导体材料",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "605289",
    "name": "罗曼股份",
    "price": "60.56",
    "pct": "+10.01%",
    "limitUpTime": "09:30",
    "boards": "首板",
    "reason": "AI算力+算力设备+三季报增长",
    "sealMoney": "1.2亿"
  },
  {
    "ticker": "605198",
    "name": "安德利",
    "price": "48.15",
    "pct": "+10.01%",
    "limitUpTime": "10:08",
    "boards": "首板",
    "reason": "覆铜板+回购+浓缩果汁",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "688489",
    "name": "三未信安",
    "price": "41.34",
    "pct": "+20.00%",
    "limitUpTime": "13:01",
    "boards": "首板",
    "reason": "抗量子密码+网络安全+人形机器人",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "003007",
    "name": "直真科技",
    "price": "40.70",
    "pct": "+10.00%",
    "limitUpTime": "10:47",
    "boards": "2连板",
    "reason": "算力租赁+华为昇腾+算力调度",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "002046",
    "name": "国机精工",
    "price": "38.94",
    "pct": "+10.00%",
    "limitUpTime": "09:39",
    "boards": "首板",
    "reason": "机器人轴承+金刚石散热+航天轴承",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "002971",
    "name": "和远气体",
    "price": "37.27",
    "pct": "+10.01%",
    "limitUpTime": "10:19",
    "boards": "首板",
    "reason": "氟化工+电子特气+中期分红",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "600378",
    "name": "昊华科技",
    "price": "35.22",
    "pct": "+9.99%",
    "limitUpTime": "09:25",
    "boards": "首板",
    "reason": "六氟化钨涨价+电子特气+AI液冷",
    "sealMoney": "4.7亿"
  },
  {
    "ticker": "001223",
    "name": "欧克科技",
    "price": "33.53",
    "pct": "+10.01%",
    "limitUpTime": "09:34",
    "boards": "首板",
    "reason": "PCB设备+PI膜+生活用纸装备",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "603823",
    "name": "百合花",
    "price": "33.12",
    "pct": "+10.00%",
    "limitUpTime": "10:42",
    "boards": "首板",
    "reason": "光刻胶+有机颜料+化工",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "001358",
    "name": "兴欣新材",
    "price": "33.06",
    "pct": "+10.02%",
    "limitUpTime": "11:10",
    "boards": "首板",
    "reason": "光刻胶+电子化学品项目+回购",
    "sealMoney": "1.1亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688262",
    "name": "国芯科技",
    "price": "29.69",
    "pct": "+17.91%",
    "openTimes": 2,
    "turnover": "12亿"
  },
  {
    "ticker": "300579",
    "name": "数字认证",
    "price": "30.20",
    "pct": "+16.02%",
    "openTimes": 1,
    "turnover": "12亿"
  },
  {
    "ticker": "300572",
    "name": "安车检测",
    "price": "24.75",
    "pct": "+13.43%",
    "openTimes": 18,
    "turnover": "6亿"
  },
  {
    "ticker": "300722",
    "name": "新余国科",
    "price": "22.17",
    "pct": "+12.77%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "603001",
    "name": "奥康国际",
    "price": "8.90",
    "pct": "+9.07%",
    "openTimes": 3,
    "turnover": "2亿"
  },
  {
    "ticker": "000034",
    "name": "神州数码",
    "price": "28.33",
    "pct": "+8.25%",
    "openTimes": 6,
    "turnover": "65亿"
  },
  {
    "ticker": "600356",
    "name": "恒丰纸业",
    "price": "10.16",
    "pct": "+8.09%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "600895",
    "name": "张江高科",
    "price": "28.56",
    "pct": "+7.86%",
    "openTimes": 2,
    "turnover": "27亿"
  }
]

export const ladderDate: string | null = "2026-12-03"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 12,
    "names": [
      "东华软件",
      "先锋电子",
      "华映科技"
    ]
  },
  {
    "label": "3板",
    "count": 1,
    "names": [
      "红太阳"
    ]
  },
  {
    "label": "6板",
    "count": 1,
    "names": [
      "常山北明"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "8341101",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "7245076",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "7179718",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "5842790",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "4376497",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002579",
    "name": "中京电子",
    "heat": "4094189",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "3636822",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "600722",
    "name": "金牛化工",
    "heat": "3321004",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "002226",
    "name": "江南化工",
    "heat": "3187611",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "000530",
    "name": "冰山冷热",
    "heat": "3093135",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002226",
    "name": "江南化工",
    "heat": "102147.8",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "84312.8",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "600722",
    "name": "金牛化工",
    "heat": "72831.3",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002246",
    "name": "北化股份",
    "heat": "56441.2",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "002407",
    "name": "多氟多",
    "heat": "54027.7",
    "rankChange": 1
  },
  {
    "rank": 6,
    "ticker": "002131",
    "name": "利欧股份",
    "heat": "53549.2",
    "rankChange": 6
  },
  {
    "rank": 7,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "42406.9",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "688146",
    "name": "中船特气",
    "heat": "41935.8",
    "rankChange": 4
  },
  {
    "rank": 9,
    "ticker": "688027",
    "name": "国盾量子",
    "heat": "33371.8",
    "rankChange": 26
  },
  {
    "rank": 10,
    "ticker": "300520",
    "name": "科大国创",
    "heat": "33047.8",
    "rankChange": 18
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "+10.00%",
    "netValue": "1.65亿",
    "orgNet": "—",
    "hotMoneyNet": "2.56亿",
    "concepts": [
      "东数西算(算力)",
      "云计算",
      "网络安全"
    ]
  },
  {
    "rank": 3,
    "ticker": "002261",
    "name": "拓维信息",
    "pct": "+10.00%",
    "netValue": "3.58亿",
    "orgNet": "1.59亿",
    "hotMoneyNet": "-0.86亿",
    "concepts": [
      "华为昇腾",
      "华为欧拉",
      "华为海思概念股"
    ]
  },
  {
    "rank": 4,
    "ticker": "000158",
    "name": "常山北明",
    "pct": "+10.01%",
    "netValue": "0.92亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.12亿",
    "concepts": [
      "华为昇腾",
      "华为盘古",
      "算力租赁"
    ]
  },
  {
    "rank": 6,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+10.12%",
    "netValue": "1.48亿",
    "orgNet": "0.45亿",
    "hotMoneyNet": "0.26亿",
    "concepts": [
      "幽门螺杆菌概念",
      "猴痘概念",
      "预制菜"
    ]
  },
  {
    "rank": 9,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "+10.01%",
    "netValue": "-1.07亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.89亿",
    "concepts": [
      "信创",
      "云计算",
      "算力租赁"
    ]
  },
  {
    "rank": 10,
    "ticker": "002281",
    "name": "光迅科技",
    "pct": "+10.00%",
    "netValue": "3.03亿",
    "orgNet": "0.51亿",
    "hotMoneyNet": "0.53亿",
    "concepts": [
      "F5G概念",
      "共封装光学(CPO)",
      "光纤概念"
    ]
  },
  {
    "rank": 11,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+9.99%",
    "netValue": "-0.15亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.27亿",
    "concepts": [
      "区块链",
      "智慧政务",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 13,
    "ticker": "000716",
    "name": "黑芝麻",
    "pct": "+10.08%",
    "netValue": "0.63亿",
    "orgNet": "-0.28亿",
    "hotMoneyNet": "0.19亿",
    "concepts": [
      "网红经济",
      "农业种植",
      "粮食概念"
    ]
  },
  {
    "rank": 14,
    "ticker": "000889",
    "name": "中嘉博创",
    "pct": "+2.66%",
    "netValue": "-0.59亿",
    "orgNet": "-0.03亿",
    "hotMoneyNet": "-1.29亿",
    "concepts": [
      "阿里巴巴概念",
      "腾讯概念",
      "算力租赁"
    ]
  },
  {
    "rank": 20,
    "ticker": "000062",
    "name": "深圳华强",
    "pct": "+10.02%",
    "netValue": "1.81亿",
    "orgNet": "1.15亿",
    "hotMoneyNet": "0.00亿",
    "concepts": [
      "华为海思概念股",
      "芯片概念",
      "华为昇腾"
    ]
  }
]
