// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-09 收盘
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
  "updatedAt": "2026-12-09 收盘",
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
    "value": "3,635.07",
    "change": "-4.52",
    "changePct": "-0.12%",
    "trend": [
      3476.88,
      3606.49,
      3674.49,
      3653.22,
      3667.76,
      3664.02,
      3618.69,
      3600.62,
      3639.59,
      3635.07
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,995.85",
    "change": "-17.99",
    "changePct": "-0.45%",
    "trend": [
      3900.55,
      4063.06,
      4114.32,
      4082.27,
      4076.09,
      4059.93,
      4005.79,
      3994.11,
      4013.84,
      3995.85
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,494.16",
    "change": "-29.23",
    "changePct": "-0.45%",
    "trend": [
      5863.34,
      6313.63,
      6572.73,
      6496.36,
      6572.84,
      6594.31,
      6415.04,
      6354.94,
      6523.39,
      6494.16
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "6,115.92",
    "change": "-59.14",
    "changePct": "-0.96%",
    "trend": [
      5531.84,
      5982.91,
      6265.01,
      6195.44,
      6281.69,
      6315.79,
      6070,
      5980.25,
      6175.06,
      6115.92
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,304.29",
    "change": "-31.55",
    "changePct": "-1.35%",
    "trend": [
      2189.823,
      2443.964,
      2542.182,
      2469.092,
      2484.3,
      2464.506,
      2354.088,
      2301.073,
      2335.843,
      2304.291
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,381.00",
    "change": "+14.84",
    "changePct": "+1.09%",
    "trend": [
      1169.99,
      1346.25,
      1422,
      1371.68,
      1397.74,
      1383.2,
      1361.08,
      1328.37,
      1366.16,
      1381
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,667.45",
    "change": "-100.72",
    "changePct": "-0.94%",
    "trend": [
      10084.044,
      10814.019,
      11153.736,
      11001.459,
      11062.434,
      11035.204,
      10701.059,
      10599.238,
      10768.175,
      10667.451
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.069",
    "changePct": "-0.46%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.532",
    "changePct": "-0.41%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.491",
    "changePct": "-0.95%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.463",
    "changePct": "+1.04%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.320",
    "changePct": "-1.28%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.827",
    "changePct": "+0.24%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.404",
    "changePct": "-1.94%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.897",
    "changePct": "-0.33%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.437",
    "changePct": "-1.13%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.552",
    "changePct": "-1.08%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-0.32%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-1.13%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "-0.68%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "-1.45%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-1.00%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.54%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.42万亿",
    "state": "1.42万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "6859亿",
    "state": "占两市 48.2%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "7359亿",
    "state": "占两市 51.8%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3248亿",
    "state": "占深市 44.1%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-09",
  "limitUpCount": 55,
  "limitBreakCount": 21,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "603929",
    "name": "亚翔集成",
    "price": "93.37",
    "pct": "+10.00%",
    "limitUpTime": "11:17",
    "boards": "首板",
    "reason": "半导体洁净室+新加坡项目+中证A500调入",
    "sealMoney": "1.0亿"
  },
  {
    "ticker": "003033",
    "name": "征和工业",
    "price": "83.08",
    "pct": "+10.00%",
    "limitUpTime": "09:41",
    "boards": "首板",
    "reason": "灵巧手+人形机器人+拟收购酷尔芯",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "301252",
    "name": "同星科技",
    "price": "52.63",
    "pct": "+20.00%",
    "limitUpTime": "09:49",
    "boards": "首板",
    "reason": "人形机器人+液冷服务器+可转债受理",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "603040",
    "name": "新坐标",
    "price": "48.18",
    "pct": "+10.00%",
    "limitUpTime": "09:57",
    "boards": "3连板",
    "reason": "机器人丝杠+冷精密成形+汽车零部件",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "603179",
    "name": "新泉股份",
    "price": "47.39",
    "pct": "+10.00%",
    "limitUpTime": "14:19",
    "boards": "首板",
    "reason": "机器人零部件+汽车饰件+座椅业务",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "002338",
    "name": "奥普光电",
    "price": "44.85",
    "pct": "+10.01%",
    "limitUpTime": "09:30",
    "boards": "2连板",
    "reason": "高端装备智能制造园区+长春光机所背景+光栅传感器+机器人",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "688698",
    "name": "伟创电气",
    "price": "43.92",
    "pct": "+20.00%",
    "limitUpTime": "10:08",
    "boards": "首板",
    "reason": "人形机器人+具身智能+工业自动化",
    "sealMoney": "0.1亿"
  },
  {
    "ticker": "603418",
    "name": "友升股份",
    "price": "41.77",
    "pct": "+10.01%",
    "limitUpTime": "13:44",
    "boards": "首板",
    "reason": "人形机器人+汽车轻量化+特斯拉客户",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "603203",
    "name": "快克智能",
    "price": "37.60",
    "pct": "+10.01%",
    "limitUpTime": "09:42",
    "boards": "首板",
    "reason": "光模块检测+先进封装+精密焊接",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "603955",
    "name": "灵动股份",
    "price": "32.33",
    "pct": "+10.00%",
    "limitUpTime": "13:31",
    "boards": "首板",
    "reason": "宠物经济+机器人+文旅+证券简称变更",
    "sealMoney": "0.2亿"
  },
  {
    "ticker": "001255",
    "name": "博菲电气",
    "price": "30.69",
    "pct": "+10.00%",
    "limitUpTime": "09:33",
    "boards": "首板",
    "reason": "绝缘材料+核电+股份回购",
    "sealMoney": "4.2亿"
  },
  {
    "ticker": "002164",
    "name": "宁波东力",
    "price": "27.59",
    "pct": "+10.01%",
    "limitUpTime": "09:46",
    "boards": "2连板",
    "reason": "精密减速器+人形机器人+尼得科合作",
    "sealMoney": "0.7亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "688371",
    "name": "菲沃泰",
    "price": "21.93",
    "pct": "+13.04%",
    "openTimes": 2,
    "turnover": "6亿"
  },
  {
    "ticker": "603270",
    "name": "金帝股份",
    "price": "32.22",
    "pct": "+9.89%",
    "openTimes": 13,
    "turnover": "7亿"
  },
  {
    "ticker": "603051",
    "name": "鹿山新材",
    "price": "29.10",
    "pct": "+8.50%",
    "openTimes": 16,
    "turnover": "11亿"
  },
  {
    "ticker": "002868",
    "name": "绿康生化",
    "price": "21.51",
    "pct": "+7.82%",
    "openTimes": 3,
    "turnover": "3亿"
  },
  {
    "ticker": "600895",
    "name": "张江高科",
    "price": "30.02",
    "pct": "+7.21%",
    "openTimes": 1,
    "turnover": "29亿"
  },
  {
    "ticker": "002692",
    "name": "远程股份",
    "price": "3.95",
    "pct": "+7.05%",
    "openTimes": 2,
    "turnover": "4亿"
  },
  {
    "ticker": "002520",
    "name": "日发精机",
    "price": "7.10",
    "pct": "+6.61%",
    "openTimes": 2,
    "turnover": "10亿"
  },
  {
    "ticker": "000720",
    "name": "新能泰山",
    "price": "3.19",
    "pct": "+6.33%",
    "openTimes": 1,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-09"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 10,
    "names": [
      "二六三",
      "卧龙新能",
      "奥普光电"
    ]
  },
  {
    "label": "3板",
    "count": 3,
    "names": [
      "会稽山",
      "新坐标",
      "西安饮食"
    ]
  },
  {
    "label": "4板",
    "count": 1,
    "names": [
      "长虹美菱"
    ]
  },
  {
    "label": "5板",
    "count": 1,
    "names": [
      "电科网安"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "7066318",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "6229603",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "5806842",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "5344308",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "5315500",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "5133754",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002131",
    "name": "利欧股份",
    "heat": "4998066",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "4369626",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "4285690",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002642",
    "name": "荣联科技",
    "heat": "3562129",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "13033.8",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "7273.4",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "300386",
    "name": "飞天诚信",
    "heat": "6266.3",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000555",
    "name": "神州信息",
    "heat": "6110.3",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "600198",
    "name": "大唐电信",
    "heat": "4897.0",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002456",
    "name": "欧菲光",
    "heat": "4864.8",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "002017",
    "name": "东信和平",
    "heat": "4705.8",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "000592",
    "name": "平潭发展",
    "heat": "4531.8",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "600654",
    "name": "中安科",
    "heat": "4300.2",
    "rankChange": 2
  },
  {
    "rank": 10,
    "ticker": "002076",
    "name": "星光股份",
    "heat": "3860.3",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+5.99%",
    "netValue": "-2.29亿",
    "orgNet": "—",
    "hotMoneyNet": "0.19亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 2,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "-4.23%",
    "netValue": "-7.78亿",
    "orgNet": "—",
    "hotMoneyNet": "-1.51亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 5,
    "ticker": "600839",
    "name": "四川长虹",
    "pct": "-10.02%",
    "netValue": "-2.62亿",
    "orgNet": "—",
    "hotMoneyNet": "-0.07亿",
    "concepts": [
      "信创",
      "华为欧拉",
      "财税数字化"
    ]
  },
  {
    "rank": 6,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "+3.58%",
    "netValue": "-0.06亿",
    "orgNet": "-0.46亿",
    "hotMoneyNet": "0.20亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 8,
    "ticker": "002268",
    "name": "电科网安",
    "pct": "+10.02%",
    "netValue": "1.15亿",
    "orgNet": "-0.61亿",
    "hotMoneyNet": "1.27亿",
    "concepts": [
      "数字货币",
      "财税数字化",
      "跨境支付(CIPS)"
    ]
  },
  {
    "rank": 10,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "-3.17%",
    "netValue": "-1.09亿",
    "orgNet": "-0.17亿",
    "hotMoneyNet": "0.05亿",
    "concepts": [
      "云计算",
      "信创",
      "算力租赁"
    ]
  },
  {
    "rank": 11,
    "ticker": "000555",
    "name": "神州信息",
    "pct": "+9.99%",
    "netValue": "2.15亿",
    "orgNet": "-0.80亿",
    "hotMoneyNet": "1.34亿",
    "concepts": [
      "数字货币",
      "华为鲲鹏",
      "财税数字化"
    ]
  },
  {
    "rank": 12,
    "ticker": "000521",
    "name": "长虹美菱",
    "pct": "+10.05%",
    "netValue": "-1.72亿",
    "orgNet": "-0.27亿",
    "hotMoneyNet": "—",
    "concepts": [
      "冷链物流",
      "净水概念",
      "高股息精选"
    ]
  },
  {
    "rank": 13,
    "ticker": "002456",
    "name": "欧菲光",
    "pct": "+10.03%",
    "netValue": "0.90亿",
    "orgNet": "-0.22亿",
    "hotMoneyNet": "-0.02亿",
    "concepts": [
      "虚拟现实",
      "星闪概念",
      "MR(混合现实)"
    ]
  },
  {
    "rank": 14,
    "ticker": "000536",
    "name": "华映科技",
    "pct": "-10.02%",
    "netValue": "-1.15亿",
    "orgNet": "-0.56亿",
    "hotMoneyNet": "0.15亿",
    "concepts": [
      "国企改革",
      "华为概念",
      "福建自贸区"
    ]
  }
]
