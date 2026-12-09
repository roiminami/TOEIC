// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1071-1080.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "hear from",
        pos: "短",
        ipa: "/hɪr frəm/",
        cn: "收到……的来信/电话/消息",
        jp: "〜から連絡をもらう、便りがある",
        family: "hear about / hear of / heard from",
        tips: "商务沟通与求职跟进高频：look forward to hearing from you（期待收到您的回复），haven't heard from the supplier yet（尚未收到供应商消息）。",
        desc: "We look forward to hearing from you soon."
    },
    {
        word: "in a rush",
        pos: "短",
        ipa: "/ɪn ə rʌʃ/",
        cn: "匆忙，急促，赶时间",
        jp: "急いで、慌てて",
        family: "rush / rushed / rushing / in a hurry",
        tips: "日常办公与交货催促高频：be in a rush to finish（急着完成），make a decision in a rush（仓促做决定）。",
        desc: "She left the office in a rush."
    },
    {
        word: "in an effort to do",
        pos: "短",
        ipa: "/ɪn ən ˈefərt tə duː/",
        cn: "为了……，努力去……，旨在……（后接动词原形）",
        jp: "〜するための取り組みとして、〜しようと努めて",
        family: "effort / effortless / make an effort to",
        tips: "企业改革与政策公告必考：in an effort to reduce costs/improve efficiency（为了降低成本/提高效率）。",
        desc: "They cut prices in an effort to boost sales."
    },
    {
        word: "in detail",
        pos: "短",
        ipa: "/ɪn ˈdiːteɪl/",
        cn: "详细地，全面地，逐一地",
        jp: "詳細に、詳しく",
        family: "detail / detailed / detailing",
        tips: "报告说明与合同审阅高频：discuss/explain/review the proposal in detail（详细讨论/解释/审阅提案）。",
        desc: "The manager explained the new policy in detail."
    },
    {
        word: "in fact",
        pos: "短",
        ipa: "/ɪn fækt/",
        cn: "事实上，实际上，确切地说",
        jp: "実際は、それどころか、実は",
        family: "fact / factual / in point of fact",
        tips: "商务报告递进或纠正说明高频：Sales did not drop; in fact, they rose by 8%.（销售额没有下降；事实上还增长了8%。）",
        desc: "The project is not delayed; in fact, it is early."
    },
    {
        word: "in general",
        pos: "短",
        ipa: "/ɪn ˈdʒenərəl/",
        cn: "总的来说，大体上，一般而言",
        jp: "一般的に、概して、全体的に見て",
        family: "general / generally / generalize",
        tips: "市场总结与客户反馈分析高频：In general, customer feedback has been positive.（总体而言，客户反馈一直很积极。）",
        desc: "In general, commuters prefer express trains."
    },
    {
        word: "in order",
        pos: "短",
        ipa: "/ɪn ˈɔːrdər/",
        cn: "整齐，井然有序；妥当，准备就绪；（机器）运转正常",
        jp: "整頓されて、順調で、準備が整って",
        family: "in order to / out of order / orderly",
        tips: "行政检查与差旅准备必考：make sure your travel documents are in order（确保您的旅行证件齐全妥当），keep files in order（保持文件井井有条）。",
        desc: "Please make sure your travel documents are in order."
    },
    {
        word: "in particular",
        pos: "短",
        ipa: "/ɪn pərˈtɪkjələr/",
        cn: "尤其，特别（置于名词后或句中强调重点）",
        jp: "特に、とりわけ",
        family: "particular / particularly",
        tips: "市场细分与产品偏好分析高频：Asian markets, in particular, showed strong growth.（尤其是亚洲市场表现出强劲增长。）",
        desc: "We need to improve customer service in particular."
    },
    {
        word: "in person",
        pos: "短",
        ipa: "/ɪn ˈpɜːrsn/",
        cn: "亲自，当面，现场（而非通过电话或网络）",
        jp: "直接、本人自ら、対面で",
        family: "personal / personally / personnel",
        tips: "办事流程与会议出席必考：apply/register/pick up in person（亲自申请/现场报名/当面领取），attend the meeting in person（亲自出席会议）。",
        desc: "Applicants must submit the form in person."
    },
    {
        word: "in place of",
        pos: "短",
        ipa: "/ɪn pleɪs əv/",
        cn: "代替，取代，顶替（同 instead of）",
        jp: "〜の代わりに",
        family: "take the place of / in place",
        tips: "人事代班与物料替换高频：use recycled paper in place of plastic（用再生纸代替塑料），attend in place of the director（代替总监出席）。",
        desc: "Ms. Sato will attend the conference in place of Mr. Lee."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "in person",
        category: "简单",
        stem: "To verify identity and prevent fraud, all new bank account holders must sign the signature card ________ at a local branch.",
        options: ["in person", "in general", "in detail", "in a rush"],
        correct: "in person",
        explanations: {
            guide: "办理方式状语考点。sign the signature card ________ at a local branch 结合为核实身份并防欺诈，所有新开户人必须前往当地网点“亲自/当面”签署印鉴卡，选 in person。",
            family: "in person (亲自/当面) | in general (总的来说) | in detail (详细地) | in a rush (匆忙地)。",
            details: "sign/apply in person at a local branch 属于银行业务、政务办理及取件通知最高频固定搭配。",
            cn: "为核实身份并防止欺诈，所有新银行开户人都必须亲自前往当地分行签署印鉴卡。",
            jp: "本人確認を行い詐欺を防止するため、すべての新規銀行口座開設者は地元の支店で直接（in person）署名カードにサインする必要があります。"
        }
    },
    {
        id: 2,
        target: "in an effort to do",
        category: "简单",
        stem: "The logistics company upgraded its delivery fleet to electric vans ________ reduce carbon emissions across urban routes.",
        options: ["in an effort to", "in place of", "in order", "in fact"],
        correct: "in an effort to",
        explanations: {
            guide: "目的状语短语考点。________ reduce carbon emissions across urban routes 结构中，空格后直接接动词原形 reduce，表达物流公司将车队升级为电动货车“旨在/为了”减少城市路线的碳排放，选 in an effort to。",
            family: "in an effort to (为了/旨在，后接动词原形) | in place of (代替，后接名词或动名词) | in order (整齐/妥当，不直接接动词原形) | in fact (事实上)。",
            details: "in an effort to + 动词原形 属于企业ESG报告、战略转型及新闻通稿核心高频句式。",
            cn: "这家物流公司将其配送车队升级为电动货车，旨在减少城市配送路线的碳排放。",
            jp: "その物流会社は、都市部の配送ルートにおける炭素排出量を削減する取り組みの一環として（in an effort to）、配送車両を電気バンにアップグレードしました。"
        }
    },
    {
        id: 3,
        target: "in detail",
        category: "简单",
        stem: "During tomorrow's budget review meeting, the chief financial officer will explain the proposed cost-cutting measures ________.",
        options: ["in detail", "in person", "in a rush", "in fact"],
        correct: "in detail",
        explanations: {
            guide: "方式状语短语考点。will explain the proposed cost-cutting measures ________ 结合在明天的预算审查会议上，首席财务官将“详细地”解释拟议的削减成本措施，选 in detail。",
            family: "in detail (详细地/全面地) | in person (亲自) | in a rush (匆忙地) | in fact (事实上)。",
            details: "explain/discuss ... in detail 属于会议通知与项目汇报核心高频搭配。",
            cn: "在明天的预算审查会议上，首席财务官将详细解释拟议的成本削减措施。",
            jp: "明日の予算見直し会議において、最高財務責任者が提案されたコスト削減策について詳細に（in detail）説明します。"
        }
    },
    {
        id: 4,
        target: "in place of",
        category: "简单",
        stem: "Because the vice president of marketing is traveling overseas, Ms. Alvarez will chair the product launch briefing ________ him.",
        options: ["in place of", "in an effort to", "in detail", "in general"],
        correct: "in place of",
        explanations: {
            guide: "替代关系介词短语考点。will chair the product launch briefing ________ him 结合由于市场部副总裁正在海外出差，阿尔瓦雷斯女士将“代替/顶替”他主持产品发布简报会，选 in place of。",
            family: "in place of (代替/取代) | in an effort to (为了) | in detail (详细地) | in general (总的来说)。",
            details: "attend/chair a meeting in place of sb. 属于人事代理与会议纪要高频固定搭配。",
            cn: "由于市场部副总裁正在海外出差，阿尔瓦雷斯女士将代替他主持产品发布简报会。",
            jp: "マーケティング担当副社長が海外出張中のため、アルバレス氏が彼の代わりに（in place of）製品発表ブリーフィングの議長を務めます。"
        }
    },
    {
        id: 5,
        target: "hear from",
        category: "简单",
        stem: "Human resources expects to ________ all shortlisted candidates regarding final interview times by the end of this week.",
        options: ["hear from", "in order", "in a rush", "in fact"],
        correct: "hear from",
        explanations: {
            guide: "不定式动词短语考点。expects to ________ all shortlisted candidates regarding final interview times 结构中，不定式符号 to 后需接动词原形短语，表达人力资源部预计将在本周末前“收到……的回复/消息”，选 hear from。",
            family: "hear from (收到……的来信/消息) | in order (介词短语，整齐/妥当) | in a rush (介词短语，匆忙) | in fact (介词短语，事实上)。",
            details: "hear from sb. regarding... 属于招聘通知与商务邮件跟进最高频动词搭配。",
            cn: "人力资源部预计将在本周末前收到所有入围候选人关于最终面试时间的回复。",
            jp: "人事部は、今週末までに最終面接の日程に関して、最終候補者全員から連絡をもらう（hear from）予定です。"
        }
    },
    {
        id: 6,
        target: "in general",
        category: "简单",
        stem: "________, commuters living in the northern suburbs prefer taking the express commuter rail rather than driving during peak hours.",
        options: ["In general", "In person", "In detail", "In a rush"],
        correct: "In general",
        explanations: {
            guide: "句首概括副词短语考点。________, commuters living in the northern suburbs prefer... 结合“总的来说/一般而言”，居住在北郊的通勤者更喜欢在高峰时段乘坐快线通勤铁路而非开车，选 In general。",
            family: "In general (总的来说/一般而言) | In person (亲自) | In detail (详细地) | In a rush (匆忙地)。",
            details: "In general, ... 置于句首常用于调研报告总结、交通观察或消费趋势归纳。",
            cn: "总的来说，居住在北郊的通勤者更喜欢在高峰时段乘坐快线通勤铁路，而不是开车。",
            jp: "一般的に（In general）、北部郊外に住む通勤者は、ピーク時間帯に車を運転するよりも急行通勤鉄道を利用することを好みます。"
        }
    },
    {
        id: 7,
        target: "in particular",
        category: "中等",
        stem: "The hospitality group plans to expand across Southeast Asia, targeting boutique beach resorts in Thailand and Vietnam ________.",
        options: ["in particular", "in order", "in a rush", "in place of"],
        correct: "in particular",
        explanations: {
            guide: "句末重点强调短语考点。targeting boutique beach resorts in Thailand and Vietnam ________ 结合该酒店集团计划在东南亚扩张，“尤其/特别”瞄准泰国和越南的精品海滨度假村，选 in particular。",
            family: "in particular (尤其/特别) | in order (整齐/妥当) | in a rush (匆忙) | in place of (代替)。",
            details: "in particular 常置于被强调的名词短语之后或句末，用于从大范围中突出重点对象。",
            cn: "该酒店集团计划在东南亚地区进行扩张，尤其瞄准泰国和越南的精品海滨度假村。",
            jp: "そのホスピタリティグループは東南アジア全域での事業拡大を計画しており、特に（in particular）タイとベトナムのブティックビーチリゾートをターゲットにしています。"
        }
    },
    {
        id: 8,
        target: "in order",
        category: "中等",
        stem: "Before departing for an international assignment, employees must verify with the legal department that their visas and work permits are ________.",
        options: ["in order", "in a rush", "in person", "in detail"],
        correct: "in order",
        explanations: {
            guide: "表语状态短语考点。verify with the legal department that their visas and work permits are ________ 结合在出发前往海外外派任务前，员工必须与法务部核实其签证和工作许可证均“齐全妥当/准备就绪”，选 in order。",
            family: "in order (妥当/齐全/井然有序) | in a rush (匆忙) | in person (亲自) | in detail (详细地)。",
            details: "documents/visas are in order 属于国际商务差旅与合规审查高频地道表达，意为“证件合法有效、一应俱全”。",
            cn: "在出发执行国际外派任务之前，员工必须向法务部核实其签证和工作许可证均已齐全妥当。",
            jp: "海外赴任に出発する前に、従業員はビザと就労許可証がすべて整っている（are in order）ことを法務部門に確認しなければなりません。"
        }
    },
    {
        id: 9,
        target: "in fact",
        category: "中等",
        stem: "Contrary to early analyst predictions, demand for printed hardcover books did not decline; ________, sales rose by nine percent last year.",
        options: ["in fact", "in a rush", "in person", "in order"],
        correct: "in fact",
        explanations: {
            guide: "转折递进衔接短语考点。demand for printed hardcover books did not decline; ________, sales rose by nine percent last year 结合与早期分析师预测相反，精装纸质书的需求并未下降；“事实上”，去年销售额还增长了9%，选 in fact。",
            family: "in fact (事实上/实际上) | in a rush (匆忙地) | in person (亲自) | in order (整齐/妥当)。",
            details: "not A; in fact, B 属于财经新闻与市场报告中纠正错误预期、引出真实数据的核心衔接结构。",
            cn: "与早期分析师的预测相反，精装纸质书的需求并未下滑；事实上，去年销售额还增长了百分之九。",
            jp: "初期のアナリストの予測に反して、ハードカバーの印刷書籍の需要は減少しませんでした。実際（in fact）、昨年の売上は9%増加しました。"
        }
    },
    {
        id: 10,
        target: "in a rush",
        category: "中等",
        stem: "Because the quarterly audit report was compiled ________, several minor typographical errors went unnoticed before printing.",
        options: ["in a rush", "in person", "in order", "in general"],
        correct: "in a rush",
        explanations: {
            guide: "动作方式状语考点。was compiled ________, several minor typographical errors went unnoticed 结合由于季度审计报告编写得过于“匆忙/仓促”，几处小排版错误在印刷前未被察觉，选 in a rush。",
            family: "in a rush (匆忙地/仓促地) | in person (亲自) | in order (整齐/井然有序) | in general (总的来说)。",
            details: "compile/prepare a report in a rush 属于职场失误复盘与工作质量提醒场景高频搭配。",
            cn: "由于季度审计报告编写得过于匆忙，几处细微的排版错误在印刷前未能被察觉。",
            jp: "四半期監査報告書が急いで（in a rush）作成されたため、印刷前にいくつかの小さな誤植が見過ごされました。"
        }
    },
    {
        id: 11,
        target: "in an effort to do",
        category: "中等",
        stem: "________ attract top software engineering talent, the fintech startup introduced four-day workweeks and generous equity grants.",
        options: ["In an effort to", "In place of", "In general", "In detail"],
        correct: "In an effort to",
        explanations: {
            guide: "句首目的状语短语考点。________ attract top software engineering talent, the fintech startup introduced... 结构中，空格后直接接动词原形 attract，表达“为了/旨在”吸引顶尖软件工程人才，该金融科技初创公司推出了四天工作制，选 In an effort to。",
            family: "In an effort to (为了/旨在，接动词原形) | In place of (代替，接名词或动名词) | In general (总的来说) | In detail (详细地)。",
            details: "In an effort to + 动词原形 置于句首引导目的状语，是TOEIC Part 5/6/7 商业新闻报道极高频句型。",
            cn: "为了吸引顶尖的软件工程人才，这家金融科技初创公司推出了每周四天工作制和丰厚的股权激励。",
            jp: "優秀なソフトウェアエンジニアリング人材を惹きつけるため（In an effort to）、そのフィンテック系スタートアップは週4日勤務制と手厚い株式報酬を導入しました。"
        }
    },
    {
        id: 12,
        target: "in place of",
        category: "中等",
        stem: "Many eco-conscious food manufacturers are adopting biodegradable cornstarch packaging ________ conventional single-use plastics.",
        options: ["in place of", "in an effort to", "in order", "in fact"],
        correct: "in place of",
        explanations: {
            guide: "环保材料替代介词短语考点。adopting biodegradable cornstarch packaging ________ conventional single-use plastics 结合许多具有环保意识的食品制造商正采用可生物降解玉米淀粉包装“代替”传统一次性塑料，选 in place of。",
            family: "in place of (代替/取代) | in an effort to (为了) | in order (整齐/妥当) | in fact (事实上)。",
            details: "adopt A in place of B 属于可持续发展报告与绿色供应链高频替换搭配。",
            cn: "许多具有环保意识的食品制造商正采用可生物降解的玉米淀粉包装来代替传统的一次性塑料。",
            jp: "環境に配慮する多くの食品メーカーが、従来の使い捨てプラスチックの代わりに（in place of）生分解性コーンスターチ包装を採用しています。"
        }
    },
    {
        id: 13,
        target: "in particular",
        category: "困难",
        stem: "The architectural preservation society is ________ interested in restoring historic train stations built during the nineteenth century.",
        options: ["particularly", "particular", "particulars", "particularity"],
        correct: "particularly",
        explanations: {
            guide: "同根词副词修饰形容词考点。is ________ interested in restoring historic train stations 结构中，助动词 is 与形容词 interested 之间需填入副词作程度状语，表达建筑保护协会“尤其/特别”热衷于修复十九世纪建造的历史火车站，选 particularly。",
            family: "particularly (adv.尤其/特别) | particular (adj.特别的/挑剔的) | particulars (n.细节/详情) | particularity (n.独特性)。",
            details: "be particularly interested in... 属于企业偏好、市场调研与机构简介最高频副词搭配。particular 为形容词，不可修饰形容词 interested。",
            cn: "该建筑保护协会尤其热衷于修复建于十九世纪的历史悠久的火车站。",
            jp: "その建築保存協会は、19世紀に建設された歴史ある鉄道駅の修復に特に（particularly）関心を寄せています。"
        }
    },
    {
        id: 14,
        target: "in person",
        category: "困难",
        stem: "All employee medical records and salary histories are treated as strictly ________ information accessible only to authorized HR personnel.",
        options: ["personal", "personally", "personnel", "personify"],
        correct: "personal",
        explanations: {
            guide: "同根词前置定语形容词与近形词辨析考点。treated as strictly ________ information 结构中，副词 strictly 修饰形容词作不可数名词 information 的前置定语，表达所有员工医疗记录和薪资历史均被视为严格保密的“个人”信息，选 personal。",
            family: "personal (adj.个人的/私人的) | personally (adv.亲自地/就个人而言) | personnel (n.全体人员/人事部门) | personify (v.拟人化)。",
            details: "personal information（个人信息）vs. personnel（全体员工/人事部），是TOEIC Part 5 最高频重音与拼写双杀陷阱。personally 是副词，不可修饰名词 information。",
            cn: "所有员工医疗记录和薪资历史均被视为严格保密的个人信息，仅限获得授权的人事部门人员查阅。",
            jp: "すべての従業員の医療記録および給与履歴は、許可された人事担当者のみがアクセスできる厳重な個人（personal）情報として扱われます。"
        }
    },
    {
        id: 15,
        target: "in detail",
        category: "困难",
        stem: "Please consult the ________ installation manual enclosed in the shipping box before connecting the server rack to the main power grid.",
        options: ["detailed", "detail", "detailing", "details"],
        correct: "detailed",
        explanations: {
            guide: "同根词形容词作前置定语考点。the ________ installation manual enclosed in the shipping box 结构中，定冠词 the 与名词短语 installation manual 之间需填入形容词作定语，表达请查阅包装箱内附带的“详尽的/详细的”安装手册，选 detailed。",
            family: "detailed (adj.详细的/详尽的；v-ed) | detail (n.细节；v.详述) | detailing (v-ing/n.细节处理) | details (n.复数/v-三单)。",
            details: "a detailed manual/report/schedule 属于技术文档与商务报告高频词组，考查 in detail 中 detail 的形容词形式 detailed。",
            cn: "在将服务器机架连接到主电网之前，请先查阅包装箱内附带的详尽安装手册。",
            jp: "サーバーラックを主電源網に接続する前に、配送箱に同梱されている詳細な（detailed）設置マニュアルをご確認ください。"
        }
    },
    {
        id: 16,
        target: "in general",
        category: "困难",
        stem: "While regional preferences vary slightly, consumers ________ favor eco-friendly household detergents packaged in refillable containers.",
        options: ["generally", "general", "generalize", "generality"],
        correct: "generally",
        explanations: {
            guide: "同根词副词修饰及物动词考点。consumers ________ favor eco-friendly household detergents 结构中，主语 consumers 与谓语动词 favor 之间需填入副词作状语，表达尽管地区偏好略有不同，消费者“普遍/通常”青睐可重复灌装容器包装的环保家用洗涤剂，选 generally。",
            family: "generally (adv.普遍地/通常/一般地) | general (adj.一般的/总的；n.将军) | generalize (v.概括/推广) | generality (n.概论)。",
            details: "consumers generally favor... 属于市场调研报告与消费趋势分析高频动副搭配。general 为形容词，不可修饰谓语动词 favor。",
            cn: "尽管各地区偏好略有差异，但消费者普遍青睐采用可重复灌装容器包装的环保家用洗涤剂。",
            jp: "地域によって好みに多少の違いはあるものの、消費者は一般的に（generally）、詰め替え可能な容器に入った環境に優しい家庭用洗剤を好みます。"
        }
    },
    {
        id: 17,
        target: "in order",
        category: "困难",
        stem: "The archive librarian spent two weeks systematically ________ thousands of historical municipal land deeds by date and district.",
        options: ["ordering", "order", "orderly", "orders"],
        correct: "ordering",
        explanations: {
            guide: "spend time doing 动名词与熟词僻义考点。spent two weeks systematically ________ thousands of historical municipal land deeds 结构中，spent + 时间段后必须接动名词，order 在此处作及物动词意为“整理/排列/使井然有序”，表达档案管理员花了两周时间按日期和区域系统地“整理排列”数千份历史市政地契，选 ordering。",
            family: "ordering (v-ing整理/排列/订购) | order (n.顺序/订单；v.整理/订购) | orderly (adj.有秩序的/整齐的) | orders (n.复数/v-三单)。",
            details: "spend time ordering documents 属于档案管理与行政文秘高阶考题，考查 in order 中 order 兼作及物动词“使有条理/整理”的用法。",
            cn: "档案管理员花了两周时间，按日期和区域系统地整理排列了数千份历史市政地契。",
            jp: "アーカイブ司書は2週間かけて、数千件の歴史的な市有地権利証書を日付と地区ごとに体系的に整理・配列する（ordering）作業を行いました。"
        }
    },
    {
        id: 18,
        target: "in fact",
        category: "困难",
        stem: "Every statistical figure cited in the annual environmental impact report must be verified for ________ accuracy prior to publication.",
        options: ["factual", "fact", "factually", "facts"],
        correct: "factual",
        explanations: {
            guide: "同根词前置定语形容词考点。verified for ________ accuracy prior to publication 结构中，介词 for 后接不可数名词 accuracy，需填入形容词作前置定语，factual accuracy 为新闻出版与审计报告核心固定搭配，意为“事实准确性”，选 factual。",
            family: "factual (adj.事实的/真实的/确凿的) | fact (n.事实) | factually (adv.事实上/真实地) | facts (n.复数)。",
            details: "factual accuracy（事实准确性）属于出版校对、年度报告合规审查及公关声明高频专业词组。factually 为副词，不可直接作不可数名词 accuracy 的前置定语。",
            cn: "年度环境影响报告中引用的每一项统计数据在发布前都必须经过核实，以确保事实准确性。",
            jp: "年次環境影響報告書に引用されているすべての統計数値は、公表前に事実の正確性（factual accuracy）について検証されなければなりません。"
        }
    }
];