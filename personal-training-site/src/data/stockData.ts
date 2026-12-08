// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-08 收盘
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
  "updatedAt": "2026-12-08 收盘",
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
    "value": "3,639.59",
    "change": "+38.97",
    "changePct": "+1.08%",
    "trend": [
      3476.47,
      3476.88,
      3606.49,
      3674.49,
      3653.22,
      3667.76,
      3664.02,
      3618.69,
      3600.62,
      3639.59
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "4,013.84",
    "change": "+19.73",
    "changePct": "+0.49%",
    "trend": [
      3898.24,
      3900.55,
      4063.06,
      4114.32,
      4082.27,
      4076.09,
      4059.93,
      4005.79,
      3994.11,
      4013.84
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,523.39",
    "change": "+168.45",
    "changePct": "+2.65%",
    "trend": [
      5890.41,
      5863.34,
      6313.63,
      6572.73,
      6496.36,
      6572.84,
      6594.31,
      6415.04,
      6354.94,
      6523.39
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,175.06",
    "change": "+194.81",
    "changePct": "+3.26%",
    "trend": [
      5541.55,
      5531.84,
      5982.91,
      6265.01,
      6195.44,
      6281.69,
      6315.79,
      6070,
      5980.25,
      6175.06
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,335.84",
    "change": "+34.77",
    "changePct": "+1.51%",
    "trend": [
      2183.584,
      2189.823,
      2443.964,
      2542.182,
      2469.092,
      2484.3,
      2464.506,
      2354.088,
      2301.073,
      2335.843
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,366.16",
    "change": "+37.79",
    "changePct": "+2.84%",
    "trend": [
      1186.14,
      1169.99,
      1346.25,
      1422,
      1371.68,
      1397.74,
      1383.2,
      1361.08,
      1328.37,
      1366.16
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,768.18",
    "change": "+168.94",
    "changePct": "+1.59%",
    "trend": [
      10086.355,
      10084.044,
      10814.019,
      11153.736,
      11001.459,
      11062.434,
      11035.204,
      10701.059,
      10599.238,
      10768.175
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.088",
    "changePct": "+0.62%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.559",
    "changePct": "+2.76%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.515",
    "changePct": "+3.50%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.448",
    "changePct": "+3.35%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.350",
    "changePct": "+1.29%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.825",
    "changePct": "+3.25%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.412",
    "changePct": "+2.74%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.900",
    "changePct": "-0.77%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.442",
    "changePct": "+0.91%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.569",
    "changePct": "+0.64%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "+4.78%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "+3.07%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+1.14%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-0.67%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "+3.75%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "+1.52%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.56万亿",
    "state": "1.56万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "7431亿",
    "state": "占两市 47.7%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "8146亿",
    "state": "占两市 52.3%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3656亿",
    "state": "占深市 44.9%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-08",
  "limitUpCount": 110,
  "limitBreakCount": 25,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "603893",
    "name": "瑞芯微",
    "price": "243.06",
    "pct": "+10.00%",
    "limitUpTime": "11:01",
    "boards": "首板",
    "reason": "端侧AI+协处理器+AIoT产品",
    "sealMoney": "1.8亿"
  },
  {
    "ticker": "688787",
    "name": "海天瑞声",
    "price": "111.52",
    "pct": "+20.00%",
    "limitUpTime": "11:11",
    "boards": "首板",
    "reason": "具身智能数据+人形机器人+AI训练数据",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "300695",
    "name": "兆丰股份",
    "price": "68.46",
    "pct": "+20.00%",
    "limitUpTime": "10:00",
    "boards": "首板",
    "reason": "人形机器人+机器人丝杠+汽车零部件",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "603009",
    "name": "北特科技",
    "price": "67.65",
    "pct": "+10.00%",
    "limitUpTime": "10:58",
    "boards": "首板",
    "reason": "人形机器人丝杠+昆山基地投产+汽车零部件",
    "sealMoney": "1.5亿"
  },
  {
    "ticker": "001306",
    "name": "夏厦精密",
    "price": "63.07",
    "pct": "+9.99%",
    "limitUpTime": "14:35",
    "boards": "2连板",
    "reason": "人形机器人+丝杠模组+小模数齿轮",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "002897",
    "name": "意华股份",
    "price": "52.59",
    "pct": "+10.00%",
    "limitUpTime": "09:45",
    "boards": "首板",
    "reason": "铜缆高速连接+高速连接器+液冷送样",
    "sealMoney": "1.1亿"
  },
  {
    "ticker": "001280",
    "name": "中国铀业",
    "price": "51.27",
    "pct": "+10.00%",
    "limitUpTime": "10:32",
    "boards": "首板",
    "reason": "天然铀+铀矿产能+国企改革",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "603040",
    "name": "新坐标",
    "price": "43.80",
    "pct": "+9.99%",
    "limitUpTime": "11:14",
    "boards": "2连板",
    "reason": "机器人丝杠+冷精密成形+汽车零部件",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "688449",
    "name": "联芸科技",
    "price": "42.00",
    "pct": "+20.00%",
    "limitUpTime": "14:26",
    "boards": "首板",
    "reason": "存储主控+股份回购+企业级SSD送样",
    "sealMoney": "0.4亿"
  },
  {
    "ticker": "002338",
    "name": "奥普光电",
    "price": "40.77",
    "pct": "+10.01%",
    "limitUpTime": "10:01",
    "boards": "首板",
    "reason": "长春光机所背景+光栅传感器+机器人",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "001337",
    "name": "四川黄金",
    "price": "37.37",
    "pct": "+10.01%",
    "limitUpTime": "10:06",
    "boards": "首板",
    "reason": "黄金采选+金铜矿探矿权+四川国资",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "001223",
    "name": "欧克科技",
    "price": "35.55",
    "pct": "+9.99%",
    "limitUpTime": "13:58",
    "boards": "首板",
    "reason": "PCB设备+PI膜+生活用纸装备",
    "sealMoney": "0.2亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688286",
    "name": "敏芯股份",
    "price": "58.84",
    "pct": "+18.39%",
    "openTimes": 3,
    "turnover": "8亿"
  },
  {
    "ticker": "688290",
    "name": "景业智能",
    "price": "51.78",
    "pct": "+18.38%",
    "openTimes": 2,
    "turnover": "2亿"
  },
  {
    "ticker": "688636",
    "name": "智明达",
    "price": "26.63",
    "pct": "+16.19%",
    "openTimes": 1,
    "turnover": "9亿"
  },
  {
    "ticker": "688071",
    "name": "华依科技",
    "price": "35.60",
    "pct": "+14.73%",
    "openTimes": 1,
    "turnover": "5亿"
  },
  {
    "ticker": "300892",
    "name": "品渥食品",
    "price": "21.49",
    "pct": "+13.70%",
    "openTimes": 2,
    "turnover": "3亿"
  },
  {
    "ticker": "002848",
    "name": "高斯贝尔",
    "price": "13.43",
    "pct": "+9.81%",
    "openTimes": 12,
    "turnover": "3亿"
  },
  {
    "ticker": "000595",
    "name": "新能股份",
    "price": "5.02",
    "pct": "+8.42%",
    "openTimes": 1,
    "turnover": "3亿"
  },
  {
    "ticker": "603819",
    "name": "神力股份",
    "price": "12.69",
    "pct": "+8.37%",
    "openTimes": 3,
    "turnover": "1亿"
  }
]

export const ladderDate: string | null = "2026-12-08"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 9,
    "names": [
      "中央商场",
      "会稽山",
      "华翔股份"
    ]
  },
  {
    "label": "3板",
    "count": 3,
    "names": [
      "华立股份",
      "捷荣技术",
      "长虹美菱"
    ]
  },
  {
    "label": "4板",
    "count": 1,
    "names": [
      "电科网安"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "7463398",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "6891329",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "6070813",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "5480515",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "5060157",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4845334",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "3211555",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "000536",
    "name": "华映科技",
    "heat": "2996152",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "000062",
    "name": "深圳华强",
    "heat": "2803800",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002131",
    "name": "利欧股份",
    "heat": "2618256",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "002131",
    "name": "利欧股份",
    "heat": "7045.3",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "4301.9",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002456",
    "name": "欧菲光",
    "heat": "4251.7",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "600460",
    "name": "士兰微",
    "heat": "2950.0",
    "rankChange": 1
  },
  {
    "rank": 5,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "2829.2",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "000547",
    "name": "航天发展",
    "heat": "2583.5",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "2421.5",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "000678",
    "name": "襄阳轴承",
    "heat": "2413.7",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "300809",
    "name": "华辰装备",
    "heat": "2390.5",
    "rankChange": 4
  },
  {
    "rank": 10,
    "ticker": "000525",
    "name": "红太阳",
    "heat": "2235.4",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "+4.49%",
    "netValue": "3.34亿",
    "orgNet": "—",
    "hotMoneyNet": "2.32亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+9.98%",
    "netValue": "1.17亿",
    "orgNet": "-0.23亿",
    "hotMoneyNet": "—",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 4,
    "ticker": "002261",
    "name": "拓维信息",
    "pct": "+7.76%",
    "netValue": "4.18亿",
    "orgNet": "-0.49亿",
    "hotMoneyNet": "1.48亿",
    "concepts": [
      "华为昇腾",
      "华为欧拉",
      "华为海思概念股"
    ]
  },
  {
    "rank": 8,
    "ticker": "002131",
    "name": "利欧股份",
    "pct": "+9.95%",
    "netValue": "3.50亿",
    "orgNet": "-0.23亿",
    "hotMoneyNet": "1.72亿",
    "concepts": [
      "快手概念",
      "小红书概念",
      "AI视频"
    ]
  },
  {
    "rank": 9,
    "ticker": "000536",
    "name": "华映科技",
    "pct": "+2.75%",
    "netValue": "-0.73亿",
    "orgNet": "0.29亿",
    "hotMoneyNet": "0.13亿",
    "concepts": [
      "国企改革",
      "华为概念",
      "福建自贸区"
    ]
  },
  {
    "rank": 11,
    "ticker": "002579",
    "name": "中京电子",
    "pct": "-1.47%",
    "netValue": "0.54亿",
    "orgNet": "0.66亿",
    "hotMoneyNet": "-0.00亿",
    "concepts": [
      "PCB概念",
      "MiniLED",
      "共封装光学(CPO)"
    ]
  },
  {
    "rank": 13,
    "ticker": "002268",
    "name": "电科网安",
    "pct": "+10.00%",
    "netValue": "0.86亿",
    "orgNet": "0.78亿",
    "hotMoneyNet": "0.73亿",
    "concepts": [
      "数字货币",
      "财税数字化",
      "跨境支付(CIPS)"
    ]
  },
  {
    "rank": 15,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "-8.55%",
    "netValue": "0.25亿",
    "orgNet": "-0.03亿",
    "hotMoneyNet": "0.38亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 17,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "+4.32%",
    "netValue": "-0.11亿",
    "orgNet": "-0.37亿",
    "hotMoneyNet": "-0.22亿",
    "concepts": [
      "云计算",
      "信创",
      "算力租赁"
    ]
  },
  {
    "rank": 19,
    "ticker": "300324",
    "name": "旋极信息",
    "pct": "+9.02%",
    "netValue": "0.59亿",
    "orgNet": "0.08亿",
    "hotMoneyNet": "0.20亿",
    "concepts": [
      "算力租赁",
      "云游戏",
      "财税数字化"
    ]
  }
]
