// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1041-1050.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "box office",
        pos: "短",
        ipa: "/ˈbɑːks ˌɔːfɪs/",
        cn: "售票处（剧院、电影院等）；票房（收入）",
        jp: "チケット売り場、興行収入",
        family: "box office hit / box office receipts",
        tips: "文娱演出与场馆票务高频：pick up tickets at the box office（在售票处取票），break box office records（打破票房纪录）。",
        desc: "You can pick up your tickets at the box office."
    },
    {
        word: "bulletin board",
        pos: "短",
        ipa: "/ˈbʊlətɪn bɔːrd/",
        cn: "布告栏，公告牌，电子公告板",
        jp: "掲示板、電子掲示板",
        family: "bulletin / message board / notice board",
        tips: "办公行政与社区通知高频：post the schedule on the bulletin board（将日程张贴在布告栏上），employee bulletin board（员工公告栏）。",
        desc: "The new shift schedule is on the bulletin board."
    },
    {
        word: "business hours",
        pos: "短",
        ipa: "/ˈbɪznəs ˌaʊərz/",
        cn: "营业时间，办公时间",
        jp: "営業時間、執務時間",
        family: "during business hours / after business hours",
        tips: "客服电话语音与门市公告必考：during regular business hours（在正常营业时间内），extended business hours（延长营业时间）。",
        desc: "Please call our office during regular business hours."
    },
    {
        word: "Can you do me a favor?",
        pos: "短",
        ipa: "/kæn ju duː mi ə ˈfeɪvər/",
        cn: "你能帮我个忙吗？（请求协助的礼貌套语）",
        jp: "お願いがあるのですが／ちょっと手を貸してもらえますか",
        family: "do sb. a favor / ask a favor of sb.",
        tips: "Part 2 职场对话应答高频：Can you do me a favor and print this report?（能帮我个忙把这份报告打印出来吗？）",
        desc: "Can you do me a favor and check these numbers?"
    },
    {
        word: "CEO",
        pos: "短",
        ipa: "/ˌsiː iː ˈoʊ/",
        cn: "首席执行官（Chief Executive Officer）",
        jp: "最高経営責任者",
        family: "CFO / COO / executive officer",
        tips: "公司治理与高管任命高频：newly appointed CEO（新任命的首席执行官），report directly to the CEO（直接向首席执行官汇报）。",
        desc: "The CEO announced a new sustainability initiative."
    },
    {
        word: "checking account",
        pos: "短",
        ipa: "/ˈtʃekɪŋ əˌkaʊnt/",
        cn: "支票账户，活期存款账户",
        jp: "当座預金口座、小切手決済口座",
        family: "savings account / business checking account",
        tips: "银行金融服务与薪资发放高频：open a checking account（开立支票账户），direct deposit into your checking account（直接存入您的支票账户）。",
        desc: "I opened a new business checking account today."
    },
    {
        word: "circulation desk",
        pos: "短",
        ipa: "/ˌsɜːrkjəˈleɪʃn desk/",
        cn: "（图书馆）借还书处，流通服务台",
        jp: "（図書館の）貸出・返却カウンター",
        family: "circulate / circulation / reference desk",
        tips: "图书馆设施与借阅规则高频：return overdue books at the circulation desk（在借还书处归还逾期图书）。",
        desc: "Return all borrowed books to the circulation desk."
    },
    {
        word: "clearance sale",
        pos: "短",
        ipa: "/ˈklɪrəns seɪl/",
        cn: "清仓大甩卖，换季大减价",
        jp: "在庫一掃セール、クリアランスセール",
        family: "clear / clearance items / inventory clearance",
        tips: "商场促销广告与零售运营高频：annual year-end clearance sale（年度年终清仓大甩卖），clearance sale merchandise（清仓特卖商品）。",
        desc: "The store is holding a weekend clearance sale."
    },
    {
        word: "color scheme",
        pos: "短",
        ipa: "/ˈkʌlər skiːm/",
        cn: "色彩搭配，配色方案",
        jp: "配色、カラースキーム、色彩計画",
        family: "scheme / color palette",
        tips: "室内装修、品牌VI与网页设计高频：revise the website's color scheme（修改网站配色方案），neutral color scheme（中性色调配色）。",
        desc: "The designer proposed a modern blue color scheme."
    },
    {
        word: "community service",
        pos: "短",
        ipa: "/kəˈmjuːnəti ˈsɜːrvɪs/",
        cn: "社区服务，公益服务",
        jp: "地域奉仕活動、コミュニティサービス",
        family: "community outreach / volunteer service",
        tips: "企业社会责任（CSR）新闻高频：employee community service program（员工社区公益项目），volunteer for community service（参加社区志愿服务）。",
        desc: "Our staff participated in a local community service project."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "business hours",
        category: "简单",
        stem: "Customer service representatives are available by phone Monday through Friday during regular ________ from 8:30 A.M. to 5:30 P.M.",
        options: ["business hours", "box office", "clearance sale", "community service"],
        correct: "business hours",
        explanations: {
            guide: "客服办公时间短语考点。during regular ________ from 8:30 A.M. to 5:30 P.M. 结合周一至周五正常“营业/办公时间”内客服代表提供电话服务，选 business hours。",
            family: "business hours (n.营业时间/办公时间) | box office (n.售票处) | clearance sale (n.清仓大甩卖) | community service (n.社区服务)。",
            details: "during regular business hours 属于TOEIC客服公告、商店门牌及自动语音留言最高频固定搭配。",
            cn: "周一至周五上午8:30至下午5:30的正常办公时间内，客户服务代表均可提供电话咨询服务。",
            jp: "月曜日から金曜日の午前8時30分から午後5時30分までの通常営業時間（business hours）内は、カスタマーサービス担当者がお電話で対応いたします。"
        }
    },
    {
        id: 2,
        target: "box office",
        category: "简单",
        stem: "Patrons who purchased symphony tickets online may collect their printed passes at the theater ________ one hour prior to the performance.",
        options: ["box office", "circulation desk", "bulletin board", "checking account"],
        correct: "box office",
        explanations: {
            guide: "剧院票务场所名词考点。collect their printed passes at the theater ________ one hour prior to the performance 结合在网上购买交响乐门票的观众可在演出前一小时到剧院“售票处”领取纸质票，选 box office。",
            family: "box office (n.售票处/票房) | circulation desk (n.图书馆借还书处) | bulletin board (n.布告栏) | checking account (n.支票账户)。",
            details: "collect tickets at the box office 属于剧场、音乐厅及体育赛事票务指南高频搭配。",
            cn: "在网上购买交响乐门票的观众，可在演出开始前一小时到剧院售票处领取纸质入场券。",
            jp: "オンラインで交響楽団のチケットを購入されたお客様は、開演の1時間前に劇場のチケット売り場（box office）で印刷されたパスをお受け取りいただけます。"
        }
    },
    {
        id: 3,
        target: "bulletin board",
        category: "简单",
        stem: "Updated factory safety guidelines and weekly shift assignments have been posted on the breakroom ________.",
        options: ["bulletin board", "circulation desk", "box office", "color scheme"],
        correct: "bulletin board",
        explanations: {
            guide: "办公通知张贴设施考点。have been posted on the breakroom ________ 结合更新后的工厂安全指南和每周排班表已张贴在休息室“布告栏/公告牌”上，选 bulletin board。",
            family: "bulletin board (n.布告栏/公告牌) | circulation desk (n.借还书处) | box office (n.售票处) | color scheme (n.配色方案)。",
            details: "post ... on the bulletin board 属于企业内部行政通知与排班发布高频搭配。",
            cn: "更新后的工厂安全指南和每周排班表已张贴在休息室的布告栏上。",
            jp: "更新された工場の安全ガイドラインと週間シフト表は、休憩室の掲示板（bulletin board）に掲示されています。"
        }
    },
    {
        id: 4,
        target: "checking account",
        category: "简单",
        stem: "Small business owners can set up automatic payroll transfers directly from their corporate ________ without incurring monthly wire fees.",
        options: ["checking account", "clearance sale", "color scheme", "circulation desk"],
        correct: "checking account",
        explanations: {
            guide: "银行金融账户复合名词考点。automatic payroll transfers directly from their corporate ________ 结合小企业主可以直接从其公司“支票/活期账户”设置自动薪资转账而无需支付月度电汇费，选 checking account。",
            family: "checking account (n.支票账户/活期账户) | clearance sale (n.清仓大甩卖) | color scheme (n.配色方案) | circulation desk (n.借还书处)。",
            details: "corporate/business checking account 属于银行商业金融服务宣传与财务管理核心词汇。",
            cn: "小企业主可以直接从其公司支票账户设置自动薪资转账，且无需支付每月的电汇手续费。",
            jp: "中小企業の経営者は、毎月の電信送金手数料をかけることなく、法人の当座預金口座（checking account）から直接給与の自動振込を設定できます。"
        }
    },
    {
        id: 5,
        target: "circulation desk",
        category: "简单",
        stem: "University students must present a valid student identification card at the library's main ________ to borrow reference books overnight.",
        options: ["circulation desk", "box office", "bulletin board", "clearance sale"],
        correct: "circulation desk",
        explanations: {
            guide: "图书馆借阅服务台名词考点。at the library's main ________ to borrow reference books overnight 结合大学生必须在图书馆主“借还书处”出示有效学生证才能借阅参考书过夜，选 circulation desk。",
            family: "circulation desk (n.借还书处/流通服务台) | box office (n.售票处) | bulletin board (n.布告栏) | clearance sale (n.清仓特卖)。",
            details: "library's circulation desk 属于校园与公共图书馆场景专有名词，注意不要与 box office（剧院售票处）混淆。",
            cn: "大学生必须在图书馆主借还书处出示有效的学生证，方可办理参考书隔夜外借手续。",
            jp: "大学生が参考書を一晩借りるには、図書館のメインの貸出カウンター（circulation desk）で有効な学生証を提示する必要があります。"
        }
    },
    {
        id: 6,
        target: "clearance sale",
        category: "简单",
        stem: "To make room for its upcoming autumn collection, the department store is hosting a massive ________ with discounts up to 70 percent.",
        options: ["clearance sale", "community service", "checking account", "color scheme"],
        correct: "clearance sale",
        explanations: {
            guide: "零售促销活动复合名词考点。To make room for its upcoming autumn collection, the department store is hosting a massive ________ 结合为即将上市的秋季新品腾出空间，百货商店正在举办一场高达三折的大规模“清仓大甩卖”，选 clearance sale。",
            family: "clearance sale (n.清仓大甩卖) | community service (n.社区服务) | checking account (n.支票账户) | color scheme (n.配色方案)。",
            details: "host a clearance sale to make room for new inventory 属于零售百货促销广告经典逻辑表达。",
            cn: "为即将上市的秋季新品系列腾出陈列空间，该百货商店正在举办一场折扣高达七成的大规模清仓大甩卖。",
            jp: "間もなく登場する秋物コレクションのスペースを確保するため、その百貨店では最大70%割引の大規模なクリアランスセール（clearance sale）を開催しています。"
        }
    },
    {
        id: 7,
        target: "CEO",
        category: "中等",
        stem: "Following the board of directors' unanimous vote, Ms. Patel will succeed Mr. Lindqvist as ________ of the telecommunications group next month.",
        options: ["CEO", "box office", "bulletin board", "color scheme"],
        correct: "CEO",
        explanations: {
            guide: "高管职位头衔缩写考点。succeed Mr. Lindqvist as ________ of the telecommunications group 结合经董事会一致投票通过，帕特尔女士将于下月接替林德奎斯特先生担任该电信集团“首席执行官”，选 CEO。",
            family: "CEO (n.首席执行官) | box office (n.售票处) | bulletin board (n.布告栏) | color scheme (n.配色方案)。",
            details: "succeed sb. as CEO of... 属于企业高管人事变动新闻稿（Press Release）核心高频句式。",
            cn: "经董事会一致投票通过，帕特尔女士将于下个月接替林德奎斯特先生担任该电信集团的首席执行官。",
            jp: "取締役会の全会一致の決議を受け、パテル氏は来月、リンドクヴィスト氏の後任としてその通信グループの最高経営責任者（CEO）に就任します。"
        }
    },
    {
        id: 8,
        target: "color scheme",
        category: "中等",
        stem: "The interior architecture firm selected a calming neutral ________ of beige and soft gray for the renovated hospital waiting lounge.",
        options: ["color scheme", "checking account", "clearance sale", "community service"],
        correct: "color scheme",
        explanations: {
            guide: "室内设计与视觉规划名词考点。a calming neutral ________ of beige and soft gray 结合室内建筑设计事务所为翻新后的医院候诊厅选用了米色和柔和灰色的宁静中性“配色方案”，选 color scheme。",
            family: "color scheme (n.色彩搭配/配色方案) | checking account (n.支票账户) | clearance sale (n.清仓特卖) | community service (n.社区服务)。",
            details: "a neutral color scheme of... 属于建筑装潢、品牌设计及UI改版场景高频专业词组。",
            cn: "这家室内建筑设计事务所为翻新后的医院候诊厅选用了由米色和柔和灰色构成的宁静中性配色方案。",
            jp: "そのインテリア建築事務所は、改装された病院の待合ラウンジにベージュとソフトグレーの落ち着いたニュートラルな配色（color scheme）を採用しました。"
        }
    },
    {
        id: 9,
        target: "community service",
        category: "中等",
        stem: "As part of its corporate social responsibility initiative, the bank grants employees two paid days off each year to perform ________.",
        options: ["community service", "business hours", "box office", "circulation desk"],
        correct: "community service",
        explanations: {
            guide: "企业公益福利名词考点。corporate social responsibility initiative... two paid days off each year to perform ________ 结合作为企业社会责任倡议的一部分，该银行每年给予员工两天带薪休假以开展“社区公益服务”，选 community service。",
            family: "community service (n.社区服务/公益活动) | business hours (n.营业时间) | box office (n.售票处) | circulation desk (n.借还书处)。",
            details: "perform community service 属于企业CSR报告与员工志愿活动通知高频固定搭配。",
            cn: "作为企业社会责任倡议的一部分，该银行每年给予员工两天带薪假期，以支持他们参与社区公益服务。",
            jp: "企業の社会的責任（CSR）イニシアチブの一環として、その銀行は従業員が地域奉仕活動（community service）を行うために毎年2日間の有給休暇を付与しています。"
        }
    },
    {
        id: 10,
        target: "Can you do me a favor?",
        category: "中等",
        stem: "Before you leave for the client presentation, ________ and double-check that the projector cables are packed in the conference bag?",
        options: ["can you do me a favor", "are business hours", "is a clearance sale", "is community service"],
        correct: "can you do me a favor",
        explanations: {
            guide: "职场日常请求协助口语套语考点。Before you leave..., ________ and double-check that... 结合在你出发去给客户做演示之前，“能帮我个忙”再仔细检查一下投影仪线缆是否装进了会议包吗，选 can you do me a favor。",
            family: "can you do me a favor (你能帮我个忙吗) | are business hours (是营业时间) | is a clearance sale (是清仓甩卖) | is community service (是社区服务)。",
            details: "Can you do me a favor and + 动词原形？属于Part 2/3 同事间日常协作请求高频礼貌句型。",
            cn: "在你出发去向客户做演示之前，能帮我个忙，再仔细检查一下投影仪线缆是否已经装进会议包了吗？",
            jp: "クライアントへのプレゼンに出発する前に、ちょっとお願いがあるのですが（can you do me a favor）、プロジェクターのケーブルが会議用バッグに入っているか再確認してもらえますか？"
        }
    },
    {
        id: 11,
        target: "box office",
        category: "中等",
        stem: "Despite mixed reviews from theater critics, the touring Broadway musical became a massive ________ success, selling out every show.",
        options: ["box office", "bulletin board", "checking account", "circulation desk"],
        correct: "box office",
        explanations: {
            guide: "演出票房收入引申定语考点。became a massive ________ success, selling out every show 结合尽管戏剧评论家评价褒贬不一，这部巡演百老汇音乐剧仍取得了巨大的“票房”成功，场场售罄，选 box office。",
            family: "box office (n./adj.票房/售票处) | bulletin board (n.布告栏) | checking account (n.支票账户) | circulation desk (n.借还书处)。",
            details: "box office success/hit 属于文化娱乐产业新闻高频搭配，此处 box office 不仅指售票处，更引申为“票房成绩”。",
            cn: "尽管戏剧评论家们的评价褒贬不一，但这部百老汇巡演音乐剧依然取得了巨大的票房成功，场场门票售罄。",
            jp: "演劇批評家からの評価は賛否両論だったにもかかわらず、そのブロードウェイ・ミュージカルのツアー公演は全公演完売という大々的な興行（box office）成功を収めました。"
        }
    },
    {
        id: 12,
        target: "business hours",
        category: "中等",
        stem: "Urgent technical support tickets submitted outside normal ________ will be routed automatically to our on-call engineering team.",
        options: ["business hours", "clearance sale", "color scheme", "community service"],
        correct: "business hours",
        explanations: {
            guide: "IT运维服务时段考点。submitted outside normal ________ 结合在正常“营业/办公时间”以外提交的紧急技术支持工单将自动转接给我们的值班工程团队，选 business hours。",
            family: "business hours (n.营业时间/办公时间) | clearance sale (n.清仓特卖) | color scheme (n.配色方案) | community service (n.社区服务)。",
            details: "outside normal business hours（在正常营业时间之外）与 during business hours 互为高频对应表达。",
            cn: "在正常办公时间以外提交的紧急技术支持工单，将自动转接至我们的值班工程团队。",
            jp: "通常の営業時間（business hours）外に送信された緊急の技術サポートチケットは、自動的にオンコール（待機）のエンジニアリングチームに転送されます。"
        }
    },
    {
        id: 13,
        target: "circulation desk",
        category: "困难",
        stem: "The regional trade journal has expanded its digital ________ to more than 150,000 paid subscribers across East Asia.",
        options: ["circulation", "circulate", "circulated", "circulating"],
        correct: "circulation",
        explanations: {
            guide: "熟词僻义不可数名词考点。expanded its digital ________ to more than 150,000 paid subscribers 结构中，物主代词 its 与形容词 digital 后需填入名词作宾语，circulation 在出版传媒语境中意为“发行量/订阅量”，表达该区域贸易期刊已将其数字版“发行量”扩大至东亚15万多名付费订户，选 circulation。",
            family: "circulation (n.发行量/流通/循环) | circulate (v.流传/循环/传阅) | circulated (v-ed过去式/分词) | circulating (v-ing)。",
            details: "expand/increase digital circulation 属于报刊出版与广告招商手册核心专业词汇，考查 circulation desk 中 circulation 兼作“报刊发行量”的TOEIC高频考义。",
            cn: "该区域贸易期刊已将其数字版发行量扩大至东亚地区超过15万名付费订阅用户。",
            jp: "その地域業界誌は、東アジア全域で15万人以上の有料購読者へとデジタル版の発行部数（circulation）を拡大しました。"
        }
    },
    {
        id: 14,
        target: "clearance sale",
        category: "困难",
        stem: "All imported industrial machinery must undergo strict customs ________ before the freight forwarder can schedule inland truck delivery.",
        options: ["clearance", "clear", "cleared", "clearing"],
        correct: "clearance",
        explanations: {
            guide: "熟词僻义复合名词考点。must undergo strict customs ________ 结构中，customs clearance 为国际贸易与物流核心专有名词，意为“清关/报关手续”，表达所有进口工业机械必须经过严格的“清关”手续后货运代理才能安排内陆卡车配送，选 clearance。",
            family: "clearance (n.清关/批准/清理) | clear (adj.清楚的；v.清理) | cleared (v-ed过去式/分词) | clearing (v-ing/n.空地)。",
            details: "customs clearance（海关清关）与 clearance sale（清仓特卖）是TOEIC商务英语中 clearance 最高频的两大核心考义。",
            cn: "所有进口工业机械都必须经过严格的海关清关手续，货运代理才能安排内陆卡车配送。",
            jp: "輸入されたすべての産業機械は、貨物運送業者が内陸のトラック配送を手配する前に、厳格な通関手続き（customs clearance）を経なければなりません。"
        }
    },
    {
        id: 15,
        target: "Can you do me a favor?",
        category: "困难",
        stem: "The municipal zoning committee voted overwhelmingly in ________ of approving the mixed-use commercial development project.",
        options: ["favor", "favorable", "favorably", "favored"],
        correct: "favor",
        explanations: {
            guide: "固定介词短语抽象名词词性考点。voted overwhelmingly in ________ of approving... 结构中，介词 in 与 of 之间必须填入不可数名词构成固定搭配 in favor of（赞成/支持），表达市政规划委员会以压倒性多数投票“赞成”批准该综合商业开发项目，选 favor。",
            family: "favor (n.赞成/支持/帮忙；v.偏爱/支持) | favorable (adj.有利的/赞成的) | favorably (adv.有利地/顺利地) | favored (v-ed受偏爱的)。",
            details: "vote in favor of... 属于董事会决议、市政审批及商业谈判高频正式搭配。favorable 为形容词，不可置于介词 in 和 of 之间。",
            cn: "市政规划委员会以压倒性多数投票赞成批准这一综合商业开发项目。",
            jp: "市のゾーニング委員会は、その複合商業開発プロジェクトの承認に圧倒的多数で賛成票を投じました（voted in favor of）。"
        }
    },
    {
        id: 16,
        target: "CEO",
        category: "困难",
        stem: "Candidates applying for senior ________ positions are expected to demonstrate a proven track record in global market expansion.",
        options: ["executive", "execute", "execution", "executively"],
        correct: "executive",
        explanations: {
            guide: "CEO全称核心派生词前置定语考点。senior ________ positions 结构中，需要形容词修饰复数名词 positions，executive（CEO 中 E 的原词）作形容词意为“行政管理的/高管的”，表达申请高级“管理/高管”职位的候选人需具备全球市场拓展的成功业绩，选 executive。",
            family: "executive (adj.行政的/高管的；n.企业高管) | execute (v.执行/实施) | execution (n.执行) | executively (adv.行政上)。",
            details: "senior executive positions 属于猎头招聘与企业架构介绍极高频词组。execute 是动词，execution 是名词，均不可作前置定语修饰 positions。",
            cn: "申请高级管理职位的候选人需展现出在全球市场拓展方面的卓越过往业绩。",
            jp: "上級管理職（senior executive positions）に応募する候補者は、グローバル市場拡大における確かな実績を示すことが期待されています。"
        }
    },
    {
        id: 17,
        target: "checking account",
        category: "困难",
        stem: "Please write your customer reference number on the back of your ________ before mailing it to our billing department.",
        options: ["check", "checked", "checking", "checks"],
        correct: "check",
        explanations: {
            guide: "美式金融名词单数词性考点。on the back of your ________ before mailing it 结构中，代词 it 提示前面为单数可数名词，check 在银行支付语境中作名词意为“支票”，表达在将“支票”寄往我司账单部门前请在背面写上您的客户编号，选 check。",
            family: "check (n.支票/检查；v.核对) | checked (v-ed过去式/分词) | checking (n.支票业务/v-ing) | checks (n.复数)。",
            details: "on the back of your check 属于传统美式账单支付（Pay by check）说明高频细节考点，注意 checking account 中的 checking 不可单独指代一张“支票”。",
            cn: "在将支票寄往我们的账单部门之前，请在支票背面写上您的客户参考编号。",
            jp: "請求部門へ郵送する前に、小切手（check）の裏面に顧客参照番号をご記入ください。"
        }
    },
    {
        id: 18,
        target: "bulletin board",
        category: "困难",
        stem: "The corporate communications team distributes a quarterly digital ________ summarizing product milestones and employee achievements.",
        options: ["bulletin", "bulletins", "board", "boarding"],
        correct: "bulletin",
        explanations: {
            guide: "单数可数名词词义精准辨析考点。a quarterly digital ________ summarizing product milestones 结构中，不定冠词 a 提示后接单数可数名词，bulletin 意为“简报/公报/新闻快讯”，表达企业传播团队每季度发布一份总结产品里程碑和员工成就的数字“简报”，选 bulletin。",
            family: "bulletin (n.简报/公报/公告) | bulletins (n.复数) | board (n.董事会/木板) | boarding (n.登机/寄宿)。",
            details: "a quarterly digital bulletin 属于内部通讯与公关发布高频词汇，考查 bulletin board（布告栏）中核心词 bulletin 独立作“企业简报/公报”的用法。",
            cn: "企业传播团队每季度发布一份数字简报，总结产品研发里程碑和员工工作成就。",
            jp: "企業広報チームは、製品のマイルストーンと従業員の功績をまとめた四半期ごとのデジタル広報誌・会報（bulletin）を配信しています。"
        }
    }
];