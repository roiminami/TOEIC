// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1101-1110.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "no longer",
        pos: "短",
        ipa: "/noʊ ˈlɔːŋɡər/",
        cn: "不再，已不（置于实义动词前或系动词后）",
        jp: "もはや〜ない、すでに〜ない",
        family: "not ... any longer / any more",
        tips: "产品停产与政策废止必考：This model is no longer available.（该型号已不再供应。）",
        desc: "Paper tickets are no longer accepted at the gate."
    },
    {
        word: "not only X but also Y",
        pos: "短",
        ipa: "/nɑːt ˈoʊnli ... bʌt ˈɔːlsoʊ/",
        cn: "不仅X而且Y（注意平行结构与就近原则）",
        jp: "XだけでなくYもまた",
        family: "not just ... but also / as well as",
        tips: "语法平行结构与倒装必考：Not only did sales rise, but profits also doubled.（不仅销售额上升，利润也翻了一番。）",
        desc: "The hotel offers not only free Wi-Fi but also breakfast."
    },
    {
        word: "on a budget",
        pos: "短",
        ipa: "/ɑːn ə ˈbʌdʒɪt/",
        cn: "预算有限，精打细算，按预算办事",
        jp: "限られた予算内で、予算を気にして",
        family: "budget / budgetary / within budget",
        tips: "企业采购与差旅规划高频：traveling on a tight budget（预算紧张地出差），solutions for businesses on a budget（面向预算有限企业的方案）。",
        desc: "Our startup operates on a strict marketing budget."
    },
    {
        word: "on back order",
        pos: "短",
        ipa: "/ɑːn ˈbæk ˌɔːrdər/",
        cn: "（商品）暂时缺货待补，延期交货",
        jp: "入荷待ちで、バックオーダー中で",
        family: "back-ordered / out of stock",
        tips: "电商订单通知与供应链回复必考：The printer ink is currently on back order.（打印机墨盒目前暂时缺货待补。）",
        desc: "The requested desk lamps are currently on back order."
    },
    {
        word: "on behalf of",
        pos: "短",
        ipa: "/ɑːn bɪˈhæf əv/",
        cn: "代表（某人或机构），以……的名义",
        jp: "〜を代表して、〜に代わって",
        family: "in behalf of / represent",
        tips: "高管致辞与官方公函开头必考：On behalf of the entire management team, welcome aboard.（我谨代表全体管理团队欢迎您的加入。）",
        desc: "I am writing on behalf of our regional director."
    },
    {
        word: "on board",
        pos: "短",
        ipa: "/ɑːn bɔːrd/",
        cn: "在船上/飞机上/火车上；加入团队，参与其中",
        jp: "搭乗して、乗船して；チームに加わって",
        family: "welcome aboard / onboard",
        tips: "航空广播与新人入职欢迎必考：welcome our new marketing manager on board（欢迎新任市场经理加入团队），electronic devices on board（机上电子设备）。",
        desc: "We are thrilled to welcome Ms. Kim on board."
    },
    {
        word: "on hand",
        pos: "短",
        ipa: "/ɑːn hænd/",
        cn: "手头现有的，现成的；在场的，到场的",
        jp: "手元に、在庫があって；その場に居合わせて",
        family: "in stock / available / on-site",
        tips: "仓储库存与活动现场支持高频：keep extra supplies on hand（手头备有额外物资），technicians will be on hand to assist（技术人员将在现场提供协助）。",
        desc: "IT specialists will be on hand during the conference."
    },
    {
        word: "on one's way to",
        pos: "短",
        ipa: "/ɑːn wʌnz weɪ tuː/",
        cn: "在去……的路上，正在前往……途中",
        jp: "〜へ向かう途中で",
        family: "on the way / en route to",
        tips: "物流追踪与差旅联络高频：The shipment is on its way to the warehouse.（货物正在运往仓库的途中。）",
        desc: "The courier is on his way to your office."
    },
    {
        word: "on such short notice",
        pos: "短",
        ipa: "/ɑːn sʌtʃ ʃɔːrt ˈnoʊtɪs/",
        cn: "在如此仓促的通知下，这么临时",
        jp: "こんなに急な知らせで、直前の通知で",
        family: "on short notice / at short notice",
        tips: "紧急替班与临时改期致谢高频：Thank you for arranging the meeting on such short notice.（感谢您在如此仓促的通知下安排这次会议。）",
        desc: "Thank you for attending on such short notice."
    },
    {
        word: "on the other hand",
        pos: "短",
        ipa: "/ɑːn ði ˈʌðər hænd/",
        cn: "另一方面（用于引出对比或相反观点）",
        jp: "他方では、一方で",
        family: "in contrast / conversely",
        tips: "商业利弊分析与报告对比必考：Rail freight is slower; air cargo, on the other hand, is much faster.（铁路货运较慢；另一方面，空运则快得多。）",
        desc: "Air shipping is fast; on the other hand, it is costly."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "on behalf of",
        category: "简单",
        stem: "________ the entire executive board, I would like to thank our regional sales teams for achieving record fourth-quarter revenue.",
        options: ["On behalf of", "On the other hand", "On back order", "On a budget"],
        correct: "On behalf of",
        explanations: {
            guide: "商务致辞句首介词短语考点。________ the entire executive board, I would like to thank... 结合“我谨代表”全体执行董事会感谢区域销售团队创下第四季度营收纪录，选 On behalf of。",
            family: "On behalf of (代表……) | On the other hand (另一方面) | On back order (暂时缺货待补) | On a budget (预算有限)。",
            details: "On behalf of the management/board/company 属于企业颁奖晚宴、欢迎信及致谢辞最高频开头套语。",
            cn: "我谨代表全体执行董事会，感谢各区域销售团队创下了第四季度的历史最高营收纪录。",
            jp: "執行役員会全体を代表して（On behalf of）、第4四半期に過去最高の収益を達成した地域営業チームに感謝申し上げます。"
        }
    },
    {
        id: 2,
        target: "no longer",
        category: "简单",
        stem: "Please note that our downtown retail branch ________ accepts personal checks for merchandise purchases; only credit cards and mobile payments are permitted.",
        options: ["no longer", "on hand", "on board", "on back order"],
        correct: "no longer",
        explanations: {
            guide: "时间副词短语修饰实义动词考点。our downtown retail branch ________ accepts personal checks 结合请注意我司市中心零售分店“不再/已不”接受个人支票支付商品货款，选 no longer。",
            family: "no longer (不再/已不) | on hand (手头现有的/在场的) | on board (在船上/加入团队) | on back order (暂时缺货待补)。",
            details: "no longer 置于实义动词 accepts 之前，属于门店支付政策变更与服务条款调整高频表达。",
            cn: "请注意，我们的市中心零售分店不再接受个人支票购买商品，仅支持信用卡和移动支付。",
            jp: "当店のダウンタウン小売支店では、商品購入時の個人小切手のお取り扱いを終了いたしました（no longer accepts）。クレジットカードとモバイル決済のみご利用いただけます。"
        }
    },
    {
        id: 3,
        target: "on back order",
        category: "简单",
        stem: "We regret to inform you that the ergonomic mesh office chairs you ordered are currently ________ and will not ship until next Tuesday.",
        options: ["on back order", "on the other hand", "on behalf of", "on a budget"],
        correct: "on back order",
        explanations: {
            guide: "电商订单库存状态考点。the ergonomic mesh office chairs you ordered are currently ________ and will not ship until next Tuesday 结合很遗憾通知您所订购的人体工学网面办公椅目前“暂时缺货待补/延期交货”，将于下周二才能发货，选 on back order。",
            family: "on back order (暂时缺货待补/延期交货) | on the other hand (另一方面) | on behalf of (代表) | on a budget (预算有限)。",
            details: "items are currently on back order 属于客服回复信函与采购订单追踪通知核心专业词组。",
            cn: "我们很遗憾地通知您，您订购的人体工学网面办公椅目前暂时缺货待补，将于下周二才能发货。",
            jp: "誠に申し訳ございませんが、ご注文いただいた人間工学メッシュオフィスチェアは現在入荷待ち（on back order）となっており、来週火曜日まで発送できません。"
        }
    },
    {
        id: 4,
        target: "on hand",
        category: "简单",
        stem: "During the annual technology expo, certified product engineers will be ________ at Booth 12 to demonstrate the new diagnostic software.",
        options: ["on hand", "no longer", "on back order", "on such short notice"],
        correct: "on hand",
        explanations: {
            guide: "活动现场人员配备表语考点。certified product engineers will be ________ at Booth 12 to demonstrate... 结合在年度科技博览会期间，认证产品工程师将在12号展位“在场/随时提供协助”以演示新诊断软件，选 on hand。",
            family: "on hand (在场的/随时待命的/手头现有的) | no longer (不再) | on back order (暂时缺货待补) | on such short notice (在如此仓促的通知下)。",
            details: "engineers/staff will be on hand to assist/demonstrate 属于展会公告、设备安装通知及活动日程表高频词组。",
            cn: "在年度科技博览会期间，认证产品工程师将在12号展位现场提供支持，演示新款诊断软件。",
            jp: "年次テクノロジー博覧会の期間中、認定製品エンジニアが12番ブースに常駐し（on hand）、新しい診断ソフトウェアのデモンストレーションを行います。"
        }
    },
    {
        id: 5,
        target: "on such short notice",
        category: "简单",
        stem: "We sincerely appreciate the freelance translator's willingness to revise the legal contract ________ before tomorrow morning's signing ceremony.",
        options: ["on such short notice", "on the other hand", "on back order", "on a budget"],
        correct: "on such short notice",
        explanations: {
            guide: "临时紧急任务时间状语考点。revise the legal contract ________ before tomorrow morning's signing ceremony 结合我们衷心感谢自由译员愿意在明早签约仪式前“在如此仓促/临时的通知下”修改法律合同，选 on such short notice。",
            family: "on such short notice (在如此仓促的通知下/这么临时) | on the other hand (另一方面) | on back order (暂时缺货待补) | on a budget (预算有限)。",
            details: "appreciate sb.'s help on such short notice 属于商务致谢信与紧急协调场景最高频搭配。",
            cn: "我们衷心感谢这位自由译员愿意在如此仓促的通知下，于明天上午签约仪式前完成法律合同的修订。",
            jp: "明朝の調印式を前に、これほど急な知らせにもかかわらず（on such short notice）法的契約書を修正してくださったフリーランス翻訳者のご協力に心より感謝申し上げます。"
        }
    },
    {
        id: 6,
        target: "on the other hand",
        category: "简单",
        stem: "Downtown office space offers unmatched proximity to transit hubs; ________, suburban business parks provide substantially lower lease rates.",
        options: ["on the other hand", "on behalf of", "on back order", "no longer"],
        correct: "on the other hand",
        explanations: {
            guide: "对比转折衔接短语考点。Downtown office space offers unmatched proximity...; ________, suburban business parks provide substantially lower lease rates 结合市中心办公空间拥有无可比拟的交通枢纽便利性；“另一方面”，郊区商业园区则提供大幅降低的租金，选 on the other hand。",
            family: "on the other hand (另一方面) | on behalf of (代表) | on back order (暂时缺货) | no longer (不再)。",
            details: "分号后接 on the other hand, 属于选址评估报告与商业方案利弊对比核心逻辑衔接语。",
            cn: "市中心办公空间拥有无与伦比的毗邻交通枢纽优势；另一方面，郊区商业园区则提供大幅降低的租赁价格。",
            jp: "ダウンタウンのオフィススペースは交通ハブへの抜群の近さを提供します。他方では（on the other hand）、郊外のビジネスパークは大幅に低い賃料を提供しています。"
        }
    },
    {
        id: 7,
        target: "not only X but also Y",
        category: "中等",
        stem: "The upgraded enterprise cloud platform ________ accelerates automated invoice processing but also reduces data storage costs by thirty percent.",
        options: ["not only", "no longer", "on board", "on hand"],
        correct: "not only",
        explanations: {
            guide: "并列关联连词搭配考点。________ accelerates automated invoice processing but also reduces data storage costs... 结构中，后半句出现标志性关联词 but also，且前后动词 accelerates 与 reduces 保持严格平行，选 not only。",
            family: "not only (... but also) (不仅……而且……) | no longer (不再) | on board (加入团队) | on hand (在场/手头有)。",
            details: "not only + 动词1 + but also + 动词2 属于TOEIC Part 5/6 语法平行结构必考核心框架。",
            cn: "升级后的企业云平台不仅加快了自动发票处理速度，而且将数据存储成本降低了百分之三十。",
            jp: "アップグレードされた企業向けクラウドプラットフォームは、自動請求書処理を加速させるだけでなく（not only）、データストレージコストも30%削減します（but also）。"
        }
    },
    {
        id: 8,
        target: "on board",
        category: "中等",
        stem: "Following an extensive executive search, the pharmaceutical company is delighted to welcome Dr. Arisaka ________ as Vice President of Clinical Research.",
        options: ["on board", "on back order", "on a budget", "no longer"],
        correct: "on board",
        explanations: {
            guide: "高管入职欢迎固定搭配考点。delighted to welcome Dr. Arisaka ________ as Vice President of Clinical Research 结合经过广泛的高管猎聘，该制药公司非常高兴欢迎有坂博士“加入团队”担任临床研究副总裁，选 on board。",
            family: "on board (加入团队/参与其中/在船上) | on back order (暂时缺货) | on a budget (预算有限) | no longer (不再)。",
            details: "welcome sb. on board as + 职位 属于企业内部人事欢迎通告（Welcome Announcement）最地道高频习语。",
            cn: "经过广泛的高管搜寻，这家制药公司非常高兴地欢迎有坂博士加入团队，担任临床研究副总裁。",
            jp: "広範なエグゼクティブサーチを経て、その製薬会社は有坂博士を臨床研究担当副社長としてチームに迎える（welcome ... on board）ことを大変喜ばしく思っています。"
        }
    },
    {
        id: 9,
        target: "on a budget",
        category: "中等",
        stem: "Designed specifically for early-stage startups operating ________, the shared coworking space offers flexible month-to-month desk rentals.",
        options: ["on a budget", "on back order", "on board", "on behalf of"],
        correct: "on a budget",
        explanations: {
            guide: "企业财务状况状语短语考点。early-stage startups operating ________... offers flexible month-to-month desk rentals 结合专为“预算有限/精打细算”运营的早期初创企业设计，该共享办公空间提供灵活的按月工位租赁，选 on a budget。",
            family: "on a budget (预算有限/按预算办事) | on back order (暂时缺货待补) | on board (加入团队) | on behalf of (代表)。",
            details: "startups/travelers operating on a budget 属于商业地产租赁、差旅服务及B2B软件营销常见定位描述。",
            cn: "该共享办公空间专为预算有限的早期初创企业设计，提供灵活的按月工位租赁服务。",
            jp: "限られた予算内で（on a budget）事業を運営する初期段階のスタートアップ向けに特別に設計されたこのコワーキングスペースは、柔軟な月単位のデスクレンタルを提供しています。"
        }
    },
    {
        id: 10,
        target: "on one's way to",
        category: "中等",
        stem: "According to the automated GPS tracking portal, the refrigerated medical supply truck is already ________ the regional hospital.",
        options: ["on its way to", "on behalf of", "on back order", "on the other hand"],
        correct: "on its way to",
        explanations: {
            guide: "物流在途状态介词短语考点。the refrigerated medical supply truck is already ________ the regional hospital 结合根据自动GPS追踪门户显示，冷藏医疗物资卡车已经“在前往……的路上”驶往地区医院，选 on its way to。",
            family: "on its way to (在去……的路上，指代单数事物 truck) | on behalf of (代表) | on back order (暂时缺货) | on the other hand (另一方面)。",
            details: "shipment/truck is on its way to + 目的地 属于物流配送追踪与供应链通知核心搭配，注意物主代词需与主语 truck 保持单数一致（its）。",
            cn: "根据自动GPS追踪门户网站显示，这辆冷藏医疗物资运输车已经在前往地区医院的途中。",
            jp: "自動GPS追跡ポータルによると、冷蔵医療物資トラックはすでに地域病院へ向かう途中（on its way to）にあります。"
        }
    },
    {
        id: 11,
        target: "on hand",
        category: "中等",
        stem: "Before launching the winter promotional campaign, warehouse managers verified that sufficient inventory was ________ to fulfill online orders.",
        options: ["on hand", "no longer", "on behalf of", "on the other hand"],
        correct: "on hand",
        explanations: {
            guide: "仓储现货状态表语考点。verified that sufficient inventory was ________ to fulfill online orders 结合在启动冬季促销活动前，仓库经理核实了“手头有/现成备有”充足的库存以满足线上订单，选 on hand。",
            family: "on hand (手头现有的/现成的) | no longer (不再) | on behalf of (代表) | on the other hand (另一方面)。",
            details: "sufficient inventory is on hand 属于零售运营与仓储管理高频表达，与 on back order（缺货待补）语义相反。",
            cn: "在启动冬季促销活动之前，仓库经理核实了手头备有充足的库存，以满足线上订单需求。",
            jp: "冬季プロモーションキャンペーンを開始する前に、倉庫マネージャーはオンライン注文に対応できる十分な在庫が手元にある（on hand）ことを確認しました。"
        }
    },
    {
        id: 12,
        target: "on board",
        category: "中等",
        stem: "Cabin crew members reminded all passengers to stow their carry-on luggage in the overhead bins shortly after stepping ________ the aircraft.",
        options: ["on board", "on back order", "on a budget", "on behalf of"],
        correct: "on board",
        explanations: {
            guide: "航空交通场景固定短语考点。shortly after stepping ________ the aircraft 结合机组成员提醒所有乘客在“登上”飞机后尽快将随身行李放入头顶行李架，选 on board。",
            family: "on board (在飞机/船/车上，step on board the aircraft 登机) | on back order (暂时缺货) | on a budget (预算有限) | on behalf of (代表)。",
            details: "step/come on board the aircraft/ferry 属于航空与邮轮差旅广播高频搭配。",
            cn: "机组成员提醒所有乘客，在登上飞机后应尽快将随身携带的行李放入头顶上方的行李舱内。",
            jp: "客室乗務員はすべての乗客に対し、航空機に搭乗（stepping on board）後すぐに手荷物を頭上の収納棚にしまうよう呼びかけました。"
        }
    },
    {
        id: 13,
        target: "not only X but also Y",
        category: "困难",
        stem: "Not only ________ the new automated assembly line double hourly production output, but it also lowered workplace injury rates significantly.",
        options: ["did", "does", "was", "has"],
        correct: "did",
        explanations: {
            guide: "Not only 置于句首引发部分倒装及时态一致高阶语法考点。Not only ________ the new automated assembly line double hourly production output, but it also lowered... 结构中，Not only 位于句首，主句必须采用部分倒装（助动词 + 主语 + 动词原形 double）；结合后半句过去式动词 lowered 以及原形动词 double，必须填入一般过去时助动词 did。",
            family: "did (一般过去时助动词，接动词原形 double) | does (一般现在时助动词，与后文 lowered 时态不一致) | was (系动词，不可接动词原形 double) | has (完成时助动词，后需接过去分词 doubled)。",
            details: "Not only + did + 主语 + 动词原形..., but + 主语 + also + 过去式动词，是TOEIC Part 5 语法天花板级经典倒装考题。",
            cn: "新的自动化装配线不仅使每小时产量翻了一番，而且还显著降低了工伤事故率。",
            jp: "新しい自動組み立てラインは1時間あたりの生産量を倍増させた（Not only did ... double）だけでなく、職場の負伤率も大幅に低下させました。"
        }
    },
    {
        id: 14,
        target: "on a budget",
        category: "困难",
        stem: "Due to strict ________ constraints imposed by the board of directors, all nonessential corporate travel has been suspended until next fiscal year.",
        options: ["budgetary", "budget", "budgeted", "budgeting"],
        correct: "budgetary",
        explanations: {
            guide: "同根词前置定语形容词考点。Due to strict ________ constraints imposed by the board of directors 结构中，形容词 strict 后、复数名词 constraints 前需填入形容词作前置定语，budgetary constraints 为财务管理与企业公告专有名词，意为“预算限制/财务约束”，选 budgetary。",
            family: "budgetary (adj.预算的/财政预算上的) | budget (n.预算；v.编预算) | budgeted (v-ed列入预算的) | budgeting (n./v-ing预算编制)。",
            details: "strict budgetary constraints 属于企业成本控制与财务通报高阶专业词组。budgeted 意为“已列入预算的”，与 constraints（限制）搭配逻辑不符。",
            cn: "由于董事会实施了严格的预算限制，所有非必要的商务差旅均已暂停至下一财政年度。",
            jp: "取締役会によって課された厳しい予算上の制約（budgetary constraints）により、不要不急の出張はすべて来会計年度まで停止されています。"
        }
    },
    {
        id: 15,
        target: "on such short notice",
        category: "困难",
        stem: "Employees must give ________ written notification to the human resources department at least thirty days prior to their intended resignation date.",
        options: ["advance", "short", "noticeable", "notably"],
        correct: "advance",
        explanations: {
            guide: "同主题高阶搭配辨析考点。give ________ written notification to the human resources department at least thirty days prior to... 结构中，修饰名词短语 written notification，表达员工必须在预计离职日期前至少三十天向人力资源部提交“提前/事先”书面通知，固定搭配为 advance written notification（提前书面通知），选 advance。",
            family: "advance (adj.提前的/预先的，advance notification) | short (adj.短促的，on short notice 临时通知，与 thirty days 矛盾) | noticeable (adj.显而易见的) | notably (adv.显著地)。",
            details: "对比 on short notice（临时仓促通知）与 advance written notification（提前书面通知）：句中出现 at least thirty days prior to（至少提前30天），故必须选 advance。",
            cn: "员工必须在预计离职日期前至少三十天，向人力资源部门提交提前书面通知。",
            jp: "従業員は、退職予定日の少なくとも30日前までに人事部へ事前の（advance）書面による通知を提出しなければなりません。"
        }
    },
    {
        id: 16,
        target: "on board",
        category: "困难",
        stem: "The ________ of directors will convene an extraordinary meeting next Friday to vote on the proposed cross-border acquisition.",
        options: ["board", "boards", "boarding", "aboard"],
        correct: "board",
        explanations: {
            guide: "熟词僻义单数集合名词考点。The ________ of directors will convene an extraordinary meeting 结构中，board of directors 为公司治理核心专有名词，意为“董事会”，定冠词 The 提示用单数形式 board，选 board。",
            family: "board (n.董事会/委员会/木板；v.登机) | boards (n.复数) | boarding (n.登机/寄宿) | aboard (adv./prep.在船/飞机上)。",
            details: "the board of directors（董事会）与 on board（登机/加入团队）是TOEIC商务英语中 board 的两大核心用法，注意 aboard 是副词或介词，不可跟在定冠词 The 后面作主语。",
            cn: "董事会将于下周五召开特别会议，就拟议的跨境收购案进行投票表决。",
            jp: "取締役会（board of directors）は来週の金曜日に臨時会議を招集し、提案されている国境を越えた買収案について採決を行います。"
        }
    },
    {
        id: 17,
        target: "no longer",
        category: "困难",
        stem: "To accommodate increased freight volume along the coastal corridor, the civil engineering firm plans to ________ the existing cargo pier by 150 meters.",
        options: ["lengthen", "longer", "length", "lengthy"],
        correct: "lengthen",
        explanations: {
            guide: "同根词不定式及物动词原形考点。plans to ________ the existing cargo pier by 150 meters 结构中，plans to 后必须接及物动词原形，lengthen 意为“延长/加长”，表达土木工程公司计划将现有货运码头“加长”150米，选 lengthen。",
            family: "lengthen (v.延长/加长) | longer (adj./adv.更长的) | length (n.长度) | lengthy (adj.漫长的/冗长的)。",
            details: "lengthen the pier/runway/deadline 属于基建工程与项目管理高阶同根词转化考点，考查 long/longer 的动词派生形式 lengthen。",
            cn: "为适应沿海走廊不断增长的货运量，该土木工程公司计划将现有货运码头加长150米。",
            jp: "沿岸回廊沿いの貨物輸送量の増加に対応するため、その土木工事会社は既存の貨物桟橋を150メートル延長する（lengthen）計画です。"
        }
    },
    {
        id: 18,
        target: "on one's way to",
        category: "困难",
        stem: "Our flagship logistics hub is strategically situated ________ to three major interstate highways and an international container port.",
        options: ["en route", "on hand", "on board", "in return"],
        correct: "en route",
        explanations: {
            guide: "书面正式同义短语高阶替换考点。strategically situated ________ to three major interstate highways and an international container port 结构中，en route to... 为商务物流与地理区位介绍高阶法语借词短语，意为“在通往……的沿途/在去……的路上”（等效于 on the way to），选 en route。",
            family: "en route (adv./adj.在途中/在沿途，后接介词 to) | on hand (在场/手头有，不接介词 to) | on board (在船/机上，不接介词 to) | in return (作为回报，接介词 for)。",
            details: "situated en route to... 属于TOEIC Part 5/7 商业地产与供应链地理布局高阶同义替换考点，考查 on one's way to 的正式书面表达 en route to。",
            cn: "我们的旗舰物流中心地理位置优越，正处于通往三条主要州际高速公路和一个国际集装箱港口的沿途要道上。",
            jp: "当社のフラッグシップ物流ハブは、3つの主要な州間高速道路と国際コンテナ港へ向かう途上（en route to）という戦略的な立地にあります。"
        }
    }
];