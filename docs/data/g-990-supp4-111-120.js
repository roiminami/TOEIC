// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1121-1130.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "performance review",
        pos: "短",
        ipa: "/pərˈfɔːrməns rɪˌvjuː/",
        cn: "绩效评估，工作考核",
        jp: "人事評価、業績評価、パフォーマンスレビュー",
        family: "performance / review / employee evaluation",
        tips: "人力资源与薪酬晋升必考：annual performance review（年度绩效评估），conduct a performance review（进行绩效考核）。",
        desc: "All staff undergo an annual performance review."
    },
    {
        word: "plenty of",
        pos: "短",
        ipa: "/ˈplenti əv/",
        cn: "大量的，充足的（可接可数复数或不可数名词）",
        jp: "たっぷりの、十分な、たくさんの",
        family: "plentiful / plenty",
        tips: "场地容量与时间库存高频：plenty of parking spaces（充足的停车位），plenty of time/room（充足的时间/空间）。",
        desc: "The venue has plenty of free parking spaces."
    },
    {
        word: "press conference",
        pos: "短",
        ipa: "/ˈpres ˌkɑːnfərəns/",
        cn: "新闻发布会，记者招待会",
        jp: "記者会見",
        family: "press / press release / news conference",
        tips: "企业并购与高管声明高频：hold/call a press conference（召开新闻发布会），announce at a press conference（在记者会上宣布）。",
        desc: "The CEO will hold a press conference tomorrow."
    },
    {
        word: "press release",
        pos: "短",
        ipa: "/ˈpres rɪˌliːs/",
        cn: "新闻稿，新闻通稿",
        jp: "プレスリリース、報道発表資料",
        family: "release / for immediate release / media release",
        tips: "Part 7 阅读文章体裁必考：issue an official press release（发布官方新闻稿），according to a recent press release（根据近期发布的新闻稿）。",
        desc: "The company issued a press release about the merger."
    },
    {
        word: "quite a bit",
        pos: "短",
        ipa: "/ˌkwaɪt ə ˈbɪt/",
        cn: "相当多，不少（修饰不可数名词或动词，接名词时用 quite a bit of）",
        jp: "かなりたくさん、相当に",
        family: "quite a bit of / a bit of",
        tips: "工作量与项目进展口语/邮件高频：quite a bit of research/time（相当多的调研/时间），improve quite a bit（改善了不少）。",
        desc: "The renovation cost quite a bit of money."
    },
    {
        word: "quite a few",
        pos: "短",
        ipa: "/ˌkwaɪt ə ˈfjuː/",
        cn: "相当多，好几个（后接可数名词复数）",
        jp: "かなりの数の、少なからず（可算名詞の複数形を伴う）",
        family: "a few / few / quite a lot of",
        tips: "参会人数与客户反馈数量高频：quite a few inquiries/applicants（相当多的咨询/申请者），quite a few changes（不少改动）。",
        desc: "Quite a few clients attended the product launch."
    },
    {
        word: "rain date",
        pos: "短",
        ipa: "/ˈreɪn deɪt/",
        cn: "（户外活动因雨延期的）顺延日期，雨天备选日期",
        jp: "雨天順延日、予備日",
        family: "inclement weather / postpone / reschedule",
        tips: "公司野餐、户外音乐会与社区活动公告必考：scheduled for Saturday, with a rain date of Sunday（定于周六举行，若下雨则顺延至周日）。",
        desc: "The outdoor festival has a rain date of Sunday."
    },
    {
        word: "raw materials",
        pos: "短",
        ipa: "/ˌrɔː məˈtɪriəlz/",
        cn: "原材料，原料",
        jp: "原材料、原料",
        family: "material / raw / supply chain",
        tips: "制造业采购与成本核算必考：shortage of raw materials（原材料短缺），source raw materials locally（在当地采购原材料）。",
        desc: "Rising costs of raw materials affected factory profits."
    },
    {
        word: "reach out to",
        pos: "短",
        ipa: "/ˌriːtʃ ˈaʊt tuː/",
        cn: "联系，接洽，向……伸出援手",
        jp: "〜に連絡を取る、アプローチする、手を差し伸べる",
        family: "reach / get in touch with / contact",
        tips: "商务沟通与客户开发高频：reach out to prospective clients（联系潜在客户），feel free to reach out to HR（随时联系人力资源部）。",
        desc: "Please reach out to support if you need help."
    },
    {
        word: "report to work",
        pos: "短",
        ipa: "/rɪˈpɔːrt tə wɜːrk/",
        cn: "报到上班，到岗工作",
        jp: "出勤する、職場に出社する",
        family: "report for duty / shift / workplace",
        tips: "排班通知、恶劣天气复工与新员工入职必考：report to work on Monday morning（周一上午报到上班），unable to report to work（无法到岗）。",
        desc: "New hires must report to work at 8:30 A.M."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "performance review",
        category: "简单",
        stem: "All employees undergo a formal ________ with their department supervisor every December to evaluate annual goals and discuss salary adjustments.",
        options: ["performance review", "press release", "press conference", "rain date"],
        correct: "performance review",
        explanations: {
            guide: "人力资源考核复合名词考点。undergo a formal ________ with their department supervisor every December to evaluate annual goals 结合所有员工每年十二月都会与部门主管进行一次正式的“绩效评估”以考核年度目标并讨论调薪，选 performance review。",
            family: "performance review (n.绩效评估) | press release (n.新闻稿) | press conference (n.新闻发布会) | rain date (n.雨天备选日期)。",
            details: "undergo an annual performance review 属于HR管理制度与员工手册核心词组。",
            cn: "所有员工每年十二月都会与部门主管进行一次正式的绩效评估，以考核年度目标并讨论薪资调整。",
            jp: "すべての従業員は毎年12月に部門の上司と正式な人事評価（performance review）を受け、年間目標の評価と給与調整について話し合います。"
        }
    },
    {
        id: 2,
        target: "press release",
        category: "简单",
        stem: "According to an official ________ distributed to financial journalists this morning, the two regional banks plan to merge by next spring.",
        options: ["press release", "performance review", "rain date", "raw materials"],
        correct: "press release",
        explanations: {
            guide: "企业公关通稿复合名词考点。According to an official ________ distributed to financial journalists this morning 结合根据今早分发给财经记者的一份官方“新闻稿”，两家地区银行计划于明年春天合并，选 press release。",
            family: "press release (n.新闻稿/通稿) | performance review (n.绩效评估) | rain date (n.雨天顺延日) | raw materials (n.原材料)。",
            details: "distribute/issue an official press release 属于企业公关传播与Part 7 阅读文章体裁高频搭配。",
            cn: "根据今天上午分发给财经记者的一份官方新闻稿，这两家地区银行计划在明年春天完成合并。",
            jp: "今朝、金融ジャーナリストに配布された公式のプレスリリース（press release）によると、その2つの地域銀行は来春までに合併する計画です。"
        }
    },
    {
        id: 3,
        target: "raw materials",
        category: "简单",
        stem: "Because the cost of imported ________ such as aluminum and copper has surged, the appliance factory adjusted its wholesale pricing.",
        options: ["raw materials", "performance reviews", "press conferences", "rain dates"],
        correct: "raw materials",
        explanations: {
            guide: "制造业供应链复合名词考点。the cost of imported ________ such as aluminum and copper has surged 结合由于铝和铜等进口“原材料”成本飙升，该家电厂调整了批发定价，选 raw materials。",
            family: "raw materials (n.原材料) | performance reviews (n.绩效评估复数) | press conferences (n.新闻发布会复数) | rain dates (n.雨天备选日复数)。",
            details: "imported raw materials such as aluminum and copper 属于制造业成本分析与采购汇报核心词组。",
            cn: "由于铝和铜等进口原材料的成本飙升，该家电制造厂调整了其批发定价。",
            jp: "アルミニウムや銅などの輸入原材料（raw materials）のコストが急騰したため、その家電工場は卸売価格を調整しました。"
        }
    },
    {
        id: 4,
        target: "rain date",
        category: "简单",
        stem: "The annual corporate picnic is scheduled for Saturday, June 14, with a ________ of Sunday, June 15, in case of severe thunderstorms.",
        options: ["rain date", "press release", "performance review", "press conference"],
        correct: "rain date",
        explanations: {
            guide: "户外活动备选日期复合名词考点。scheduled for Saturday, June 14, with a ________ of Sunday, June 15, in case of severe thunderstorms 结合年度公司野餐定于6月14日周六举行，如遇强雷暴天气则设6月15日周日为“雨天顺延日期”，选 rain date。",
            family: "rain date (n.雨天备选日期/顺延日) | press release (n.新闻稿) | performance review (n.绩效评估) | press conference (n.新闻发布会)。",
            details: "with a rain date of + 日期 属于户外团建、音乐节及社区活动公告必考专有名词。",
            cn: "年度公司野餐活动定于6月14日周六举行，如遇强雷暴天气，则顺延至6月15日周日。",
            jp: "毎年恒例の社内ピクニックは6月14日（土）に予定されており、激しい雷雨の場合は6月15日（日）が雨天順延日（rain date）となります。"
        }
    },
    {
        id: 5,
        target: "reach out to",
        category: "简单",
        stem: "If you experience any technical difficulties while setting up your corporate email account, please ________ the IT help desk immediately.",
        options: ["reach out to", "report to work", "plenty of", "quite a few"],
        correct: "reach out to",
        explanations: {
            guide: "祈使句动词短语考点。please ________ the IT help desk immediately 结构中，please 后需接及物动词短语，表达如果您在设置企业邮箱账户时遇到任何技术困难，请立即“联系/接洽”IT服务台，选 reach out to。",
            family: "reach out to (联系/接洽/求助) | report to work (报到上班，不及物动词短语，不直接接宾语 the IT help desk) | plenty of (大量的) | quite a few (相当多)。",
            details: "reach out to the IT help desk / customer support 属于职场沟通与售后服务指南最高频搭配。",
            cn: "如果您在设置公司电子邮件账户时遇到任何技术困难，请立即联系IT服务台。",
            jp: "社内メールアカウントの設定中に技術的な問題が発生した場合は、直ちにITヘルプデスクにご連絡（reach out to）ください。"
        }
    },
    {
        id: 6,
        target: "report to work",
        category: "简单",
        stem: "Due to icy road conditions caused by the overnight blizzard, nonessential office personnel do not need to ________ until 11:00 A.M.",
        options: ["report to work", "reach out to", "plenty of", "quite a bit"],
        correct: "report to work",
        explanations: {
            guide: "考勤出勤动词短语考点。nonessential office personnel do not need to ________ until 11:00 A.M. 结合由于夜间暴风雪导致路面结冰，非必要办公人员在上午11:00前无需“到岗上班/报到上班”，选 report to work。",
            family: "report to work (报到上班/到岗工作) | reach out to (联系，后需接宾语) | plenty of (大量的) | quite a bit (相当多)。",
            details: "report to work until 11:00 A.M. 属于恶劣天气紧急通知与企业排班管理核心搭配。",
            cn: "由于夜间暴风雪导致路面结冰，非必要办公人员在上午11:00之前无需到岗上班。",
            jp: "夜間の猛吹雪による路面凍結のため、急を要さないオフィススタッフは午前11時まで出勤する（report to work）必要はありません。"
        }
    },
    {
        id: 7,
        target: "press conference",
        category: "中等",
        stem: "Reporters from major international business outlets gathered at the hotel ballroom for the automaker's live ________ unveiling its electric vehicle lineup.",
        options: ["press conference", "performance review", "rain date", "raw materials"],
        correct: "press conference",
        explanations: {
            guide: "媒体发布活动复合名词考点。Reporters... gathered at the hotel ballroom for the automaker's live ________ unveiling its electric vehicle lineup 结合来自主要国际商业媒体的记者齐聚酒店宴会厅，参加这家汽车制造商发布其电动汽车系列的现场“新闻发布会/记者招待会”，选 press conference。",
            family: "press conference (n.新闻发布会/记者招待会) | performance review (n.绩效评估) | rain date (n.雨天顺延日) | raw materials (n.原材料)。",
            details: "gather for a live press conference 属于企业重大产品发布与媒体公关新闻高频场景表达。",
            cn: "来自各大国际商业媒体的记者齐聚酒店宴会厅，出席这家汽车制造商揭晓其电动汽车产品线的现场新闻发布会。",
            jp: "主要な国際ビジネスメディアの記者たちがホテルのボールルームに集まり、その自動車メーカーが電気自動車ラインナップを発表する生中継の記者会見（press conference）に臨みました。"
        }
    },
    {
        id: 8,
        target: "plenty of",
        category: "中等",
        stem: "Attendees arriving early at the convention center will find ________ complimentary refreshments and seating in the main atrium.",
        options: ["plenty of", "quite a few", "quite a bit", "reach out to"],
        correct: "plenty of",
        explanations: {
            guide: "修饰不可数名词限定短语考点。will find ________ complimentary refreshments and seating in the main atrium 结构中，seating 为不可数名词，refreshments 为复数名词，plenty of 既可修饰不可数名词又可修饰复数名词，意为“充足的/大量的”，选 plenty of。",
            family: "plenty of (大量的/充足的，兼修饰可数复数与不可数名词) | quite a few (相当多，仅修饰可数复数，不可修饰 seating) | quite a bit (副词短语，接名词时需加 of) | reach out to (联系)。",
            details: "plenty of refreshments and seating 属于会议后勤保障与场馆设施介绍高频搭配，注意 quite a few 不能修饰不可数名词 seating。",
            cn: "提前抵达会议中心的参会者将在主中庭享用到充足的免费茶点和座位。",
            jp: "コンベンションセンターに早く到着した参加者は、メインアトリウムで十分な（plenty of）無料の軽食と座席を利用できます。"
        }
    },
    {
        id: 9,
        target: "quite a few",
        category: "中等",
        stem: "________ international distributors visited our exhibition booth on the opening day of the trade fair to inquire about wholesale partnerships.",
        options: ["Quite a few", "Quite a bit", "Reach out to", "Report to work"],
        correct: "Quite a few",
        explanations: {
            guide: "修饰可数名词复数限定短语考点。________ international distributors visited our exhibition booth 结构中，distributors 为可数名词复数，表达“相当多的/不少”国际分销商在展会开幕当天参观了我们的展位，选 Quite a few。",
            family: "Quite a few (相当多的/不少，接可数复数) | Quite a bit (接不可数名词时需加 of，即 quite a bit of) | Reach out to (联系) | Report to work (报到上班)。",
            details: "Quite a few + 复数名词 属于展会战报与销售总结高频数量表达。",
            cn: "在贸易展览会开幕当天，相当多的国际分销商参观了我们的展位，咨询批发合作事宜。",
            jp: "見本市の初日には、かなりの数の（Quite a few）海外販売代理店が当社の展示ブースを訪れ、卸売パートナーシップについて問い合わせました。"
        }
    },
    {
        id: 10,
        target: "quite a bit",
        category: "中等",
        stem: "Although the enterprise software migration took ________ of technical planning, the transition went smoothly without any server downtime.",
        options: ["quite a bit", "quite a few", "plenty of", "report to work"],
        correct: "quite a bit",
        explanations: {
            guide: "固定数量短语搭配考点。took ________ of technical planning 结构中，空格后已有介词 of 且修饰不可数名词 planning，构成固定搭配 quite a bit of（相当多的），表达尽管企业软件迁移耗费了“相当多的”技术规划工作，但过渡十分顺利，选 quite a bit。",
            family: "quite a bit (与 of 连用构成 quite a bit of，修饰不可数名词) | quite a few (后直接接复数名词，不加 of) | plenty of (已自带 of，不可与空格后的 of 重复) | report to work (报到上班)。",
            details: "注意空格后自带介词 of：plenty of 会造成 of 重复，quite a few 不接 of 且不修饰不可数名词 planning，故只能选 quite a bit。",
            cn: "尽管这次企业软件迁移耗费了相当多的技术规划工作，但整个过渡过程非常顺利，没有出现任何服务器停机。",
            jp: "企業向けソフトウェアの移行にはかなりの（quite a bit of）技術的な計画が必要でしたが、サーバーのダウンタイムもなく移行はスムーズに進みました。"
        }
    },
    {
        id: 11,
        target: "reach out to",
        category: "中等",
        stem: "Our business development associates proactively ________ prospective corporate clients in emerging markets to introduce our logistics solutions.",
        options: ["reach out to", "report to work", "plenty of", "quite a few"],
        correct: "reach out to",
        explanations: {
            guide: "复数主语谓语动词短语考点。Our business development associates proactively ________ prospective corporate clients... 结构中，主语为复数 associates，缺少一般现在时谓语动词短语，表达业务拓展专员主动“联系/接洽”新兴市场的潜在企业客户，选 reach out to。",
            family: "reach out to (联系/接洽/接触) | report to work (报到上班，不及物短语) | plenty of (大量的) | quite a few (相当多)。",
            details: "proactively reach out to prospective clients 属于市场营销与销售团队职责描述高频表达。",
            cn: "我们的业务拓展专员积极主动地联系新兴市场的潜在企业客户，向他们推介我们的物流解决方案。",
            jp: "当社の事業開発担当者は、物流ソリューションを紹介するため、新興市場の見込み法人顧客に積極的にアプローチ・連絡（reach out to）しています。"
        }
    },
    {
        id: 12,
        target: "report to work",
        category: "中等",
        stem: "All newly hired warehouse technicians must ________ at the North Gate security office fifteen minutes early to collect their safety equipment.",
        options: ["report to work", "reach out to", "plenty of", "quite a bit"],
        correct: "report to work",
        explanations: {
            guide: "员工入职报到搭配考点。All newly hired warehouse technicians must ________ at the North Gate security office fifteen minutes early 结合所有新聘用的仓库技术员必须提前十五分钟到北门安保办公室“报到上班”以领取安全装备，选 report to work。",
            family: "report to work (报到上班/到岗) | reach out to (联系，及物短语后需直接接人或机构) | plenty of (大量的) | quite a bit (相当多)。",
            details: "report to work at + 地点 属于新员工录用通知（Onboarding Instructions）高频方位搭配。",
            cn: "所有新聘用的仓库技术员必须提前十五分钟到北门安保办公室报到上班，以领取安全防护装备。",
            jp: "新規採用されたすべての倉庫技術者は、安全装備を受け取るために15分早く北門の警備室に出社・報告（report to work）しなければなりません。"
        }
    },
    {
        id: 13,
        target: "plenty of",
        category: "困难",
        stem: "Because coastal regions receive ________ rainfall throughout the monsoon season, hydroelectric power plants operate at peak capacity.",
        options: ["plentiful", "plenty", "plentifully", "plenties"],
        correct: "plentiful",
        explanations: {
            guide: "同根词前置定语形容词考点。coastal regions receive ________ rainfall throughout the monsoon season 结构中，需要形容词修饰不可数名词 rainfall（降雨量），plentiful 意为“充足的/丰富的”，表达由于沿海地区在季风季节降雨“充沛”，水力发电厂满负荷运转，选 plentiful。",
            family: "plentiful (adj.充足的/丰富的/大量的) | plenty (n./pron./adv.大量，作定语时习惯用 plenty of) | plentifully (adv.丰富地) | plenties (错误形式)。",
            details: "plentiful rainfall/supply/resources 属于能源报告与农业新闻高阶同根词考点，考查 plenty of 的形容词形式 plentiful。",
            cn: "由于沿海地区在季风季节拥有充沛的降雨量，水力发电厂得以满负荷运转。",
            jp: "沿岸地域はモンスーンの季節を通じて豊富な（plentiful）降雨に恵まれるため、水力発電所は最大出力で稼働しています。"
        }
    },
    {
        id: 14,
        target: "raw materials",
        category: "困难",
        stem: "The architectural design studio prioritizes using sustainable, locally sourced building ________ to minimize the environmental footprint of its projects.",
        options: ["materials", "material", "materialize", "materially"],
        correct: "materials",
        explanations: {
            guide: "可数名词复数词义辨析考点。locally sourced building ________ to minimize the environmental footprint 结构中，building materials 为建筑行业核心专有名词，指各类“建筑材料”，通常用复数形式 materials，选 materials。",
            family: "materials (n.材料/原料复数，building/raw materials) | material (n.材料/布料；adj.物质的/实质性的) | materialize (v.实现/具体化) | materially (adv.实质上)。",
            details: "sustainable building materials（可持续建筑材料）与 raw materials（原材料）均为TOEIC工业与环保类文章核心复数名词词组。",
            cn: "该建筑设计工作室优先采用可持续且在当地采购的建筑材料，以最大限度地减少项目的环境足迹。",
            jp: "その建築設計スタジオは、プロジェクトの環境負荷を最小限に抑えるため、持続可能で地元で調達された建築資材（materials）の使用を優先しています。"
        }
    },
    {
        id: 15,
        target: "performance review",
        category: "困难",
        stem: "Despite global supply chain headwinds, the logistics division ________ exceptionally well during the third quarter, exceeding its profit forecast by 15 percent.",
        options: ["performed", "performance", "performer", "performing"],
        correct: "performed",
        explanations: {
            guide: "一般过去时不及物动词谓语考点。the logistics division ________ exceptionally well during the third quarter 结构中，句子缺少谓语动词，during the third quarter 提示为过去发生的状态，perform exceptionally well 意为“表现极其出色”，选过去式 performed。",
            family: "performed (v-ed表现/履行/执行) | performance (n.表现/绩效/演出) | performer (n.表演者/表现优异者) | performing (v-ing)。",
            details: "perform exceptionally well 属于企业季度财报与业绩点评高频动副搭配，考查 performance review 中 performance 的动词形式 perform。",
            cn: "尽管面临全球供应链逆风，物流部门在第三季度仍表现极其出色，超出利润预测百分之十五。",
            jp: "世界的なサプライチェーンの逆風にもかかわらず、物流部門は第3四半期に極めて優れた業績を上げ（performed exceptionally well）、利益予測を15%上回りました。"
        }
    },
    {
        id: 16,
        target: "press release",
        category: "困难",
        stem: "All confidential product specifications are strictly embargoed until the official launch announcement is ________ to the media on Tuesday morning.",
        options: ["released", "release", "releasing", "releases"],
        correct: "released",
        explanations: {
            guide: "一般现在时被动语态过去分词考点。until the official launch announcement is ________ to the media on Tuesday morning 结构中，主语官方发布公告与“发布/公开”之间为被动关系，需在助动词 is 后填入过去分词构成被动语态，选 released。",
            family: "released (v-ed发布/公布/释放) | release (v.原形/n.发布) | releasing (v-ing) | releases (v-三单/n.复数)。",
            details: "announcement is released to the media 属于公关保密协议与产品发布日程通告高频被动句式，考查 press release 中 release 作及物动词的用法。",
            cn: "所有机密产品规格在周二上午正式发布公告向媒体公开之前均严格保密。",
            jp: "すべての機密製品仕様は、火曜日の朝に公式発表がメディアに公開される（is released）まで厳重に報道管制が敷かれています。"
        }
    },
    {
        id: 17,
        target: "reach out to",
        category: "困难",
        stem: "By establishing regional distribution hubs in Frankfurt and Rotterdam, our products are now easily ________ to customers across Western Europe.",
        options: ["reachable", "reach", "reaching", "reaches"],
        correct: "reachable",
        explanations: {
            guide: "同根词系动词表语形容词考点。our products are now easily ________ to customers across Western Europe 结构中，系动词 are 后接副词 easily 修饰形容词作表语，reachable 意为“可触及的/易获得的/可送达的”，选 reachable。",
            family: "reachable (adj.可到达的/可联系上的/易获得的) | reach (v.到达/联系；n.范围) | reaching (v-ing) | reaches (v-三单/n.复数)。",
            details: "easily reachable to customers 属于供应链布局与客户服务覆盖率宣传高阶派生形容词考题，考查 reach out to 中 reach 的形容词形式 reachable。",
            cn: "通过在法兰克福和鹿特丹建立区域分销中心，我们的产品现在能够轻松送达整个西欧地区的客户手中。",
            jp: "フランクフルトとロッテルダムに地域配送ハブを設立したことで、当社の製品は西ヨーロッパ全域のお客様に容易に届けられる（reachable）ようになりました。"
        }
    },
    {
        id: 18,
        target: "report to work",
        category: "困难",
        stem: "External auditors discovered several minor discrepancies while reviewing the quarterly expense ________ submitted by regional branch managers.",
        options: ["reports", "report", "reported", "reporting"],
        correct: "reports",
        explanations: {
            guide: "可数名词复数词性考点。reviewing the quarterly expense ________ submitted by regional branch managers 结构中，多位地区分公司经理（managers）提交的多份季度费用“报告”需用可数名词复数形式作 reviewing 的宾语，选 reports。",
            family: "reports (n.报告复数/v-三单) | report (n.报告单数/v.报告) | reported (v-ed过去式/分词) | reporting (n./v-ing报告/报道)。",
            details: "quarterly expense reports submitted by managers 属于财务审计与公司内部管理高频复合名词，考查 report to work 中 report 兼作可数名词“报告”的用法。",
            cn: "外部审计师在审阅各地区分公司经理提交的季度费用报告时，发现了几处细微的账目出入。",
            jp: "外部監査人は、地域支店長から提出された四半期経費報告書（expense reports）を精査している際に、いくつかの小さな不一致を発見しました。"
        }
    }
];