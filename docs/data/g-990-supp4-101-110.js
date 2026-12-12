// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1111-1120.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "on time",
        pos: "短",
        ipa: "/ɑːn taɪm/",
        cn: "准时，按时（不早不晚）",
        jp: "時間通りに、定刻に",
        family: "in time / timely / punctually",
        tips: "航班时刻与物流交付必考：arrive/depart on time（准点抵达/出发），deliver orders on time（按时交付订单）。",
        desc: "The express train departed right on time."
    },
    {
        word: "open to the public",
        pos: "短",
        ipa: "/ˈoʊpən tə ðə ˈpʌblɪk/",
        cn: "对公众开放",
        jp: "一般公開されている、誰でも利用できる",
        family: "public / publicly / open to",
        tips: "博物馆、新设施开业与展览公告必考：The new botanical garden is now open to the public.（新植物园现已对公众开放。）",
        desc: "The renovated museum is now open to the public."
    },
    {
        word: "out of order",
        pos: "短",
        ipa: "/ˌaʊt əv ˈɔːrdər/",
        cn: "发生故障，坏了，停止运转；次序颠倒",
        jp: "故障中で、調子が悪くて；順序が狂って",
        family: "in order / order / orderly",
        tips: "办公设备与电梯维保通告必考：The copy machine/elevator is temporarily out of order.（复印机/电梯暂时发生故障。）",
        desc: "The lobby elevator is temporarily out of order."
    },
    {
        word: "out of paper",
        pos: "短",
        ipa: "/ˌaʊt əv ˈpeɪpər/",
        cn: "纸用完了，缺纸（打印机/复印机等）",
        jp: "紙切れで、用紙がなくなって",
        family: "run out of paper / out of ink",
        tips: "办公设备日常运维与Part 1/2 场景高频：The printer is out of paper.（打印机缺纸了。）",
        desc: "Please refill the printer because it is out of paper."
    },
    {
        word: "out of stock",
        pos: "短",
        ipa: "/ˌaʊt əv ˈstɑːk/",
        cn: "缺货，脱销，售罄（反义词：in stock）",
        jp: "在庫切れで、品切れで",
        family: "in stock / stock / restock",
        tips: "零售库存与客服道歉信必考：temporarily out of stock（暂时缺货），until the item is back in stock（直到该商品重新到货）。",
        desc: "That winter jacket is currently out of stock."
    },
    {
        word: "out of town",
        pos: "短",
        ipa: "/ˌaʊt əv ˈtaʊn/",
        cn: "不在本地，出差，外出",
        jp: "町を離れて、出張中で、不在で",
        family: "in town / out-of-town",
        tips: "商务差旅与自动回复邮件必考：be out of town on business（出差在外），out-of-town visitors（外地来访客人）。",
        desc: "Our sales director is out of town this week."
    },
    {
        word: "packing slip",
        pos: "短",
        ipa: "/ˈpækɪŋ slɪp/",
        cn: "装箱单，随货清单",
        jp: "梱包明細書、納品書（パッキングスリップ）",
        family: "pack / packaging / invoice",
        tips: "仓储物流与电商退换货必考：check the items against the packing slip（对照装箱单核对物品），enclose the packing slip（附上装箱单）。",
        desc: "Please verify all items against the enclosed packing slip."
    },
    {
        word: "paid vacation",
        pos: "短",
        ipa: "/peɪd vəˈkeɪʃn/",
        cn: "带薪休假，带薪年假",
        jp: "有給休暇",
        family: "paid time off / annual leave / vacation",
        tips: "企业福利制度与招聘启事必考：three weeks of paid vacation（三周带薪休假），accrue paid vacation days（累积带薪休假天数）。",
        desc: "Full-time staff receive three weeks of paid vacation."
    },
    {
        word: "parking lot",
        pos: "短",
        ipa: "/ˈpɑːrkɪŋ lɑːt/",
        cn: "露天停车场",
        jp: "駐車場",
        family: "parking garage / parking permit / parking space",
        tips: "访客指南与物业施工通告必考：employee parking lot（员工停车场），repave the main parking lot（重铺主停车场路面）。",
        desc: "Visitor spaces are located near the main parking lot."
    },
    {
        word: "paying off",
        pos: "短",
        ipa: "/ˈpeɪɪŋ ɔːf/",
        cn: "取得成功，获得回报，奏效；还清（债务）",
        jp: "報われる、成果を上げる、採算が合う；完済する",
        family: "pay off / paid off / payoff",
        tips: "商业投资回报与战略复盘高频：Our investment in employee training is finally paying off.（我们在员工培训上的投资终于见效了。）",
        desc: "The company's marketing strategy is finally paying off."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "open to the public",
        category: "简单",
        stem: "Following an eighteen-month architectural restoration, the historic municipal library will officially be ________ next Monday.",
        options: ["open to the public", "out of order", "out of stock", "out of paper"],
        correct: "open to the public",
        explanations: {
            guide: "公共场馆开放状态表语考点。Following an eighteen-month architectural restoration, the historic municipal library will officially be ________ next Monday 结合经过十八个月的建筑修缮，历史悠久的市立图书馆将于下周一正式“对公众开放”，选 open to the public。",
            family: "open to the public (对公众开放) | out of order (发生故障) | out of stock (缺货) | out of paper (缺纸)。",
            details: "be officially open to the public 属于博物馆、公园及市政设施开业新闻通稿最高频表达。",
            cn: "经过为期十八个月的建筑修缮，这座历史悠久的市立图书馆将于下周一正式对公众开放。",
            jp: "18ヶ月に及ぶ建築修復工事を経て、歴史ある市立図書館は来週月曜日に正式に一般公開（open to the public）されます。"
        }
    },
    {
        id: 2,
        target: "out of order",
        category: "简单",
        stem: "Please use the stairs at the east end of the corridor, as the main passenger elevator is temporarily ________.",
        options: ["out of order", "out of stock", "out of town", "on time"],
        correct: "out of order",
        explanations: {
            guide: "设施故障通知表语考点。Please use the stairs..., as the main passenger elevator is temporarily ________ 结合请使用走廊东端的楼梯，因为主客运电梯暂时“发生故障/停止运行”，选 out of order。",
            family: "out of order (发生故障/停止运转) | out of stock (缺货) | out of town (出差/不在本地) | on time (准时)。",
            details: "elevator/machine is temporarily out of order 属于办公楼物业通告与设备维保提示核心固定搭配。",
            cn: "请使用走廊东端的楼梯，因为主客运电梯目前暂时发生故障。",
            jp: "メインの乗用エレベーターが一時的に故障中（out of order）ですので、廊下の東端にある階段をご利用ください。"
        }
    },
    {
        id: 3,
        target: "out of stock",
        category: "简单",
        stem: "We apologize for the inconvenience, but the wireless ergonomic keyboard you requested is currently ________ until next Wednesday.",
        options: ["out of stock", "out of order", "out of town", "open to the public"],
        correct: "out of stock",
        explanations: {
            guide: "零售商品库存状态考点。the wireless ergonomic keyboard you requested is currently ________ until next Wednesday 结合很抱歉给您带来不便，您所订购的无线人体工学键盘目前“缺货/售罄”，直到下周三才到货，选 out of stock。",
            family: "out of stock (缺货/售罄) | out of order (发生故障) | out of town (出差在外) | open to the public (对公众开放)。",
            details: "is currently out of stock until... 属于电商客服回复与门店库存查询最高频搭配。",
            cn: "对于给您带来的不便我们深表歉意，但您所需的无线人体工学键盘目前缺货，需等到下周三才会补货。",
            jp: "ご不便をおかけして申し訳ございませんが、ご希望のワイヤレス人間工学キーボードは現在在庫切れ（out of stock）となっており、来週の水曜日まで入荷いたしません。"
        }
    },
    {
        id: 4,
        target: "packing slip",
        category: "简单",
        stem: "Upon receiving a freight shipment, warehouse clerks must check every carton against the ________ before signing the delivery receipt.",
        options: ["packing slip", "parking lot", "paid vacation", "paying off"],
        correct: "packing slip",
        explanations: {
            guide: "仓储收货核验单据名词考点。check every carton against the ________ before signing the delivery receipt 结合收到货运包裹后，仓库文员在签署送货回执前必须对照“装箱单/随货清单”核对每个纸箱，选 packing slip。",
            family: "packing slip (n.装箱单/随货清单) | parking lot (n.停车场) | paid vacation (n.带薪休假) | paying off (取得回报/还清)。",
            details: "check items against the packing slip 属于供应链物流、仓储收货及售后退换货核心专业词汇。",
            cn: "收到货运包裹后，仓库文员在签署送货回执之前，必须对照装箱单核对每一个纸箱。",
            jp: "貨物を受け取った際、倉庫係員は配達受領書に署名する前に、すべての段ボール箱を梱包明細書（packing slip）と照合して確認しなければなりません。"
        }
    },
    {
        id: 5,
        target: "paid vacation",
        category: "简单",
        stem: "After completing one full year of continuous employment, all full-time staff members are entitled to fifteen days of ________ annually.",
        options: ["paid vacation", "packing slip", "parking lot", "out of town"],
        correct: "paid vacation",
        explanations: {
            guide: "企业员工福利名词考点。entitled to fifteen days of ________ annually 结合连续工作满一整年后，所有全职员工每年享有十五天的“带薪休假”，选 paid vacation。",
            family: "paid vacation (n.带薪休假/带薪年假) | packing slip (n.装箱单) | parking lot (n.停车场) | out of town (出差/不在本地)。",
            details: "fifteen days of paid vacation annually 属于员工手册、招聘广告及劳动合同条款核心词组。",
            cn: "在连续工作满一整年后，所有全职员工每年均有权享受十五天的带薪休假。",
            jp: "満1年間の継続勤務を完了した後、すべてのフルタイムスタッフは年間15日間の有給休暇（paid vacation）を取得する権利があります。"
        }
    },
    {
        id: 6,
        target: "parking lot",
        category: "简单",
        stem: "Repaving work in the north ________ will begin on Saturday morning, so employees should park in the underground garage instead.",
        options: ["parking lot", "packing slip", "paid vacation", "out of paper"],
        correct: "parking lot",
        explanations: {
            guide: "办公园区设施名词考点。Repaving work in the north ________ will begin on Saturday morning, so employees should park in the underground garage 结合北侧“停车场”的路面重铺工程将于周六上午开始，员工应改停在地下车库，选 parking lot。",
            family: "parking lot (n.露天停车场) | packing slip (n.装箱单) | paid vacation (n.带薪休假) | out of paper (缺纸)。",
            details: "repaving work in the parking lot 属于物业维护通知与访客停车指南高频场景搭配。",
            cn: "北侧停车场的路面重铺施工将于周六上午开始，因此员工应改将车辆停放在地下车库。",
            jp: "北側駐車場（parking lot）の再舗装工事が土曜日の朝から始まるため、従業員は代わりに地下駐車場に駐車してください。"
        }
    },
    {
        id: 7,
        target: "on time",
        category: "中等",
        stem: "Thanks to streamlined customs clearance procedures, over 96 percent of our international air cargo shipments arrived ________ last quarter.",
        options: ["on time", "out of order", "out of stock", "out of town"],
        correct: "on time",
        explanations: {
            guide: "物流准点率状语短语考点。over 96 percent of our international air cargo shipments arrived ________ last quarter 结合得益于简化的海关清关程序，上季度超过96%的国际航空货运均“准时/按时”抵达，选 on time。",
            family: "on time (准时/按时) | out of order (发生故障) | out of stock (缺货) | out of town (出差在外)。",
            details: "shipments arrived on time 属于物流绩效报告与供应链服务承诺核心高频搭配。",
            cn: "得益于简化的海关清关程序，上季度我们超过96%的国际航空货运均准时抵达。",
            jp: "簡素化された通関手続きのおかげで、前四半期は当社の国際航空貨物の96%以上が時間通りに（on time）到着しました。"
        }
    },
    {
        id: 8,
        target: "out of town",
        category: "中等",
        stem: "Because the vice president of operations will be ________ attending an industry summit in Singapore, Ms. Lin will sign the vendor contracts.",
        options: ["out of town", "out of order", "out of stock", "out of paper"],
        correct: "out of town",
        explanations: {
            guide: "高管差旅不在本地状态考点。will be ________ attending an industry summit in Singapore 结合由于运营副总裁将“出差在外/不在本地”参加在新加坡举办的行业峰会，林女士将代为签署供应商合同，选 out of town。",
            family: "out of town (不在本地/出差) | out of order (发生故障) | out of stock (缺货) | out of paper (缺纸)。",
            details: "be out of town attending a summit/conference 属于内部代理授权通知与自动回复邮件高频表达。",
            cn: "由于运营副总裁将出差前往新加坡参加行业峰会，林女士将负责签署供应商合同。",
            jp: "オペレーション担当副社長はシンガポールで開催される業界サミットに出席するため不在（out of town）となりますので、リン氏がベンダー契約書に署名します。"
        }
    },
    {
        id: 9,
        target: "out of paper",
        category: "中等",
        stem: "The central network printer on the third floor stopped printing the quarterly financial packets because Tray 2 ran ________.",
        options: ["out of paper", "out of town", "out of order", "on time"],
        correct: "out of paper",
        explanations: {
            guide: "办公设备耗材短缺搭配考点。stopped printing the quarterly financial packets because Tray 2 ran ________ 结合三楼的中央网络打印机停止打印季度财务资料包，因为2号纸盒“用完了纸/缺纸”，选 out of paper。",
            family: "out of paper (缺纸/纸用完了，run out of paper) | out of town (出差) | out of order (发生故障，不与 ran 搭配) | on time (准时)。",
            details: "Tray 2 ran out of paper 属于办公室文印设备日常使用高频搭配，注意动词 ran 提示固定搭配 run out of paper（用光纸张）。",
            cn: "三楼的中央网络打印机停止了打印季度财务资料包，因为2号纸盒的纸用完了。",
            jp: "3階のセントラルネットワークプリンターは、トレイ2の用紙が切れた（ran out of paper）ため、四半期財務資料の印刷を停止しました。"
        }
    },
    {
        id: 10,
        target: "paying off",
        category: "中等",
        stem: "Heavy investments in employee technical training and automated assembly lines are finally ________, with factory productivity up 22 percent.",
        options: ["paying off", "out of order", "out of stock", "open to the public"],
        correct: "paying off",
        explanations: {
            guide: "现在进行时态动词短语考点。Heavy investments... are finally ________, with factory productivity up 22 percent 结构中，助动词 are 与副词 finally 提示后接现在分词构成现在进行时，表达在员工技术培训和自动化装配线上的巨额投资终于“取得回报/见效”，选 paying off。",
            family: "paying off (v-ing取得成功/获得回报/奏效) | out of order (发生故障) | out of stock (缺货) | open to the public (对公众开放)。",
            details: "investments are finally paying off 属于商业财报、新闻报道及高管总结发言核心高频表达。",
            cn: "在员工技术培训和自动化装配线上的巨额投资终于取得了回报，工厂生产率提高了百分之二十二。",
            jp: "従業員の技術研修と自動組み立てラインへの多額の投資がついに実を結び（paying off）、工場の生産性は22%向上しました。"
        }
    },
    {
        id: 11,
        target: "open to the public",
        category: "中等",
        stem: "Although the morning trade preview is restricted to registered buyers, the afternoon exhibition session will be ________ free of charge.",
        options: ["open to the public", "out of order", "out of town", "out of stock"],
        correct: "open to the public",
        explanations: {
            guide: "展会准入对象对比表语考点。restricted to registered buyers, the afternoon exhibition session will be ________ free of charge 结合尽管上午的贸易预展仅限注册买家入场，但下午的展览时段将免费“对公众开放”，选 open to the public。",
            family: "open to the public (对公众开放) | out of order (发生故障) | out of town (出差在外) | out of stock (缺货)。",
            details: "restricted to buyers vs. open to the public 属于会展日程安排与门票说明高频对比逻辑。",
            cn: "尽管上午的贸易预展仅限注册买家参观，但下午的展览场次将免费对公众开放。",
            jp: "午前のトレードプレビューは登録バイヤー限定ですが、午後の展示セッションは無料で一般公開（open to the public）されます。"
        }
    },
    {
        id: 12,
        target: "packing slip",
        category: "中等",
        stem: "If any component is missing from your order, please circle the item on the ________ and contact our customer service desk within 48 hours.",
        options: ["packing slip", "parking lot", "paid vacation", "out of stock"],
        correct: "packing slip",
        explanations: {
            guide: "售后缺件核对单据考点。circle the item on the ________ and contact our customer service desk 结合如果您的订单中有任何部件缺失，请在“装箱单/随货清单”上圈出该物品并在48小时内联系客服，选 packing slip。",
            family: "packing slip (n.装箱单/随货清单) | parking lot (n.停车场) | paid vacation (n.带薪休假) | out of stock (缺货)。",
            details: "circle the missing item on the packing slip 属于包装箱内售后指南（Return/Claim Instructions）高频动作搭配。",
            cn: "如果您的订单中有任何部件缺失，请在装箱单上圈出该物品，并在48小时内联系我们的客户服务台。",
            jp: "ご注文の商品に不足している部品がある場合は、梱包明細書（packing slip）の該当品目に丸をつけ、48時間以内にカスタマーサービスデスクまでご連絡ください。"
        }
    },
    {
        id: 13,
        target: "on time",
        category: "困难",
        stem: "Ms. Nakamura is widely respected by project stakeholders for her ________ attendance at weekly briefings and meticulous attention to detail.",
        options: ["punctual", "punctually", "punctuality", "punctuate"],
        correct: "punctual",
        explanations: {
            guide: "同义词族前置定语形容词考点。for her ________ attendance at weekly briefings 结构中，物主代词 her 与名词 attendance 之间需填入形容词作前置定语，punctual 意为“准时的/守时的”（即 on time 的同义形容词），表达中村女士因每周简报会的“准时”出席和一丝不苟而备受项目干系人尊敬，选 punctual。",
            family: "punctual (adj.准时的/守时的) | punctually (adv.准时地) | punctuality (n.准时/守时) | punctuate (v.加标点/打断)。",
            details: "punctual attendance（准时出席）是 on time 在TOEIC Part 5/7 职场考评中最核心的同义形容词替换。punctually 是副词，punctuality 是名词，均不可修饰名词 attendance。",
            cn: "中村女士因每周简报会的准时出席以及对细节的一丝不苟，深受项目各利益相关方的尊敬。",
            jp: "中村氏は、毎週のブリーフィングへの時間厳守の（punctual）出席と細部への綿密な配慮により、プロジェクトの関係者から広く尊敬されています。"
        }
    },
    {
        id: 14,
        target: "out of stock",
        category: "困难",
        stem: "Following an unexpected surge in holiday demand, automated fulfillment centers worked overnight to ________ popular smart-home devices.",
        options: ["restock", "stocking", "stocked", "stocks"],
        correct: "restock",
        explanations: {
            guide: "派生动词不定式原形考点。worked overnight to ________ popular smart-home devices 结构中，不定式符号 to 后必须接及物动词原形，restock 意为“重新进货/补货”（对应 out of stock 后的补货动作），选 restock。",
            family: "restock (v.重新进货/补充库存) | stocking (v-ing/n.进货) | stocked (v-ed过去式/分词) | stocks (n.复数/v-三单)。",
            details: "work overnight to restock popular devices 属于供应链与零售运营高阶派生词考题，考查前缀 re- + stock 构成的动词“补货”。",
            cn: "在假日需求意外激增之后，自动化配送中心连夜作业，为畅销的智能家居设备重新补货。",
            jp: "ホリデーシーズンの需要が予想外に急増したことを受け、自動フルフィルメントセンターは夜通し稼働して人気のスマートホーム機器の在庫を補充しました（restock）。"
        }
    },
    {
        id: 15,
        target: "open to the public",
        category: "困难",
        stem: "The pharmaceutical corporation ________ apologized for the temporary supply shortage and pledged to expand manufacturing capacity immediately.",
        options: ["publicly", "public", "publicity", "publicize"],
        correct: "publicly",
        explanations: {
            guide: "同根词副词修饰过去式动词考点。The pharmaceutical corporation ________ apologized for the temporary supply shortage 结构中，主语与谓语动词 apologized 之间需填入副词作状语，publicly 意为“公开地/当众地”，表达该制药公司就暂时供应短缺“公开”致歉，选 publicly。",
            family: "publicly (adv.公开地/公然地) | public (adj.公众的/公开的；n.公众) | publicity (n.宣传/媒体关注) | publicize (v.宣传/公布)。",
            details: "publicly apologize for... 属于危机公关声明与新闻报道高频动副搭配。public 是形容词或名词，publicity 是名词，均不可修饰动词 apologized。",
            cn: "该制药公司就暂时的供应短缺公开致歉，并承诺立即扩大生产产能。",
            jp: "その製薬会社は一時的な供給不足について公に（publicly）謝罪し、直ちに生産能力を拡大することを誓約しました。"
        }
    },
    {
        id: 16,
        target: "paying off",
        category: "困难",
        stem: "All outstanding corporate credit card balances must be ________ in full by the fifteenth of each month to avoid finance charges.",
        options: ["paid off", "paying off", "pay off", "pays off"],
        correct: "paid off",
        explanations: {
            guide: "情态助动词被动语态过去分词考点。All outstanding corporate credit card balances must be ________ in full 结构中，主语未结清信用卡余额与“还清/结清”之间为被动关系，需在 must be 后填入过去分词构成被动语态，选 paid off。",
            family: "paid off (v-ed还清/结清/取得回报) | paying off (v-ing) | pay off (v.原形) | pays off (v-三单)。",
            details: "balances must be paid off in full 属于企业财务制度与银行信用卡条款核心被动句式，考查 pay off 的另一大高频考义“还清欠款”。",
            cn: "所有未结清的公司信用卡余额必须在每月十五日前全额还清，以避免产生财务利息费用。",
            jp: "未払いの法人クレジットカード残高はすべて、金融手数料の発生を避けるため毎月15日までに全額完済（paid off）されなければなりません。"
        }
    },
    {
        id: 17,
        target: "paid vacation",
        category: "困难",
        stem: "Full-time employees ________ unused vacation days at a rate of one and a half days per month worked during their first year.",
        options: ["accrue", "accrual", "accruing", "accrued"],
        correct: "accrue",
        explanations: {
            guide: "人力资源薪酬福利高阶谓语动词考点。Full-time employees ________ unused vacation days at a rate of... 结构中，句子缺少一般现在时谓语动词，accrue 意为“累积/增殖/自然增长”（HR专有名词 accrue paid vacation 意为“累积带薪休假天数”），主语为复数 employees，选动词原形 accrue。",
            family: "accrue (v.累积/自然增长，accrue vacation/interest) | accrual (n.累积/应计项目) | accruing (v-ing) | accrued (v-ed过去式/分词)。",
            details: "accrue paid vacation days / interest 属于TOEIC HR福利政策与银行金融条款高阶核心动词搭配。",
            cn: "全职员工在入职第一年期间，每工作一个月即可按一点五天的标准累积未使用的带薪休假天数。",
            jp: "フルタイム従業員は、入社1年目の間、勤務1ヶ月につき1.5日の割合で未使用の有給休暇日数を積み立てます（accrue）。"
        }
    },
    {
        id: 18,
        target: "out of order",
        category: "困难",
        stem: "Emergency exit corridors must be kept clear and ________ at all times so personnel can evacuate rapidly during an alarm.",
        options: ["orderly", "order", "ordered", "ordering"],
        correct: "orderly",
        explanations: {
            guide: "以 -ly 结尾的形容词作并列表语考点。must be kept clear and ________ at all times 结构中，and 连接与形容词 clear 并列的表语形容词，orderly 虽以 -ly 结尾但词性为形容词，意为“井然有序的/整齐的”，表达紧急出口走廊必须始终保持畅通且“井然有序”，选 orderly。",
            family: "orderly (adj.井然有序的/整齐的；adv.有秩序地) | order (n.顺序/订单；v.订购/整理) | ordered (v-ed已订购的) | ordering (v-ing)。",
            details: "kept clear and orderly 属于安全检查与仓储管理高频表达，考查 out of order 中 order 的形容词派生词 orderly（注意识别 -ly 结尾的形容词陷阱）。",
            cn: "紧急出口走廊必须始终保持畅通无阻且井然有序，以便人员在警报响起时能够迅速撤离。",
            jp: "警報発令時に人員が迅速に避難できるよう、非常口通路は常に障害物がなく整然とした状態（orderly）に保たれなければなりません。"
        }
    }
];