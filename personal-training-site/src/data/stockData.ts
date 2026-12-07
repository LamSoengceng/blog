// 本文件由 scripts/generateStockData.mjs 自动生成，请勿手改。
// 数据源: hithink-finance（同花顺金融数据服务），数据日期: 2026-12-07 收盘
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
  "updatedAt": "2026-12-07 收盘",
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
    "value": "3,600.62",
    "change": "-18.07",
    "changePct": "-0.50%",
    "trend": [
      3548.37,
      3476.47,
      3476.88,
      3606.49,
      3674.49,
      3653.22,
      3667.76,
      3664.02,
      3618.69,
      3600.62
    ]
  },
  {
    "name": "沪深300",
    "symbol": "000300.SH",
    "region": "核心资产",
    "value": "3,994.11",
    "change": "-11.68",
    "changePct": "-0.29%",
    "trend": [
      3963.82,
      3898.24,
      3900.55,
      4063.06,
      4114.32,
      4082.27,
      4076.09,
      4059.93,
      4005.79,
      3994.11
    ]
  },
  {
    "name": "中证500",
    "symbol": "000905.SH",
    "region": "中盘成长",
    "value": "6,354.94",
    "change": "-60.10",
    "changePct": "-0.94%",
    "trend": [
      6112.43,
      5890.41,
      5863.34,
      6313.63,
      6572.73,
      6496.36,
      6572.84,
      6594.31,
      6415.04,
      6354.94
    ]
  },
  {
    "name": "中证1000",
    "symbol": "000852.SH",
    "region": "小盘弹性",
    "value": "5,980.25",
    "change": "-89.75",
    "changePct": "-1.48%",
    "trend": [
      5799.01,
      5541.55,
      5531.84,
      5982.91,
      6265.01,
      6195.44,
      6281.69,
      6315.79,
      6070,
      5980.25
    ]
  },
  {
    "name": "创业板指",
    "symbol": "399006.SZ",
    "region": "成长风格",
    "value": "2,301.07",
    "change": "-53.02",
    "changePct": "-2.25%",
    "trend": [
      2278.994,
      2183.584,
      2189.823,
      2443.964,
      2542.182,
      2469.092,
      2484.3,
      2464.506,
      2354.088,
      2301.073
    ]
  },
  {
    "name": "科创50",
    "symbol": "000688.SH",
    "region": "硬科技",
    "value": "1,328.37",
    "change": "-32.71",
    "changePct": "-2.40%",
    "trend": [
      1250.09,
      1186.14,
      1169.99,
      1346.25,
      1422,
      1371.68,
      1397.74,
      1383.2,
      1361.08,
      1328.37
    ]
  },
  {
    "name": "深证成指",
    "symbol": "399001.SZ",
    "region": "深市主板",
    "value": "10,599.24",
    "change": "-101.82",
    "changePct": "-0.95%",
    "trend": [
      10423.603,
      10086.355,
      10084.044,
      10814.019,
      11153.736,
      11001.459,
      11062.434,
      11035.204,
      10701.059,
      10599.238
    ]
  }
]

export const watchlist: WatchItem[] = [
  {
    "symbol": "510300",
    "name": "沪深300ETF",
    "category": "核心仓",
    "price": "4.063",
    "changePct": "-0.42%",
    "note": "用于观察大盘核心资产，不等同于买入建议。"
  },
  {
    "symbol": "510500",
    "name": "中证500ETF",
    "category": "中盘",
    "price": "6.383",
    "changePct": "-0.96%",
    "note": "适合作为中盘景气和市场广度的观察锚。"
  },
  {
    "symbol": "512100",
    "name": "中证1000ETF",
    "category": "小盘",
    "price": "2.430",
    "changePct": "-1.46%",
    "note": "波动弹性高，50w 账户要限制仓位拥挤。"
  },
  {
    "symbol": "588000",
    "name": "科创50ETF",
    "category": "硬科技",
    "price": "1.401",
    "changePct": "-2.84%",
    "note": "关注半导体、AI、创新药等成长估值修复。"
  },
  {
    "symbol": "159915",
    "name": "创业板ETF",
    "category": "成长",
    "price": "2.320",
    "changePct": "-2.11%",
    "note": "和风险偏好、美债利率、成长股情绪联动更强。"
  },
  {
    "symbol": "512480",
    "name": "半导体ETF",
    "category": "行业主题",
    "price": "0.799",
    "changePct": "-2.68%",
    "note": "主题弹性大，适合监控成交额和拥挤度。"
  },
  {
    "symbol": "515880",
    "name": "通信ETF",
    "category": "AI链条",
    "price": "0.401",
    "changePct": "-4.98%",
    "note": "关注算力、光模块、运营商资本开支。"
  },
  {
    "symbol": "512800",
    "name": "银行ETF",
    "category": "红利/防御",
    "price": "0.907",
    "changePct": "-0.33%",
    "note": "适合观察高股息、防御风格和利率预期。"
  },
  {
    "symbol": "513180",
    "name": "恒生科技ETF",
    "category": "港股弹性",
    "price": "0.438",
    "changePct": "+1.62%",
    "note": "受港股流动性、美元利率和互联网监管预期影响。"
  },
  {
    "symbol": "159941",
    "name": "纳指ETF",
    "category": "海外映射",
    "price": "1.559",
    "changePct": "-1.02%",
    "note": "不作为 A 股替代，只看全球科技风险偏好。"
  }
]

export const sectorPulse: SectorPulse[] = [
  {
    "name": "半导体",
    "changePct": "-3.64%",
    "breadth": "n/a",
    "note": "高弹性行业，重点看成交额放大是否持续。（指数代码 881121.TI）"
  },
  {
    "name": "AI算力",
    "changePct": "-2.31%",
    "breadth": "n/a",
    "note": "东数西算(算力)概念指数，主题强时容易拥挤。（指数代码 885957.TI）"
  },
  {
    "name": "高股息",
    "changePct": "+1.48%",
    "breadth": "n/a",
    "note": "高股息精选概念，防御风格，和利率、避险偏好相关。（指数代码 886072.TI）"
  },
  {
    "name": "消费复苏",
    "changePct": "+4.29%",
    "breadth": "n/a",
    "note": "以白酒行业指数代表消费链条景气验证。（指数代码 881273.TI）"
  },
  {
    "name": "新能源",
    "changePct": "-2.17%",
    "breadth": "n/a",
    "note": "光伏概念指数，供给出清和价格周期是核心变量。（指数代码 885531.TI）"
  },
  {
    "name": "券商",
    "changePct": "-0.66%",
    "breadth": "n/a",
    "note": "证券行业指数，常作为风险偏好和成交额弹性的放大器。（指数代码 881157.TI）"
  }
]

export const domesticFlows: DomesticFlow[] = [
  {
    "name": "两市成交额",
    "value": "1.57万亿",
    "state": "1.57万亿（沪+深）",
    "note": "沪市+深市成交额合计（hithink 指数快照口径），判断行情级别的第一层过滤器。"
  },
  {
    "name": "沪市成交额",
    "value": "7332亿",
    "state": "占两市 46.6%",
    "note": "沪市主板与科创板合计成交，观察权重与大盘活跃度。"
  },
  {
    "name": "深市成交额",
    "value": "8411亿",
    "state": "占两市 53.4%",
    "note": "深市主板与中小盘成交，观察成长与题材活跃度。"
  },
  {
    "name": "创业板成交额",
    "value": "3869亿",
    "state": "占深市 46.0%",
    "note": "成长风格成交占比，50w 账户重点关注 ETF 资金而不是短线热榜。"
  }
]

export const stockBreadth = {
  "tradeDate": "2026-12-07",
  "limitUpCount": 53,
  "limitBreakCount": 23,
  "hotStockCount": 30
}

export const limitUpTop: LimitUpItem[] = [
  {
    "ticker": "001306",
    "name": "夏厦精密",
    "price": "57.34",
    "pct": "+9.99%",
    "limitUpTime": "10:57",
    "boards": "首板",
    "reason": "人形机器人+丝杠模组+小模数齿轮",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "603040",
    "name": "新坐标",
    "price": "39.82",
    "pct": "+10.00%",
    "limitUpTime": "09:58",
    "boards": "首板",
    "reason": "机器人丝杠+冷精密成形+汽车零部件",
    "sealMoney": "0.7亿"
  },
  {
    "ticker": "300946",
    "name": "恒而达",
    "price": "38.87",
    "pct": "+20.01%",
    "limitUpTime": "10:48",
    "boards": "首板",
    "reason": "行星滚柱丝杠+人形机器人+滚动功能部件",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "002990",
    "name": "盛视科技",
    "price": "36.66",
    "pct": "+9.99%",
    "limitUpTime": "10:01",
    "boards": "首板",
    "reason": "机器人+NAO新品+智算业务",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "603983",
    "name": "丸美生物",
    "price": "30.72",
    "pct": "+9.99%",
    "limitUpTime": "09:49",
    "boards": "首板",
    "reason": "重组胶原蛋白+眼部护理+美容护理",
    "sealMoney": "0.3亿"
  },
  {
    "ticker": "000062",
    "name": "深圳华强",
    "price": "29.34",
    "pct": "+10.01%",
    "limitUpTime": "09:55",
    "boards": "首板",
    "reason": "华为昇腾+存储芯片+AI算力",
    "sealMoney": "0.8亿"
  },
  {
    "ticker": "003010",
    "name": "若羽臣",
    "price": "29.32",
    "pct": "+10.02%",
    "limitUpTime": "10:33",
    "boards": "首板",
    "reason": "自有品牌+三季报增长+H股备案",
    "sealMoney": "0.5亿"
  },
  {
    "ticker": "001255",
    "name": "博菲电气",
    "price": "28.06",
    "pct": "+10.00%",
    "limitUpTime": "09:33",
    "boards": "3连板",
    "reason": "回购+绝缘材料+核电+航天",
    "sealMoney": "2.8亿"
  },
  {
    "ticker": "603737",
    "name": "三棵树",
    "price": "23.19",
    "pct": "+10.01%",
    "limitUpTime": "14:10",
    "boards": "首板",
    "reason": "建筑涂料+工业涂料+商业航天",
    "sealMoney": "0.6亿"
  },
  {
    "ticker": "605338",
    "name": "巴比食品",
    "price": "22.79",
    "pct": "+9.99%",
    "limitUpTime": "13:44",
    "boards": "首板",
    "reason": "手工小笼包+中式面点+大消费",
    "sealMoney": "0.0亿"
  },
  {
    "ticker": "601579",
    "name": "会稽山",
    "price": "22.02",
    "pct": "+9.99%",
    "limitUpTime": "09:55",
    "boards": "首板",
    "reason": "中高档黄酒+兰亭+酿酒",
    "sealMoney": "1.5亿"
  },
  {
    "ticker": "603080",
    "name": "新疆火炬",
    "price": "21.71",
    "pct": "+9.98%",
    "limitUpTime": "09:46",
    "boards": "首板",
    "reason": "燃气主业聚焦+3.55亿股权转让+产业基金备案+滚珠丝杠",
    "sealMoney": "0.7亿"
  }
]

export const limitBreakTop: LimitBreakItem[] = [
  {
    "ticker": "301061",
    "name": "匠心家居",
    "price": "51.60",
    "pct": "+19.06%",
    "openTimes": 1,
    "turnover": "4亿"
  },
  {
    "ticker": "002612",
    "name": "朗姿股份",
    "price": "16.63",
    "pct": "+9.19%",
    "openTimes": 2,
    "turnover": "3亿"
  },
  {
    "ticker": "603151",
    "name": "邦基科技",
    "price": "19.76",
    "pct": "+9.05%",
    "openTimes": 1,
    "turnover": "2亿"
  },
  {
    "ticker": "002065",
    "name": "东华软件",
    "price": "7.99",
    "pct": "+8.71%",
    "openTimes": 1,
    "turnover": "30亿"
  },
  {
    "ticker": "002086",
    "name": "东方海洋",
    "price": "5.31",
    "pct": "+8.15%",
    "openTimes": 2,
    "turnover": "45亿"
  },
  {
    "ticker": "002925",
    "name": "盈趣科技",
    "price": "21.36",
    "pct": "+7.88%",
    "openTimes": 4,
    "turnover": "7亿"
  },
  {
    "ticker": "600861",
    "name": "北京人力",
    "price": "13.36",
    "pct": "+7.74%",
    "openTimes": 1,
    "turnover": "1亿"
  },
  {
    "ticker": "002718",
    "name": "友邦吊顶",
    "price": "91.21",
    "pct": "+7.56%",
    "openTimes": 5,
    "turnover": "3亿"
  }
]

export const ladderDate: string | null = "2026-12-07"

export const ladderBoards: LadderBoard[] = [
  {
    "label": "2板",
    "count": 5,
    "names": [
      "华立股份",
      "四通股份",
      "捷荣技术"
    ]
  },
  {
    "label": "3板",
    "count": 3,
    "names": [
      "博菲电气",
      "电科网安",
      "神州信息"
    ]
  },
  {
    "label": "4板",
    "count": 2,
    "names": [
      "华映科技",
      "格尔软件"
    ]
  }
]

export const hotStocks: RankItem[] = [
  {
    "rank": 1,
    "ticker": "600410",
    "name": "华胜天成",
    "heat": "8459128",
    "rankChange": 0
  },
  {
    "rank": 2,
    "ticker": "600839",
    "name": "四川长虹",
    "heat": "7771385",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000158",
    "name": "常山北明",
    "heat": "7305336",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "002242",
    "name": "九阳股份",
    "heat": "6423690",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "002086",
    "name": "东方海洋",
    "heat": "5064266",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "002261",
    "name": "拓维信息",
    "heat": "4574595",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "000066",
    "name": "中国长城",
    "heat": "4552970",
    "rankChange": 0
  },
  {
    "rank": 8,
    "ticker": "000062",
    "name": "深圳华强",
    "heat": "3668952",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "300502",
    "name": "新易盛",
    "heat": "3058583",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "300308",
    "name": "中际旭创",
    "heat": "3039513",
    "rankChange": 0
  }
]

export const skyrockets: RankItem[] = [
  {
    "rank": 1,
    "ticker": "603778",
    "name": "国晟科技",
    "heat": "9144.9",
    "rankChange": 6
  },
  {
    "rank": 2,
    "ticker": "002195",
    "name": "岩山科技",
    "heat": "3717.6",
    "rankChange": 0
  },
  {
    "rank": 3,
    "ticker": "000062",
    "name": "深圳华强",
    "heat": "3024.9",
    "rankChange": 0
  },
  {
    "rank": 4,
    "ticker": "000721",
    "name": "西安饮食",
    "heat": "2995.1",
    "rankChange": 0
  },
  {
    "rank": 5,
    "ticker": "600059",
    "name": "古越龙山",
    "heat": "2530.3",
    "rankChange": 0
  },
  {
    "rank": 6,
    "ticker": "603118",
    "name": "共进股份",
    "heat": "2236.2",
    "rankChange": 0
  },
  {
    "rank": 7,
    "ticker": "601579",
    "name": "会稽山",
    "heat": "2038.2",
    "rankChange": 2
  },
  {
    "rank": 8,
    "ticker": "600887",
    "name": "伊利股份",
    "heat": "2018.8",
    "rankChange": 0
  },
  {
    "rank": 9,
    "ticker": "000002",
    "name": "万科A",
    "heat": "1970.4",
    "rankChange": 0
  },
  {
    "rank": 10,
    "ticker": "002268",
    "name": "电科网安",
    "heat": "1878.5",
    "rankChange": 0
  }
]

export const dragonTigerTop: DragonTigerItem[] = [
  {
    "rank": 1,
    "ticker": "600410",
    "name": "华胜天成",
    "pct": "+3.60%",
    "netValue": "-1.23亿",
    "orgNet": "—",
    "hotMoneyNet": "-2.95亿",
    "concepts": [
      "云计算",
      "东数西算(算力)",
      "网络安全"
    ]
  },
  {
    "rank": 5,
    "ticker": "002086",
    "name": "东方海洋",
    "pct": "+8.15%",
    "netValue": "-1.01亿",
    "orgNet": "0.29亿",
    "hotMoneyNet": "0.22亿",
    "concepts": [
      "幽门螺杆菌概念",
      "预制菜",
      "猴痘概念"
    ]
  },
  {
    "rank": 8,
    "ticker": "000062",
    "name": "深圳华强",
    "pct": "+10.01%",
    "netValue": "-0.59亿",
    "orgNet": "-0.87亿",
    "hotMoneyNet": "0.53亿",
    "concepts": [
      "华为海思概念股",
      "芯片概念",
      "华为昇腾"
    ]
  },
  {
    "rank": 9,
    "ticker": "000530",
    "name": "冰山冷热",
    "pct": "-9.99%",
    "netValue": "0.34亿",
    "orgNet": "0.58亿",
    "hotMoneyNet": "0.04亿",
    "concepts": [
      "空气能热泵",
      "冰雪产业",
      "无人零售"
    ]
  },
  {
    "rank": 10,
    "ticker": "002579",
    "name": "中京电子",
    "pct": "-9.99%",
    "netValue": "-0.66亿",
    "orgNet": "0.01亿",
    "hotMoneyNet": "0.32亿",
    "concepts": [
      "PCB概念",
      "MiniLED",
      "共封装光学(CPO)"
    ]
  },
  {
    "rank": 12,
    "ticker": "000536",
    "name": "华映科技",
    "pct": "+10.08%",
    "netValue": "0.40亿",
    "orgNet": "—",
    "hotMoneyNet": "—",
    "concepts": [
      "国企改革",
      "华为概念",
      "福建自贸区"
    ]
  },
  {
    "rank": 13,
    "ticker": "002642",
    "name": "荣联科技",
    "pct": "-2.32%",
    "netValue": "-1.20亿",
    "orgNet": "-0.08亿",
    "hotMoneyNet": "-0.42亿",
    "concepts": [
      "智慧政务",
      "区块链",
      "华为鲲鹏"
    ]
  },
  {
    "rank": 16,
    "ticker": "002226",
    "name": "江南化工",
    "pct": "-10.05%",
    "netValue": "0.52亿",
    "orgNet": "-1.04亿",
    "hotMoneyNet": "0.38亿",
    "concepts": [
      "央企国企改革",
      "民爆概念",
      "绿色电力"
    ]
  },
  {
    "rank": 21,
    "ticker": "002268",
    "name": "电科网安",
    "pct": "+9.99%",
    "netValue": "2.45亿",
    "orgNet": "-0.17亿",
    "hotMoneyNet": "-1.22亿",
    "concepts": [
      "数字货币",
      "财税数字化",
      "跨境支付(CIPS)"
    ]
  },
  {
    "rank": 22,
    "ticker": "002197",
    "name": "证通电子",
    "pct": "+7.61%",
    "netValue": "1.01亿",
    "orgNet": "0.30亿",
    "hotMoneyNet": "0.11亿",
    "concepts": [
      "云计算",
      "信创",
      "算力租赁"
    ]
  }
]
